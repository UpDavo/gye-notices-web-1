import { useSyncExternalStore } from 'react';

/* Mismo corte que `md:` en Tailwind. Se decide en JavaScript y no con clases
   para no descargar la pieza que no se va a ver. */
const QUERY = '(max-width: 767px)';

function subscribe(onChange: () => void) {
  const media = window.matchMedia(QUERY);
  media.addEventListener('change', onChange);
  return () => media.removeEventListener('change', onChange);
}

export function useIsMobile(): boolean {
  return useSyncExternalStore(subscribe, () => window.matchMedia(QUERY).matches, () => false);
}
