import { LoginForm } from './login-form';

export const dynamic = 'force-dynamic';

export default function LoginPage() {
  return (
    <div className="mx-auto mt-[12vh] max-w-[380px] rounded-[24px] border border-hairline bg-white p-8">
      <h1 className="font-display text-[32px] font-semibold tracking-[-0.045em] text-ink">Analytics</h1>
      <p className="mt-1 text-[14px] text-muted">Private dashboard. Enter your admin password.</p>
      <LoginForm />
    </div>
  );
}
