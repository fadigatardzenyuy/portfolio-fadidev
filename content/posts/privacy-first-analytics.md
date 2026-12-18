---
title: "I Built My Own Analytics, and It Doesn't Know Who You Are"
excerpt: "No cookies, no IP addresses, no consent banner. How I replaced a third-party tracker with my own TypeScript and one MongoDB collection, and what it taught me about measuring a portfolio."
date: "2026-12-18"
readTime: "8 min read"
category: "Engineering"
coverImage: "/blog/privacy-first-analytics.jpg"
---

For a long time I had no idea whether anyone read my portfolio. I'd send a link to a company, wait, and then try to read meaning into silence. Did they open it? Did they get past the home page? Did they download the CV, or close the tab after three seconds?

The usual answer is to drop in a big analytics script. I didn't want to. Most of them set cookies, which means a consent banner, which means the first thing a recruiter sees on my site is a legal pop-up. They also collect far more than I need. I don't want to know who you are. I want to know whether the page worked.

So I built my own. It's private, it uses no cookies, and the whole thing, dashboard and tests included, is about 1,200 lines of TypeScript. Here's how it works and what I'd tell anyone thinking of doing the same.

### Decide what you will *never* store

I started with the list of things I refused to keep, not the list of things I wanted:

- **No IP addresses.**
- **No cookies** for visitors.
- **No names, no emails**, nothing typed into a form.
- **Nothing kept forever.**

Every later decision had to fit inside those lines. It turns out that's a very freeing constraint. It killed a dozen "wouldn't it be cool if…" features before I wasted a day on them.

### Counting people without knowing who they are

The hard problem in cookie-free analytics is the word *unique*. Without a cookie, how do you tell one visitor reading five pages from five visitors reading one?

I borrowed the approach Plausible made popular: a **daily-rotating anonymous ID**. On the server, each request is hashed together with a secret salt and today's date:

```ts
export function visitorId(salt: string, ip: string, ua: string, now = new Date()): string {
  const day = now.toISOString().slice(0, 10);
  return createHash('sha256').update(`${salt}|${day}|${ip}|${ua}`).digest('hex').slice(0, 16);
}
```

The IP is used for that one calculation and then thrown away. Only the hash is stored. Because the date is part of it, the same person gets a completely different ID tomorrow, so nobody can be followed across days. Because the salt is secret, nobody can reverse the hash by guessing IPs. Within a single day, though, it's stable enough to count unique visitors and follow a visit from page to page. That's exactly the trade I wanted.

Device data is deliberately coarse too. The user agent becomes three words: *desktop, Chrome, macOS*. That's enough for a chart and useless for fingerprinting.

### The collector: a route that never fails

Visitors' browsers send a tiny JSON payload to one endpoint, `/api/collect`. The most important rule in that route isn't about data at all:

> **Analytics must never break the site.**

So the route *always* answers `204 No Content`. Bad JSON? 204. Database down? 204. A bot? 204. The whole insert sits in a `try/catch` whose only comment is "a lost record is fine." A missing page view costs me nothing. A portfolio that throws errors because a tracker hiccupped costs me a client.

Before anything is stored, the payload goes through a strict validator. The path has to start with `/` (and not `//`), query strings are stripped, lengths are capped, and event names have to come from a fixed list. Anything unexpected is dropped, not "cleaned up." An endpoint that anyone on the internet can POST to should be boring and suspicious.

A few more filters keep the numbers honest:

- **Bots are ignored**: crawlers, link previewers, headless browsers, `curl`, uptime monitors.
- **My own visits are skipped**: if the request carries a valid admin session, it isn't recorded. Otherwise every time I checked a layout I'd be inflating my own stats.

### Storage: one collection, and it cleans itself

Everything lives in a single MongoDB Atlas collection called `events`. A page view and a key moment (CV downloaded, contact form sent, email clicked) are the same shape of document, with a `type` to tell them apart.

My favourite line in the whole project is the index that enforces the retention promise:

```ts
col.createIndex({ ts: 1 }, { expireAfterSeconds: RETENTION_DAYS * 86_400 });
```

That's a **TTL index**. MongoDB deletes every record automatically after 400 days. No cron job, no cleanup script I'll forget to run. The privacy policy is part of the database itself.

And if `MONGODB_URI` isn't set at all, the site simply runs without analytics. Nothing crashes, nothing complains.

### One query to draw the whole dashboard

The dashboard at `/admin` shows a lot: headline numbers, a daily chart, top pages, sources, countries, devices, key moments, recent activity. My first instinct was a query per panel. Instead, it's one aggregation with a `$facet` stage, which runs many pipelines over the same matched documents in a single round trip:

```ts
{ $match: { ts: { $gte: start, $lt: end } } },
{ $facet: {
    totals,
    daily: dailyStages,
    pages: [...],
    sources: [...],
    countries: byVisitors('country'),
    // ...
} }
```

A second, smaller query runs the same totals over the period *just before*, so every headline number comes with a comparison. "42 visitors" means nothing on its own. "42 visitors, up from 30" tells you something.

### The questions that actually matter

Raw page views turned out to be the least useful number on the screen. What I really wanted to know was **whether the site leads to a conversation**. So the dashboard builds a small funnel, one row per visitor:

1. **Visited** the site
2. **Opened a case study** (any `/projects/…` page)
3. **Got in touch**: downloaded the CV, sent the contact form, clicked the email, or hit "Start a project"

Each traffic source shows how many of *its* visitors reached step three. LinkedIn sending ten people who all leave is a very different story from a single direct visit that ends in a CV download.

### Ref links: knowing when *that* company looked

This is the feature I use most. When I send my portfolio to a specific company, I add a tag to the link:

```
https://fadidev-studio.vercel.app/resume?ref=acme
```

Every page that visit touches is tagged `acme`. In the admin I can open that ref and replay the visit step by step: which pages, in what order, and roughly how long on each (the gap until the next page, since there's no way to know about the last one without tracking more than I want to).

And the first time a ref link is opened, I get an email through Resend, at most once every 12 hours per ref, so a single visit doesn't flood my inbox. Sending an application and getting a note an hour later saying *"your link was just opened from Berlin, on desktop"* changes how you plan a follow-up.

It's worth saying out loud: this is still anonymous. The tag says which link was opened. It doesn't say who opened it.

### Locking the door without a session store

The admin needed a login, and I didn't want a users table for an audience of one. The session is a signed cookie in the form `expiry.signature`, an HMAC of the expiry time with a server secret. Verifying it needs no database: check the expiry, recompute the signature, compare.

The comparison uses `timingSafeEqual`, and so does the password check. A normal `===` stops at the first wrong character, which in theory leaks how close a guess was through response timing. For a personal dashboard that's unlikely to matter. It costs one line, though, so there's no reason not to.

### Testing the real thing

The query code is tested against a **real MongoDB**, not a mock. When a test database URI is set, the suite creates a throwaway database, seeds it, runs the actual aggregations, and drops it. Aggregation pipelines are exactly the kind of code where a mock tells you what you hoped, not what Mongo will actually do.

### What I'd tell you if you're thinking of doing this

- **Start from what you won't collect.** It makes the design simpler and the privacy story honest.
- **Make tracking failure-proof.** The tracker is the least important code on the page. It should never be the reason a page breaks.
- **Measure conversations, not traffic.** A funnel that ends in "got in touch" beats any page-view chart.
- **Let the database enforce your promises.** TTL indexes turn retention from a policy into a guarantee.
- **You probably don't need a vendor.** For a portfolio or a small business site, your own code and a free database tier go a long way.

My portfolio finally answers the question I kept asking: *did anyone actually look?* And it does it without ever needing to know who looked.

---

*Building something where privacy and insight have to live together? [Let's talk](/contact).*
