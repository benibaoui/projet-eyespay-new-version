import { Signal, Wifi, BatteryFull } from 'lucide-react';

/**
 * Barre de statut iOS factice. Visible uniquement en mode preview desktop
 * (à l'intérieur du PhoneShell). En vraie app mobile, elle est masquée par
 * la barre native.
 */
export default function StatusBar() {
  return (
    <div className="flex h-11 items-center justify-between px-6 pt-3.5 text-[11px] font-medium text-white">
      <span>9:41</span>
      <div className="flex items-center gap-1.5">
        <Signal className="h-3 w-3" strokeWidth={2} />
        <Wifi className="h-3 w-3" strokeWidth={2} />
        <BatteryFull className="h-4 w-4" strokeWidth={2} />
      </div>
    </div>
  );
}
