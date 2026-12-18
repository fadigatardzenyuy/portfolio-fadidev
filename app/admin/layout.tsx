import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Analytics',
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <main className="min-h-screen bg-paper px-4 py-8 md:px-8 md:py-12">{children}</main>;
}
