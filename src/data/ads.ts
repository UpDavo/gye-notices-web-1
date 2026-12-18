/* Publicidad de Guayas Hoy.

   `ADS` son las piezas en pauta. Poner una es añadir aquí su entrada, con el
   hueco donde va; al terminar la campaña se borra. Un hueco sin pieza no pinta
   nada: ni cartel ni espacio en blanco.

   Igual que `banners.ts`, esto vive quemado en el repo y no en la API: son
   pocas piezas y cambian por temporada. Cambiar una pauta es editar este
   archivo y desplegar. */

import {
  CAUCES, DARLE_FRANJA, DARLE_VIDEO, HORARIO, HORARIO_VIDEO, NECESITA, NECESITA_VIDEO, PRESENCIA,
  type Piece,
} from './pieces';

export type AdSlot =
  | 'home-top'      // bajo el hero de portada
  | 'home-mid'      // a media portada, entre bloques
  | 'home-column'   // junto a tendencias, en portada
  | 'home-feed'     // bajo las secciones de «Explora la provincia»
  | 'rail'          // columna lateral de /noticias
  | 'article-rail'  // columna lateral de una nota
  | 'article-end'   // al final de la nota, antes de las relacionadas
  | 'section-top';  // cabecera de una sección

export type Ad = {
  key: string;
  slot: AdSlot;
  /* Quién paga. No se ve: lo leen los lectores de pantalla. */
  advertiser: string;
  piece: Piece;
  /* La pieza en móvil. `null` oculta el hueco entero: una franja de 728 px
     reducida a un teléfono no se lee. Sin definir, se usa la misma. */
  piece_mobile?: Piece | null;
  link_url: string;
  open_in_new_tab: boolean;
  /* Ventana de campaña, ISO (`2026-09-01` o con hora). Opcional: sirve para
     dejar una pauta programada y que se apague sola el día que termina, sin
     desplegar. */
  starts_at?: string;
  ends_at?: string;
  order: number;
};

const ANUNCIANTE = 'Prefectura del Guayas';
const ENLACE = 'https://www.instagram.com/prefecturadelguayas/';

/* Campaña de la Prefectura. Ninguna página repite mensaje, y cada hueco lleva
   uno distinto del que ocupa el mismo lugar en El Guayasense. Si se cambia una
   pieza aquí, hay que mirar también `avisos.ts` de la otra web. */
export const ADS: Ad[] = [
  {
    key: 'prefectura-home-top',
    slot: 'home-top',
    advertiser: ANUNCIANTE,
    piece: DARLE_FRANJA,
    piece_mobile: NECESITA,
    link_url: ENLACE,
    open_in_new_tab: true,
    order: 10,
  },
  {
    key: 'prefectura-home-column',
    slot: 'home-column',
    advertiser: ANUNCIANTE,
    piece: HORARIO_VIDEO,
    link_url: ENLACE,
    open_in_new_tab: true,
    order: 10,
  },
  {
    key: 'prefectura-home-mid',
    slot: 'home-mid',
    advertiser: ANUNCIANTE,
    piece: CAUCES,
    piece_mobile: null,
    link_url: ENLACE,
    open_in_new_tab: true,
    order: 10,
  },
  {
    key: 'prefectura-home-feed',
    slot: 'home-feed',
    advertiser: ANUNCIANTE,
    piece: PRESENCIA,
    piece_mobile: null,
    link_url: ENLACE,
    open_in_new_tab: true,
    order: 10,
  },
  {
    key: 'prefectura-rail',
    slot: 'rail',
    advertiser: ANUNCIANTE,
    piece: DARLE_VIDEO,
    piece_mobile: NECESITA_VIDEO,
    link_url: ENLACE,
    open_in_new_tab: true,
    order: 10,
  },
  {
    key: 'prefectura-article-rail',
    slot: 'article-rail',
    advertiser: ANUNCIANTE,
    piece: HORARIO,
    link_url: ENLACE,
    open_in_new_tab: true,
    order: 10,
  },
  {
    key: 'prefectura-article-end',
    slot: 'article-end',
    advertiser: ANUNCIANTE,
    piece: CAUCES,
    piece_mobile: NECESITA,
    link_url: ENLACE,
    open_in_new_tab: true,
    order: 10,
  },
  {
    key: 'prefectura-section-top',
    slot: 'section-top',
    advertiser: ANUNCIANTE,
    piece: DARLE_FRANJA,
    piece_mobile: NECESITA,
    link_url: ENLACE,
    open_in_new_tab: true,
    order: 10,
  },
];

/* La pieza que toca pintar en un hueco, o `null` si está libre.

   Se calcula en cada render y no una sola vez al importar: una pestaña abierta
   toda la tarde no debe seguir mostrando una campaña que ya venció. */
export function adForSlot(slot: AdSlot, now: Date = new Date()): Ad | null {
  const t = now.getTime();
  const live = ADS.filter((ad) => ad.slot === slot)
    .filter((ad) => !ad.starts_at || Date.parse(ad.starts_at) <= t)
    .filter((ad) => !ad.ends_at || Date.parse(ad.ends_at) >= t)
    .sort((a, b) => a.order - b.order);
  return live[0] ?? null;
}
