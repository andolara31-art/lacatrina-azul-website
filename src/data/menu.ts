import type { LucideIcon } from 'lucide-react'
import { Beef, Fish, Sandwich, Flame, CakeSlice, Martini } from 'lucide-react'

export type MenuItem = {
  id: string
  name: string
  description: string
  price: string
  badge?: string
  image: string
  icon: LucideIcon
  accent: string
}

export const menuItems: MenuItem[] = [
  {
    id: 'taco-pastor',
    name: 'Tacos al Pastor',
    description:
      'Pastor marinado 24 h, piña asada, cilantro fresco, salsa macha y tortilla de maíz criollo.',
    price: '₡4.900',
    badge: 'Favorito',
    image: '/images/menu/taco-pastor.png',
    icon: Flame,
    accent: 'from-azul-400/30 via-azul-500/10 to-transparent',
  },
  {
    id: 'ceviche-tico',
    name: 'Ceviche La Catrina',
    description:
      'Camarón del Pacífico, leche de tigre con chipotle, palmito de Palmares, plátano crocante.',
    price: '₡6.500',
    badge: 'Fresco',
    image: '/images/menu/ceviche.png',
    icon: Fish,
    accent: 'from-oro-300/25 via-oro-400/10 to-transparent',
  },
  {
    id: 'burger-fusion',
    name: 'Burger Azul Fusión',
    description:
      'Doble carne smash, queso Oaxaca fundido, mayo chipotle, pickles de jalapeño, pan brioche.',
    price: '₡7.800',
    image: '/images/menu/burger-fusion.png',
    icon: Sandwich,
    accent: 'from-magenta/25 via-magenta-soft/10 to-transparent',
  },
  {
    id: 'quesabirria',
    name: 'Quesabirria Catrina',
    description:
      'Res cocida lentamente en adobo rojo, queso derretido crujiente y consomé para bañar.',
    price: '₡7.200',
    badge: 'Nuevo',
    image: '/images/menu/quesabirria.png',
    icon: Beef,
    accent: 'from-azul-300/30 via-azul-500/10 to-transparent',
  },
  {
    id: 'tres-leches',
    name: 'Tres Leches de la Casa',
    description:
      'Esponja de vainilla, tres leches, coulis de fresa y polvo de oro comestible.',
    price: '₡3.900',
    image: '/images/menu/tres-leches.png',
    icon: CakeSlice,
    accent: 'from-oro-200/25 via-oro-300/10 to-transparent',
  },
  {
    id: 'margarita-azul',
    name: 'Margarita Azul',
    description:
      'Tequila reposado, curazao azul, limón, sal de gusano y humo de mezquite.',
    price: '₡4.500',
    badge: 'Signature',
    image: '/images/menu/margarita-azul.png',
    icon: Martini,
    accent: 'from-azul-400/40 via-azul-600/10 to-transparent',
  },
]
