/** What Abdul does. Tools come from his skills; images are his own project screenshots. Descriptions are DRAFT copy for Abdul to edit. */
export type Service = {
  slug: string;
  title: string;
  desc: string;
  tools: string[];
  image: string;
  /** Set when `image` is a real photo rather than a project screenshot. */
  photo?: { alt: string; position?: string };
  /** When in a project this work happens (Services page). DRAFT. */
  timing: string;
  /** Six things the client gets (Services page). DRAFT. */
  deliverables: string[];
  /** Project shown on desktop + phone on the Services page; omit to show `image` as a photo. */
  project?: string;
  /** Label for the photo panel when there is no project. */
  photoLabel?: string;
};

export const SERVICES: Service[] = [
  {
    slug: 'ui-ux-design',
    title: 'UI/UX design',
    desc: 'Flows, wireframes and interfaces shaped around how people actually use the product.', // DRAFT
    tools: ['Figma', 'Framer'],
    image: '/projects/zigex/home.png',
    timing: 'Weeks 1 to 2 of a typical build', // DRAFT
    project: 'zigex',
    deliverables: [ // DRAFT
      'User flows for the key journeys',
      'Wireframes for the main screens',
      'Every state designed: hover, empty, error',
      'A clickable prototype to test first',
      'Reviews of an existing product',
      'Handover notes developers can build from',
    ],
  },
  {
    slug: 'frontend-engineering',
    title: 'Frontend engineering',
    desc: 'Fast, accessible React and Next.js interfaces that look exactly like the design.', // DRAFT
    tools: ['React', 'Next.js', 'TypeScript', 'Tailwind'],
    image: '/projects/rinork/home.png',
    timing: 'Weeks 2 to 5 of a typical build', // DRAFT
    project: 'rinork',
    deliverables: [ // DRAFT
      'Responsive build from the approved design',
      'React and Next.js with TypeScript',
      'Accessible markup and keyboard support',
      'Speed checks on real phones',
      'Titles, meta and sitemap for search',
      'Forms and analytics wired in',
    ],
  },
  {
    slug: 'full-stack-products',
    title: 'Full-stack products',
    desc: 'The API, database and the screens on top, built and shipped as one product.', // DRAFT
    tools: ['Node.js', 'Supabase', 'PostgreSQL'],
    image: '/projects/camland/parcel.png',
    timing: 'Weeks 2 to 5, then ongoing', // DRAFT
    project: 'camland',
    deliverables: [ // DRAFT
      'REST APIs in Node.js, Express or Django',
      'PostgreSQL and Supabase data models',
      'Sign-in, roles and dashboards',
      'Maps, search and file uploads',
      'Deployment on Vercel or your own server',
      'Fixes and updates after launch',
    ],
  },
  {
    slug: 'design-systems',
    title: 'Design systems',
    desc: 'Component libraries that keep a growing product consistent and quick to build.', // DRAFT
    tools: ['Figma', 'React', 'Tailwind'],
    image: '/projects/rinork/departments.png',
    timing: 'Alongside design and build', // DRAFT
    project: 'sarven',
    deliverables: [ // DRAFT
      'A component library in React and Tailwind',
      'Colour, type and spacing tokens',
      'One template behind many pages',
      'Every component state documented',
      'Figma components that match the code',
      'Reviews as the product grows',
    ],
  },
  {
    slug: 'mentoring-workshops',
    title: 'Mentoring & workshops',
    desc: 'Hands-on training for developer teams and communities, from React to REST APIs.', // DRAFT
    tools: ['Next.js', 'Node.js', 'Git'],
    image: '/services/mentoring-seed.jpg',
    photo: { alt: "Abdul helping a student at their laptop during SEED's Summer Internship Program", position: '50% 30%' },
    timing: 'Single sessions or multi-week programmes', // DRAFT
    photoLabel: 'SEED Summer Internship',
    deliverables: [ // DRAFT
      'Hands-on React and Next.js workshops',
      'REST API and backend sessions',
      'Code reviews for junior developers',
      'Internship and bootcamp mentoring',
      'Talks for student and developer communities',
      'Material the team keeps afterwards',
    ],
  },
];
