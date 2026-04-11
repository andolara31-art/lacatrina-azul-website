# La Catrina Azul

Sitio web del restaurante **La Catrina Azul** — cocina mexicana con alma costarricense en La Recta, Palmares, Alajuela, Costa Rica.

- **Instagram:** [@lacatrinaazul](https://www.instagram.com/lacatrinaazul/)
- **Teléfono / WhatsApp:** +506 6472 3165
- **Delivery:** [Uber Eats](https://www.ubereats.com/cr-en/store/la-catrina-azul-palmares/T6q7e-NgVY-8SOhb9bGxCg)
- **Horario:** Lun–Dom · hasta las 22:00

## Stack

- React 19 + TypeScript + Vite 8
- Tailwind CSS v4 (`@theme` tokens)
- Framer Motion (animaciones, parallax, scroll reveal)
- Magic UI (BlurFade, AnimatedShinyText, Marquee, MagicCard, NumberTicker, BorderBeam) — reescritos contra `framer-motion`
- Web3Forms para el formulario de reservaciones
- Paleta de marca: negro `#0A0A0A`, azul eléctrico `#1A6BFF`, dorado `#D4A843`, hueso `#F5F0E8`, magenta `#C2185B`

## Desarrollo

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # tsc -b && vite build
npm run preview  # previsualizar el build
```

## Estructura

```
src/
├── components/
│   ├── magicui/          # BlurFade, AnimatedShinyText, Marquee, MagicCard, NumberTicker, BorderBeam
│   ├── sections/         # Navbar, Hero, MenuStrip, Menu, About, Stats, Gallery, Testimonials, Reservation, Footer
│   ├── shared/           # CatrinaMark, InstagramIcon, SmartImage
│   └── WhatsAppFab.tsx
├── data/                 # menu.ts, testimonials.ts
├── lib/utils.ts
├── App.tsx
├── index.css             # @theme con tokens de marca + keyframes
└── main.tsx
```

## Imágenes

Los componentes `SmartImage` aceptan un `src` (p. ej. `/images/menu/taco-pastor.png`) y un `fallback` visual en gradiente + icono Lucide. Esto significa que:

- Si **colocas archivos reales** en `public/images/menu/` y `public/images/gallery/`, se cargan automáticamente.
- Si **no hay archivos**, la web sigue luciendo coherente con placeholders temáticos en azul/dorado sobre negro.

Paths esperados:

```
public/images/hero-bg.png
public/images/about-interior.png
public/images/menu/taco-pastor.png
public/images/menu/ceviche.png
public/images/menu/burger-fusion.png
public/images/menu/quesabirria.png
public/images/menu/tres-leches.png
public/images/menu/margarita-azul.png
public/images/gallery/catrina-mural.png
public/images/gallery/catrina-corner.png
public/images/gallery/ambiente.png
public/images/gallery/barra.png
```

## Reservaciones

El formulario de reservaciones usa [Web3Forms](https://web3forms.com). La access key está en `src/components/sections/Reservation.tsx`. Al enviar, se dispara un correo al destinatario configurado en Web3Forms.
