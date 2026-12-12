import { afterEach } from 'vitest';

// Unmount React trees between tests (vitest has no globals, so RTL can't auto-clean).
afterEach(async () => {
  if (typeof document === 'undefined') return;
  const { cleanup } = await import('@testing-library/react');
  cleanup();
});
