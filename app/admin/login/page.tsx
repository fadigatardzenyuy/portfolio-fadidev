import { LogoMark } from '@/lib/brand';
import { LoginForm } from './login-form';

export const dynamic = 'force-dynamic';

export default function LoginPage() {
  return (
    <main className="grid min-h-screen place-items-center px-4 py-10">
      <div className="w-full max-w-[380px]">
        <div className="flex items-center gap-3">
          <LogoMark size={36} radius={14} />
          <div className="leading-tight">
            <p className="font-display text-[18px] font-semibold tracking-[-0.02em] text-ink">Analytics</p>
            <p className="text-[13px] text-muted">Fadidev Studio portfolio</p>
          </div>
        </div>
        <div className="mt-6 rounded-[14px] border border-[#E1E6E2] bg-white p-7">
          <h1 className="font-display text-[24px] font-semibold tracking-[-0.03em] text-ink">Log in</h1>
          <p className="mt-1 text-[14px] text-muted">This dashboard is private. Enter your admin password.</p>
          <LoginForm />
        </div>
      </div>
    </main>
  );
}
