/**
 * Site copy Abdul hasn't written yet. Every entry is a DRAFT for him to edit:
 * change the words here and every page that uses them updates.
 */
export const COPY = {
  footerReach: 'Working with teams remotely and in Bamenda', // DRAFT
  heroStrengths: ['Design and code, one person', 'Accessible, fast interfaces', 'Shipped to real users'], // DRAFT
  heroRole: 'Full-Stack & DevOps Engineer · Co-Founder & CTO at Zigex', // from résumé
  whatIDo:
    'Interfaces designed in Figma and built in React and Next.js, from the first wireframe to the deployed product.', // DRAFT
  whoItsFor:
    'Startups, NGOs and product teams in Cameroon and abroad who need software that works as well as it looks.', // DRAFT
  whatYouGet: 'A fast, accessible product with clean code your team can keep building on.', // DRAFT
  workBlurb: 'Products I designed and built end to end, from student internships to land records.', // DRAFT
  servicesBlurb: 'One person from the first sketch to launch day and after: design, build and support.', // DRAFT
  heroAvailabilityDetail: 'Roles & freelance · Bamenda, Cameroon', // DRAFT
  processTitle: 'From first call to launch', // DRAFT
  processBlurb: 'A typical product build. Larger builds are scoped in the first week.', // DRAFT
  aboutLead: "I'm Abdul.",
  aboutRest: 'I design the screens, then I build them.', // DRAFT
  aboutBody:
    "I'm a full-stack and DevOps engineer in Bamenda, Cameroon. I co-founded Zigex and run its tech, build and deploy software at Rinork, and lead frontend at SEED and the web team at GDG On Campus Bamenda.", // DRAFT (facts from résumé)
  resumeBlurb: 'The short version: experience, education and tools.', // DRAFT
  resumeCardLine: 'Full-stack and DevOps engineer, designing, building and deploying web products end to end.', // DRAFT
  faqBlurb: "Still deciding? Write a few lines about your project and I'll reply with an honest recommendation.", // DRAFT
  contactIntro: 'Four short steps, about two minutes. I read every enquiry myself.', // DRAFT
  contactWhere: 'Bamenda, Cameroon. Working remotely with teams anywhere.', // DRAFT
  contactReply: 'By email, usually within a couple of working days.', // DRAFT
  aboutOnePerson:
    'The person who designs your product is the one who builds it, from the first sketch to the deployed app and the fixes after.', // DRAFT
  behindTheWork: 'Paper and Figma first, then the code, then the people who will use it.', // DRAFT
  servicesIntro:
    'Design, build and look after web products. The person on your first call is the one who designs it, builds it and supports it once it is live.', // DRAFT
  stackBlurb: 'The tools behind the products in my portfolio, counted by how many projects use them.',
  ctaTitleLead: "Let's build something",
  ctaTitleAccent: 'useful.',
} as const;

/** Four phases for the process bento. Titles and descriptions come from PROCESS; timings are DRAFT. */
export const PHASES = [
  { title: 'Understand', when: 'Week 1', desc: "Figure out what's actually being asked for, not just what's on the ticket." }, // when: DRAFT
  { title: 'Design', when: 'Weeks 1 to 2', desc: 'Sketch out how it should work before touching any code.' }, // when: DRAFT
  {
    title: 'Build & integrate',
    when: 'Weeks 2 to 5',
    desc: 'Write it, test it against how people will actually use it, and wire it to the backend and APIs behind it.',
  }, // when: DRAFT
  { title: 'Iterate', when: 'Week 6 and after', desc: 'Fix what turns out to be wrong once real people are using it.' }, // when: DRAFT
] as const;

/** FAQ: every answer is DRAFT for Abdul to confirm. */
export const FAQ = [
  {
    q: 'How do I get started?',
    a: "Send me a few lines about your project through the contact page or by email, and I'll reply with next steps.",
  },
  {
    q: 'Do you design and build, or only one?',
    a: 'Both. I design in Figma and build in React and Next.js, so the person who designs your product is the one who builds it.',
  },
  { q: 'Are you open to full-time roles?', a: "Yes. I'm open to full-time roles as well as freelance projects." },
  {
    q: 'What do you build with?',
    a: 'Mostly Next.js, React, TypeScript and Tailwind CSS, with Node.js, Django REST Framework, PostgreSQL or Supabase behind them.',
  },
  { q: 'Do you work with clients outside Cameroon?', a: 'Yes. I work remotely with teams in any time zone.' },
  { q: 'Do you offer support after launch?', a: 'Yes. I can stay on for fixes, updates and new features once the product is live.' },
] as const;
