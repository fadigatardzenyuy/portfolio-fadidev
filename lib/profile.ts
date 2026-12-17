/** Single source for who Abdul is: used by the homepage, badge, nav and footer. */

export const PITCH = "Hi, I'm Abdul Fadiga. I design and build fast, reliable web products for startups, teams and founders.";

export const BADGE = {
  name: 'Abdul Fadiga',
  role: 'Full-Stack & DevOps Engineer',
  studio: 'FadidevStudio',
  availability: 'Available for roles & freelance',
  email: 'fadidevstudio@gmail.com',
  location: 'Bamenda, Cameroon',
} as const;

export const BIO =
  "I care as much about how something looks and feels as how it's built. Right now that means leading frontend at SEED and running community work at GDG.";

export type Experience = { role: string; org: string; period: string; summary: string };

export const EXPERIENCE: Experience[] = [
  {
    role: 'Co-Founder & CTO',
    org: 'Zigex',
    period: 'Oct 2026 – Present',
    summary:
      'Co-founded Zigex and run its technology side: architecture, engineering and deployment of zigexconnect.com, a live platform that matches students with internships.',
  },
  {
    role: 'Software & DevOps Engineer',
    org: 'Rinork',
    period: '2026 – Present',
    summary:
      "Built and shipped Rinork's bilingual company website on a VPS, migrated its backend from Next.js to Express, and ran QA and field setup for the KontriWiFi hotspot network.",
  },
  {
    role: 'Web Department Lead',
    org: 'SEED — Skills Enhancement and Empowerment through Digitalization',
    period: 'Aug 2024 – Present',
    summary:
      'Delivered 5+ production web applications on schedule by managing sprint planning and end-to-end development in React, Next.js, and TypeScript.',
  },
  {
    role: 'Web Lead',
    org: 'GDG On Campus Bamenda',
    period: 'Oct 2025 – Present',
    summary:
      'Achieved a 90% project completion rate across community-led builds by training and mentoring 30+ developers in modern web development with Next.js and Node.js.',
  },
];

export const SKILLS: string[] = ["React","Next.js","Tailwind","TypeScript","Supabase","Framer","Figma","Node.js","PostgreSQL","Git"];

export type Testimonial = { name: string; role: string; comment: string; initials: string };

export const TESTIMONIALS: Testimonial[] = [
  {
    "name": "Vivian Tangem",
    "role": "Tech Lead · SEED",
    "comment": "Abdul consistently delivers beyond expectations. His ability to translate complex requirements into clean, functional interfaces sets him apart. The frontend architecture on our platform has held up under real user load — a direct result of his engineering discipline.",
    "initials": "VT"
  },
  {
    "name": "Nkeng Stephane",
    "role": "Web Lead · GDG On Campus Bamenda",
    "comment": "Working with Abdul on our developer community initiatives has been outstanding. He brings a rare combination of design sensibility and backend understanding. Our workshop platforms went from concept to production in record time.",
    "initials": "NS"
  },
  {
    "name": "Bongfen Eric",
    "role": "Founder · StartupCMR",
    "comment": "We hired Abdul to rebuild our product from scratch. He asked the right questions upfront, challenged assumptions that would have caused issues later, and shipped a polished product we're proud to show clients. Will work with him again.",
    "initials": "BE"
  }
];

export const CONTACT = { email: 'fadidevstudio@gmail.com' } as const;

export const SOCIALS = [
  { label: 'GitHub', href: 'https://github.com/fadigatardzenyuy' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/abdul-fadiga-775a5a284/' },
  { label: 'X', href: 'https://x.com/fadidev' },
] as const;

/** How Abdul works — moved verbatim from the old process section. */
export const PROCESS: { title: string; desc: string }[] = [
  { title: 'Understand', desc: "Figure out what's actually being asked for, not just what's on the ticket." },
  { title: 'Design', desc: 'Sketch out how it should work before touching any code.' },
  { title: 'Build', desc: 'Write it, then test it against how people will actually use it.' },
  { title: 'Integrate', desc: 'Wire the frontend to whatever backend and APIs are behind it.' },
  { title: 'Iterate', desc: 'Fix what turns out to be wrong once real people are using it.' },
];

/** From the résumé. */
export const EDUCATION = {
  school: 'University of Bamenda',
  degree: 'B.Eng. in Computer Engineering',
  period: 'Expected Dec 2026',
} as const;

/** Main tools, from the résumé's skills lists. */
export const TOOLS = ['TypeScript', 'React', 'Next.js', 'Node.js', 'Express', 'Tailwind CSS', 'PostgreSQL', 'Supabase', 'Docker', 'GitHub Actions', 'AWS', 'Figma'];

/** What Abdul holds to — moved verbatim from the old philosophy section. */
export const VALUES: { title: string; desc: string }[] = [
  { title: 'User-first thinking', desc: "Start from what the person needs, not what's easiest to build." },
  { title: 'Design clarity', desc: 'Every screen should make sense without an explanation.' },
  { title: 'Scalable systems', desc: 'Code that still makes sense once the product doubles in size.' },
  { title: 'Knowledge sharing', desc: 'Teaching what I know in the open, instead of sitting on it.' },
];
