import Link from 'next/link';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

import { DashboardView } from '@/components/admin/dashboard-view';
import { eventsCollection, RETENTION_DAYS } from '@/lib/analytics/db';
import { dashboard, type Dashboard } from '@/lib/analytics/queries';
import { SESSION_COOKIE, verifySession } from '@/lib/analytics/session';
import { logout } from './actions';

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
    } catch {
      failed = true;
    }
  }

  return (
    <div className="mx-auto max-w-[1200px]">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-[12px] text-muted">Private · not indexed</p>
          <h1 className="mt-1 font-display text-[clamp(36px,4vw,56px)] font-semibold leading-none tracking-[-0.05em] text-ink">Portfolio analytics</h1>
        </div>
        <div className="flex items-center gap-2">
          <nav aria-label="Range" className="flex rounded-full border border-hairline bg-white p-1">
            {RANGES.map((r) => (
              <Link
                key={r}
                href={`/admin?range=${r}`}
                aria-current={r === range ? 'page' : undefined}
                className={`rounded-full px-4 py-1.5 text-[14px] font-medium ${r === range ? 'bg-ink text-paper' : 'text-ink hover:bg-paper-dark'}`}
              >
                {r} days
              </Link>
            ))}
          </nav>
          <form action={logout}>
            <button type="submit" className="rounded-full px-4 py-2 text-[14px] text-muted hover:text-ink">
              Log out
            </button>
          </form>
        </div>
      </header>

      <div className="mt-8">
        {!col ? (
          <div className="rounded-[20px] border border-hairline bg-white p-6 text-[15px] leading-relaxed text-ink">
            <h2 className="font-display text-[22px] font-semibold tracking-[-0.03em]">Connect MongoDB Atlas to start collecting</h2>
            <p className="mt-2 text-muted">
              Set <code className="font-mono">MONGODB_URI</code> (and optionally <code className="font-mono">MONGODB_DB</code>) in your environment, then redeploy. Until
              then the site works normally and simply records nothing.
            </p>
          </div>
        ) : failed || !data ? (
          <p role="alert" className="rounded-[20px] border border-hairline bg-white p-6 text-[15px] text-ink">
            Couldn&apos;t reach the database. Check that MONGODB_URI is right and that Atlas allows connections from your server.
          </p>
        ) : (
          <DashboardView data={data} />
        )}
      </div>

      <p className="mt-8 font-mono text-[12px] text-muted">
        Anonymous and cookie-free: no IP addresses are stored, visitor IDs rotate daily, records are deleted after {RETENTION_DAYS} days. Your own visits are not
        counted while you are logged in here.
      </p>
    </div>
  );
}
