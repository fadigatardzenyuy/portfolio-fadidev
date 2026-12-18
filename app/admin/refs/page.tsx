import Link from 'next/link';
import { cookies, headers } from 'next/headers';
import { redirect } from 'next/navigation';

import { when } from '@/components/admin/format';
import { LinkBuilder } from '@/components/admin/link-builder';
import { AdminShell } from '@/components/admin/shell';
import { Empty, NUM, Panel, RULE, TH } from '@/components/admin/ui';
import { eventsCollection } from '@/lib/analytics/db';
import { refLinks, type RefLink } from '@/lib/analytics/queries';
import { SESSION_COOKIE, verifySession } from '@/lib/analytics/session';

export const dynamic = 'force-dynamic';

export default async function RefsPage() {
  if (!verifySession((await cookies()).get(SESSION_COOKIE)?.value, process.env.ADMIN_SECRET)) redirect('/admin/login');

  const h = await headers();
  const site = `${h.get('x-forwarded-proto') ?? 'https'}://${h.get('host')}`;
  const col = eventsCollection();
  let refs: RefLink[] = [];
  if (col) {
    try {
      refs = await refLinks(await col);
    } catch {}
  }

  return (
    <AdminShell active="refs" title="Ref links">
      <div className="space-y-5">
        <Panel title="Make a link" aside="Send it to one company, and you'll see when they open it">
          <LinkBuilder site={site} />
        </Panel>

        <Panel title="Every ref link opened" flush>
          {refs.length === 0 ? (
            <div className="px-5 py-4">
              <Empty>None opened yet. Make a link above and send it with your next application.</Empty>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-[14px]">
                <thead>
                  <tr>
                    <th className={`${TH} px-5 pt-3`}>Ref</th>
                    <th className={`${TH} ${NUM} px-5 pt-3`}>Visitors</th>
                    <th className={`${TH} ${NUM} px-5 pt-3`}>Pages viewed</th>
                    <th className={`${TH} px-5 pt-3`}>Got in touch</th>
                    <th className={`${TH} px-5 pt-3`}>First opened</th>
                    <th className={`${TH} px-5 pt-3`}>Last opened</th>
                  </tr>
                </thead>
                <tbody>
                  {refs.map((r) => (
                    <tr key={r.key} className={`border-t ${RULE}`}>
                      <td className="px-5 py-3">
                        <Link href={`/admin/ref/${encodeURIComponent(r.key)}`} className="font-medium text-forest underline-offset-4 hover:underline">
                          {r.key}
                        </Link>
                      </td>
                      <td className={`px-5 py-3 ${NUM}`}>{r.visitors}</td>
                      <td className={`px-5 py-3 ${NUM}`}>{r.views}</td>
                      <td className="px-5 py-3">
                        {r.converted ? <span className="rounded-full bg-[#E4F0D9] px-2.5 py-0.5 text-[13px] font-medium text-[#2F6A14]">Yes</span> : <span className="text-muted">No</span>}
                      </td>
                      <td className="px-5 py-3 text-muted">{when(r.firstSeen)}</td>
                      <td className="px-5 py-3 text-ink">{when(r.lastSeen)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Panel>
      </div>
    </AdminShell>
  );
}
