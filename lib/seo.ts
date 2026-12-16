import type { Metadata } from 'next';

/** The live domain. Change it here only: metadata, sitemap, robots, feeds and share cards all read it. */
export const SITE_URL = 'https://fadidev-studio.vercel.app';
export const SITE_HOST = new URL(SITE_URL).host;

export const SITE_NAME = 'Abdul Fadiga';
export const SITE_ROLE = 'Full-Stack & DevOps Engineer';
export const SITE_TITLE = `${SITE_NAME} | ${SITE_ROLE}`;
export const SITE_DESCRIPTION =
  'Full-stack & DevOps engineer in Bamenda, Cameroon, and co-founder & CTO of Zigex. I design and build web products end to end.';

/** Forest & Lime, the same tokens as globals.css. */
export const BRAND = {
  forest: '#14372B',
  lime: '#C8F135',
  paper: '#F3F1EA',
  ink: '#0F1A16',
  muted: '#5B6660',
} as const;

const PHOTO = `${SITE_URL}/badge/hero.jpg`;

export const siteMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_TITLE, template: `%s | ${SITE_NAME}` },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    'Abdul Fadiga',
    'Full-Stack Developer Cameroon',
    'DevOps Engineer Cameroon',
    'Software Engineer Bamenda',
    'Next.js Developer',
    'React Developer',
    'TypeScript',
    'UI/UX design',
    'Zigex',
    'Hire a web developer in Cameroon',
  ],
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-video-preview': -1, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    creator: '@fadidev',
  },
  alternates: { canonical: '/', types: { 'application/rss+xml': `${SITE_URL}/feed.xml` } },
  formatDetection: { telephone: false },
};

export const PERSON_JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': `${SITE_URL}/#person`,
      name: SITE_NAME,
      url: SITE_URL,
      image: PHOTO,
      jobTitle: SITE_ROLE,
      description: SITE_DESCRIPTION,
      address: { '@type': 'PostalAddress', addressLocality: 'Bamenda', addressCountry: 'CM' },
      worksFor: [
        { '@type': 'Organization', name: 'Zigex', url: 'https://www.zigexconnect.com/' },
        { '@type': 'Organization', name: 'Rinork', url: 'https://rinork.com' },
      ],
      knowsAbout: ['Next.js', 'React', 'TypeScript', 'Node.js', 'PostgreSQL', 'DevOps', 'UI/UX design'],
      sameAs: [
        'https://github.com/fadigatardzenyuy',
        'https://www.linkedin.com/in/abdul-fadiga-775a5a284/',
        'https://x.com/fadidev',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      description: SITE_DESCRIPTION,
      publisher: { '@id': `${SITE_URL}/#person` },
      inLanguage: 'en',
    },
  ],
} as const;
