/* Las piezas de la Prefectura, tal como las entregó.

   Son copias exactas de los archivos originales: no se recortan, no se
   recomponen y no se convierten. El hueco se adapta a la pieza y no al revés,
   por eso cada una declara su medida. `poster` es lo que se ve antes de
   reproducir, y siempre para quien pidió menos movimiento en su sistema.

   Los nombres de archivo evitan a propósito «ads», «banner» y las medidas tipo
   728x90: los bloqueadores filtran por esas palabras en la URL. */

export type Piece = {
  src: string;
  type: 'image' | 'video';
  /* Medida real del archivo: de aquí sale la proporción. */
  width: number;
  height: number;
  /* Ancho en pantalla. Si la columna es más angosta, la pieza se reduce entera. */
  display: number;
  alt: string;
  poster?: string;
};

const DIR = '/img/piezas';

export const HORARIO: Piece = {
  src: `${DIR}/horario.jpg`,
  type: 'image',
  width: 625,
  height: 1250,
  display: 300,
  alt: 'Prefectura del Guayas: Guayas no tiene horario. Nosotros tampoco.',
};

export const HORARIO_VIDEO: Piece = {
  src: `${DIR}/horario.mp4`,
  type: 'video',
  width: 300,
  height: 600,
  display: 300,
  alt: 'Prefectura del Guayas: Guayas no tiene horario. Nosotros tampoco.',
  poster: `${DIR}/horario.jpg`,
};

export const PRESENCIA: Piece = {
  src: `${DIR}/presencia.jpg`,
  type: 'image',
  width: 333,
  height: 1250,
  display: 160,
  alt: 'Prefectura del Guayas: Estamos donde nuestra gente nos necesita.',
};

export const DARLE: Piece = {
  src: `${DIR}/darle.jpg`,
  type: 'image',
  width: 250,
  height: 1250,
  display: 120,
  alt: 'Prefectura del Guayas: Darle a Guayas lo que necesita realmente.',
};

export const DARLE_VIDEO: Piece = {
  src: `${DIR}/darle.mp4`,
  type: 'video',
  width: 120,
  height: 600,
  display: 120,
  alt: 'Prefectura del Guayas: Darle a Guayas lo que necesita.',
  poster: `${DIR}/darle.jpg`,
};

export const DARLE_FRANJA: Piece = {
  src: `${DIR}/darle-franja.mp4`,
  type: 'video',
  width: 728,
  height: 90,
  display: 1200,
  alt: 'Prefectura del Guayas: Darle a Guayas lo que necesita realmente.',
  poster: `${DIR}/darle-franja.jpg`,
};

export const CAUCES: Piece = {
  src: `${DIR}/cauces.jpg`,
  type: 'image',
  width: 1517,
  height: 188,
  display: 1200,
  alt: 'Prefectura del Guayas: 300 km de cauces intervenidos.',
};

export const NECESITA: Piece = {
  src: `${DIR}/necesita.jpg`,
  type: 'image',
  width: 625,
  height: 521,
  display: 300,
  alt: 'Prefectura del Guayas: Lo que Guayas necesita: hechos, presencia y soluciones.',
};

export const NECESITA_VIDEO: Piece = {
  src: `${DIR}/necesita.mp4`,
  type: 'video',
  width: 300,
  height: 250,
  display: 300,
  alt: 'Prefectura del Guayas: Lo que Guayas necesita: hechos, presencia y soluciones.',
  poster: `${DIR}/necesita.jpg`,
};
