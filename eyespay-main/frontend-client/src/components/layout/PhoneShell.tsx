import { ReactNode } from 'react';
import StatusBar from './StatusBar';

interface PhoneShellProps {
  children: ReactNode;
  /** Affiche l'indicateur "home" iOS en bas. Désactivé pour les écrans plein écran caméra. */
  homeIndicator?: boolean;
  /** Label optionnel affiché sous le téléphone (utile en mode preview). */
  label?: string;
}

/**
 * Cadre téléphone pour preview desktop.
 * En production mobile, ce wrapper est remplacé par un `<div className="min-h-screen">` plein écran.
 * Voir App.tsx — on switche selon le breakpoint.
 */
export default function PhoneShell({
  children,
  homeIndicator = true,
  label,
}: PhoneShellProps) {
  return (
    <div className="relative inline-block">
      <div className="phone-shell">
        <div className="notch" />
        <StatusBar />
        <div className="phone-body scrollbar-hide relative flex-1 overflow-y-auto">
          {children}
        </div>
        {homeIndicator && <div className="home-indicator" />}
      </div>
      {label && (
        <div className="absolute -bottom-8 left-0 right-0 text-center text-xs font-light tracking-widest text-slate-500">
          {label}
        </div>
      )}
    </div>
  );
}
