import { Metadata } from 'next';
import ResumeClient from '@/components/resume-client';

export const metadata: Metadata = {
    title: 'Resume',
    description: 'Experience and skills of Abdul Fadiga, full-stack & DevOps engineer: Next.js, React, TypeScript, Node.js, PostgreSQL and cloud deployment.',
    alternates: {
        canonical: '/resume',
    },
};

export default function ResumePage() {
    return <ResumeClient />;
}
