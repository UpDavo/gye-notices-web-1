import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useIsMobile } from '../../hooks/useIsMobile';
import { PieceView } from '../PieceView';
import { Reveal } from '../ui/ScrollMotion';
import { adForSlot, type Ad, type AdSlot } from '../../data/ads';

/* Los espacios publicitarios de Guayas Hoy.

   La pieza se muestra entera y manda su medida, que se reserva desde el primer
   frame para que la página no se mueva al cargarla. Si el hueco no tiene pieza
   en pauta, o la suya no carga, no se pinta nada.

   Va sin rótulo visible: la pieza ya trae la marca del anunciante. Se anuncia
   como publicidad a los lectores de pantalla, y los enlaces externos salen con
   `rel="sponsored"`. */

type Props = {
  slot: AdSlot;
  className?: string;
};

function AdLink({ ad, children }: { ad: Ad; children: React.ReactNode }) {
  if (!ad.link_url) return <div>{children}</div>;
  if (ad.link_url.startsWith('/')) {
    return <Link to={ad.link_url} className="block no-underline">{children}</Link>;
  }
  return (
    <a
      href={ad.link_url}
      className="block no-underline"
      rel={ad.open_in_new_tab ? 'sponsored noopener noreferrer' : 'sponsored'}
      {...(ad.open_in_new_tab ? { target: '_blank' } : {})}
    >
      {children}
    </a>
  );
}

/* La pieza de un hueco en esta pantalla, o `null` si ahí no va ninguna. */
function usePiece(slot: AdSlot) {
  const mobile = useIsMobile();
  const ad = adForSlot(slot);
  if (!ad) return null;
  const piece = mobile && ad.piece_mobile !== undefined ? ad.piece_mobile : ad.piece;
  return piece && { ad, piece };
}

/* El hueco desnudo, sin franja ni contenedor: sirve igual en una columna
   lateral que dentro de una franja a todo el ancho. */
export function AdSpace({ slot, className = '' }: Props) {
  const [failed, setFailed] = useState(false);
  const current = usePiece(slot);
  if (!current || failed) return null;
  const { ad, piece } = current;

  return (
    <figure
      aria-label={`Publicidad: ${ad.advertiser}`}
      className={`m-0 mx-auto w-full ${className}`}
      style={{ maxWidth: piece.display }}
    >
      <AdLink ad={ad}>
        <PieceView piece={piece} onError={() => setFailed(true)} />
      </AdLink>
    </figure>
  );
}

/* La franja a todo el ancho, con el contenedor y el ritmo vertical de la
   portada. Es lo que se usa entre bloques. */
export function AdBand({ slot, className = '' }: Props) {
  if (!usePiece(slot)) return null;

  return (
    <section aria-label="Publicidad" className={`px-4 md:px-6 pt-16 md:pt-20 ${className}`}>
      <div className="max-w-[1200px] mx-auto">
        <Reveal>
          <AdSpace slot={slot} />
        </Reveal>
      </div>
    </section>
  );
}
