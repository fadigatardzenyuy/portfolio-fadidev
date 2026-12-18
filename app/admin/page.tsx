import Link from 'next/link';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

import { DashboardView } from '@/components/admin/dashboard-view';
import { AdminShell } from '@/components/admin/shell';
import { PANEL } from '@/components/admin/ui';
import { eventsCollection } from '@/lib/analytics/db';
import { dashboard, type Dashboard } from '@/lib/analytics/queries';
import { SESSION_COOKIE, verifySession } from '@/lib/analytics/session';

export const dynamic = 'force-dynamic';

const RANGES = [7, 30, 90] as const;

export default async function AdminPage({ searchParams }: { searchParams: Promise<{ range?: string }> }) {
  if (!verifySession((await cookies()).get(SESSION_COOKIE)?.value, process.env.ADMIN_SECRET)) redirect('/admin/login');

  const asked = Number((await searchParams).range);
  const range = (RANGES as readonly number[]).includes(asked) ? asked : 30;
  const col = eventsCollection();
  let data: Dashboard | null = null;
  let failed = false;
  if (col) {
    try {
      data = await dashboard(await col, range);
    } catch (e) {
      console.error('[analytics] dashboard query failed:', e instanceof Error ? e.message : e);
      failed = true;
    }
  }

  const ranges = (
    <nav aria-label="Range" className="flex rounded-[10px] border border-[#DCE2DD] bg-white p-1">
      {RANGES.map((r) => (
        <Link
          key={r}
          href={`/admin?range=${r}`}
          aria-current={r === range ? 'page' : undefined}
          className={`rounded-[7px] px-3.5 py-1.5 text-[14px] font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest ${r === range ? 'bg-forest text-paper' : 'text-ink hover:bg-[#F2F4F2]'}`}
        >
          {r} days
        </Link>
      ))}
    </nav>
  );

  return (
    <AdminShell active="overview" title="Overview" actions={ranges}>
      {!col ? (
        <div className={`${PANEL} p-6 text-[15px] leading-relaxed text-ink`}>
          <h2 className="text-[17px] font-semibold">Connect MongoDB Atlas to start collecting</h2>
          <p className="mt-2 text-muted">
            Set <code>MONGODB_URI</code> (and optionally <code>MONGODB_DB</code>) in your environment, then redeploy. Until then the site works normally and records nothing.
          </p>
        </div>
      ) : failed || !data ? (
        <p role="alert" className={`${PANEL} p-6 text-[15px] text-ink`}>
          Couldn&apos;t reach the database. Check that MONGODB_URI is right and that Atlas allows connections from your server.
        </p>
      ) : (
        <DashboardView data={data} />
      )}
    </AdminShell>
  );
}
