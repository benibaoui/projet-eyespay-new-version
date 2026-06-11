import { ReactNode } from 'react';

interface AppShellProps {
  children: ReactNode;
  homeIndicator?: boolean;
}

/**
 * Wrapper racine : occupe tout l'écran en respectant les safe areas iOS
 * (notch / Dynamic Island en haut, home indicator en bas).
 */
export default function AppShell({ children }: AppShellProps) {
  return (
    <div
      className="relative flex min-h-[100dvh] flex-col"
      style={{
        paddingTop: 'env(safe-area-inset-top)',
        paddingLeft: 'env(safe-area-inset-left)',
        paddingRight: 'env(safe-area-inset-right)',
      }}
    >
      {children}
    </div>
  );
}
