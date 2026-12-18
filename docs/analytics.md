# Portfolio analytics

A private, cookie-free analytics dashboard at `/admin`, storing data in MongoDB Atlas.

## What it records

- **Page views**: path, the site the visitor came from (e.g. `linkedin.com`), country and city (from Vercel), device, browser, OS.
- **Key moments**: CV downloaded, Live site opened, Start a project clicked, Contact form sent, Email clicked.
- **Ref links**: add `?ref=something` to any link you share (`https://yoursite/resume?ref=acme`); every page that visit views is tagged `acme`.

Never stored: IP addresses, cookies, names or emails. Visitors get an anonymous ID that changes every day
(a hash of a secret salt, the date, the IP and the browser). Browsers with "Do Not Track" on are not recorded,
bots are ignored, and your own visits are skipped while you are logged in to `/admin`.
Records are deleted automatically after 400 days.

## Setup

1. **Atlas**: create a free cluster, then a database user (Database Access) and allow connections from
   anywhere (Network Access → `0.0.0.0/0`), since Vercel's servers have no fixed IP. Copy the connection string
   (Connect → Drivers), e.g. `mongodb+srv://user:password@cluster0.xxxxx.mongodb.net/`.
2. **Secrets**: generate two random values, e.g. `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`.
3. **Environment variables** (Vercel → Project → Settings → Environment Variables, and `.env.local` for local runs):

   | Variable | Value |
   |---|---|
   | `MONGODB_URI` | the Atlas connection string |
   | `MONGODB_DB` | optional, defaults to `portfolio` |
   | `ADMIN_PASSWORD` | the password for `/admin` |
   | `ADMIN_SECRET` | random value (at least 24 characters); signs the login cookie |
   | `ANALYTICS_SALT` | random value; makes visitor IDs impossible to reverse |

4. Redeploy, open `/admin`, log in.

The collection (`events`) and its indexes are created on the first record. Without `MONGODB_URI` the site works
normally and records nothing.

## Tests

The dashboard queries run against a real MongoDB when `MONGODB_TEST_URI` is set (they create and then drop a
throwaway `pf_test_*` database); otherwise they are skipped:

```sh
MONGODB_TEST_URI="mongodb+srv://..." npx vitest run lib/analytics/queries.test.ts
```

## Code

- `lib/analytics/core.ts`: validation, bot filter, device parsing, visitor ID, event names
- `lib/analytics/db.ts`: Atlas connection and indexes (TTL)
- `lib/analytics/queries.ts`: the dashboard aggregation
- `app/api/collect/route.ts`: receives records
- `components/analytics/tracker.tsx`: the in-browser tracker; tag anything with `data-track="<event>"`
- `app/admin/`: login and dashboard
