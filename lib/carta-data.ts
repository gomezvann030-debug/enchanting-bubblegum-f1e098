export type Foto = {
  id: string
  src: string
  alt: string
  /** object-position afinado para que las caras queden centradas y no recortadas */
  posicion: string
  pie: string
}

export const FOTOS: Foto[] = [
  {
    id: 'foto-01',
    src: '/assets/images/foto-01.png',
    alt: 'Nuestras manos entrelazadas con las manillas',
    posicion: '50% 62%',
    pie: 'Te amo',
  },
  {
    id: 'foto-02',
    src: '/assets/images/foto-02.png',
    alt: 'francisssss dándome un beso en la frente',
    posicion: '55% 30%',
    pie: 'Te amo',
  },
  {
    id: 'foto-03',
    src: '/assets/images/foto-03.png',
    alt: 'Los dos acostados, riéndonos de cabeza',
    posicion: '50% 55%',
    pie: 'Te amo',
  },
  {
    id: 'foto-04',
    src: '/assets/images/foto-04.jpeg',
    alt: 'Nuestra foto frente al espejo',
    posicion: '50% 40%',
    pie: 'Te amo',
  },
  {
    id: 'foto-05',
    src: '/assets/images/foto-05.png',
    alt: 'Los dos abrazados de noche',
    posicion: '50% 55%',
    pie: 'Te amo',
  },
]

export const FOTO_PRINCIPAL = {
  src: '/assets/images/marco-corazones.png',
  alt: 'Nuestro marquito de corazones con las dos fotos',
}

export type Tarjeta = {
  id: string
  gato: string
  titulo: string
  texto: string
  nota?: string
}

export const TARJETAS: Tarjeta[] = [
  {
    id: 't1',
    gato: '/assets/images/gato-1.png',
    titulo: 'Para mi vida',
    texto: 'Hola mi vida… espero te guste este detallito. Te amoooo ♡',
  },
  {
    id: 't2',
    gato: '/assets/images/gato-2.png',
    titulo: 'Así te quiero',
    texto:
      'Yo te quiero por cómo eres. No por lo que haces ni por lo que me das, sino por esa forma tan tuya de ser.',
  },
  {
    id: 't3',
    gato: '/assets/images/gato-3.png',
    titulo: 'Nuestro futuro',
    texto: 'No me gusta pensar en mi futuro… pero quiero que tú seas mi futuro.',
  },
  {
    id: 't4',
    gato: '/assets/images/gato-4.png',
    titulo: 'Cerquita de ti',
    texto: 'Quiero que me sientas cerca, que sientas mi corazón y todo el cariño que me das.',
    nota: 'toca dos veces ♡',
  },
]

export const NOTITAS: string[] = [
  '🌷 Eres amable.',
  '☀️ Eres alegre.',
  '💌 Eres atento.',
  '🌱 Eres paciente.',
  '🫧 Eres sociable.',
  '🛠️ Eres súper trabajador.',
  '🏡 Le caes genial a mi mamá.',
  '🌻 Te encanta hablar y compartir conmigo.',
  '🧸 Siempre buscas hacerme feliz.',
  '💌 Nunca quieres verme triste.',
  '🌟 Todos los días me recuerdas cuánto me quieres.',
  '🤍 Me llenas de confianza.',
  '🩵 Me haces sentir segura.',
  '⭐ Eres mi protector.',
  '🌙 Amo tu sonrisa.',
  '☁️ Amo tus besos.',
  '🧸 Amo tus abrazos.',
  '✨ Tu comprensión me hace sentir en casa.',
  '💙 Eres mi inspiración.',
]

export const CARTA: string[] = [
  'Mi estrellita,',
  'A veces siento que no encuentro las palabras exactas para decirte todo lo que siento porque no soy la mejor escribiendo, pero hoy solo quiero recordarte lo mucho que te amo (♡´ ³`).',
  'Ya cumplimos 7 meses juntos y todavía me sorprende lo bonito que se siente compartir la vida contigo.',
  'Me haces inmensamente feliz con tu calidez, tu paciencia y la forma tan linda en la que me cuidas todos los días.',
  'Gracias por estos siete meses llenos de risas, abrazos reconfortantes y momentos hermosos ₍ᐢ..ᐢ₎♡.',
  'Me encanta todo de ti y lo bonito que es lo nuestro.',
  'Eres esa persona que me hace sentir segura, querida y profundamente amada.',
  'Te amo demasiado, hoy y siempre.',
  'Con todo mi corazón: Karoll.',
]
