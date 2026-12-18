import { useEffect, useRef } from 'react';
import type { Piece } from '../data/pieces';

/* Pinta una pieza publicitaria completa, con su propia proporción: nunca se
   recorta. El video va sin sonido y en bucle; solo se descarga y reproduce
   cuando entra en pantalla, y se queda en su `poster` si el lector pidió
   menos movimiento. */

export function PieceView({ piece, onError }: { piece: Piece; onError: () => void }) {
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = video.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const observer = new IntersectionObserver(([entry]) => {
      // El navegador puede negar la reproducción (ahorro de batería): queda el poster.
      if (entry.isIntersecting) el.play().catch(() => {});
      else el.pause();
    }, { threshold: 0.25 });
    observer.observe(el);
    return () => observer.disconnect();
  }, [piece.src]);

  const common = {
    width: piece.width,
    height: piece.height,
    onError,
    className: 'block w-full h-auto',
    style: { aspectRatio: `${piece.width} / ${piece.height}` },
  };

  return piece.type === 'video' ? (
    <video
      ref={video}
      key={piece.src}
      src={piece.src}
      poster={piece.poster}
      aria-label={piece.alt}
      muted
      loop
      playsInline
      preload="none"
      disablePictureInPicture
      {...common}
    />
  ) : (
    <img src={piece.src} alt={piece.alt} loading="lazy" decoding="async" {...common} />
  );
}
