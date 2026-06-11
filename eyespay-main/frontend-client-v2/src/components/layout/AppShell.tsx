import { type ReactNode } from 'react';

export default function AppShell({ children }: { children: ReactNode }) {
  return (
    <div
      className="relative flex min-h-[100dvh] flex-col"
      style={{
        paddingTop:   'env(safe-area-inset-top)',
        paddingLeft:  'env(safe-area-inset-left)',
        paddingRight: 'env(safe-area-inset-right)',
      }}
    >
      {children}
    </div>
  );
}
