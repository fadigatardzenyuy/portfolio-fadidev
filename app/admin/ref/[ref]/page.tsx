import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

import { JourneyView } from '@/components/admin/journey-view';
import { AdminShell } from '@/components/admin/shell';
import { cleanRef } from '@/lib/analytics/core';
import { eventsCollection } from '@/lib/analytics/db';
import { journey } from '@/lib/analytics/queries';
import { SESSION_COOKIE, verifySession } from '@/lib/analytics/session';

export const dynamic = 'force-dynamic';

export default async function RefPage({ params }: { params: Promise<{ ref: string }> }) {
  if (!verifySession((await cookies()).get(SESSION_COOKIE)?.value, process.env.ADMIN_SECRET)) redirect('/admin/login');

  const raw = (await params).ref;
  let decoded = raw;
  try {
    decoded = decodeURIComponent(raw);
  } catch {}
  const ref = cleanRef(decoded);
  if (!ref) redirect('/admin');

  const col = eventsCollection();
  if (!col) redirect('/admin');
  const visits = await journey(await col, ref);
  return (
    <AdminShell active="refs" title={`Ref link: ${ref}`}>
      <JourneyView refName={ref} visits={visits} />
    </AdminShell>
  );
}
