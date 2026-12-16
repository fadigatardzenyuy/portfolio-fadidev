/** What Abdul does. Tools come from his skills; images are his own project screenshots. Descriptions are DRAFT copy for Abdul to edit. */
export type Service = { slug: string; title: string; desc: string; tools: string[]; image: string };

export const SERVICES: Service[] = [
  {
    slug: 'ui-ux-design',
    title: 'UI/UX design',
    desc: 'Flows, wireframes and interfaces shaped around how people actually use the product.', // DRAFT
    tools: ['Figma', 'Framer'],
    image: '/projects/zigex/matching-results.png',
  },
  {
    slug: 'frontend-engineering',
    title: 'Frontend engineering',
    desc: 'Fast, accessible React and Next.js interfaces that look exactly like the design.', // DRAFT
    tools: ['React', 'Next.js', 'TypeScript', 'Tailwind'],
    image: '/projects/zigex/landing.png',
  },
  {
    slug: 'full-stack-products',
    title: 'Full-stack products',
    desc: 'The API, database and the screens on top, built and shipped as one product.', // DRAFT
    tools: ['Node.js', 'Supabase', 'PostgreSQL'],
    image: '/projects/logistics-tracking/tracking-detail.png',
  },
  {
    slug: 'design-systems',
    title: 'Design systems',
    desc: 'Component libraries that keep a growing product consistent and quick to build.', // DRAFT
    tools: ['Figma', 'React', 'Tailwind'],
    image: '/projects/pet-rental/catalog.png',
  },
  {
    slug: 'mentoring-workshops',
    title: 'Mentoring & workshops',
    desc: 'Hands-on training for developer teams and communities, from React to REST APIs.', // DRAFT
    tools: ['Next.js', 'Node.js', 'Git'],
    image: '/projects/camland/hero.png',
  },
];
