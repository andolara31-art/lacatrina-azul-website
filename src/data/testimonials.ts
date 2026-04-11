export type Testimonial = {
  id: string
  quote: string
  author: string
  source: string
  rating: number
  verified?: boolean
}

export const testimonials: Testimonial[] = [
  {
    id: 'tripadvisor-1',
    quote:
      'La atención increíble y la comida deliciosa. Un lugar que vale totalmente la visita en Palmares.',
    author: 'Reseña verificada',
    source: 'Tripadvisor · 5.0 ★',
    rating: 5,
    verified: true,
  },
  {
    id: 'local-1',
    quote:
      'Los tacos al pastor son los mejores que he probado en toda la zona. El ambiente y los detalles de la Catrina son únicos.',
    author: 'Daniela R.',
    source: 'Palmares, Alajuela',
    rating: 5,
  },
  {
    id: 'local-2',
    quote:
      'Pedí por Uber Eats y llegó perfecto, todavía caliente. La quesabirria con consomé es otro nivel.',
    author: 'Andrés M.',
    source: 'San Ramón',
    rating: 5,
  },
]
