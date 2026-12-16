import { getProjectBySlug, getAllProjects } from '@/lib/projects';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { JsonLd } from '@/components/JsonLd';
import { CaseStudy, nextProject } from '@/components/projects/case-study';

const SITE_URL = 'https://fadidev-studio.vercel.app';

interface Props {
    params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
    return getAllProjects().map(p => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const project = getProjectBySlug(slug);
    if (!project) return { title: 'Project Not Found' };
    return {
        title: project.title,
        description: project.tagline,
        alternates: { canonical: `/projects/${slug}` },
        openGraph: {
            title: project.title,
            description: project.tagline,
            images: [{ url: project.coverImage, width: 1200, height: 630, alt: project.title }],
        },
    };
}

export default async function ProjectPage({ params }: Props) {
    const { slug } = await params;
    const project = getProjectBySlug(slug);
    if (!project) notFound();

    return (
        <>
            <JsonLd
                data={{
                    '@context': 'https://schema.org',
                    '@graph': [
                        {
                            '@type': 'CreativeWork',
                            name: project.title,
                            description: project.description,
                            image: project.coverImage,
                            creator: { '@id': `${SITE_URL}/#person` },
                            url: `${SITE_URL}/projects/${project.slug}`,
                            dateCreated: project.year,
                            keywords: project.stack.join(', '),
                        },
                        {
                            '@type': 'BreadcrumbList',
                            itemListElement: [
                                { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
                                { '@type': 'ListItem', position: 2, name: 'Projects', item: `${SITE_URL}/projects` },
                                { '@type': 'ListItem', position: 3, name: project.title, item: `${SITE_URL}/projects/${project.slug}` },
                            ],
                        },
                    ],
                }}
            />
            <CaseStudy project={project} next={nextProject(project.slug)} />
        </>
    );
}
