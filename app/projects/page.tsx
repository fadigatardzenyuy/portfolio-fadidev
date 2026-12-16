import { Metadata } from 'next';
import { getAllProjects } from '@/lib/projects';
import { WorksGrid } from '@/components/projects/works-grid';

export const metadata: Metadata = {
    title: 'Projects',
    description: 'A collection of products and platforms built by Abdul Fadiga — full-stack web applications, geospatial systems, and e-commerce experiences.',
    alternates: { canonical: '/projects' },
};

export default function ProjectsPage() {
    return <WorksGrid projects={getAllProjects()} />;
}
