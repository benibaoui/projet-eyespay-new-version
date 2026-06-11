import { useEffect } from 'react';

const DEFAULT = '#0a1a13';

export function useThemeColor(color: string) {
  useEffect(() => {
    const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (!meta) return;
    const prev = meta.content;
    meta.content = color;
    return () => { meta.content = prev; };
  }, [color]);
}
