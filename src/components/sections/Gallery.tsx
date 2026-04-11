import { BlurFade } from '../magicui/BlurFade'
import { SmartImage } from '../shared/SmartImage'
import { CatrinaMark } from '../shared/CatrinaMark'
import { Flame, Fish, Martini, Sparkles, Sandwich, CakeSlice } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

type Item = {
  src: string
  alt: string
  span: string
  icon: LucideIcon
  tone: string
  label: string
}

const items: Item[] = [
  {
    src: '/images/gallery/catrina-mural.png',
    alt: 'Mural Catrina Azul',
    span: 'md:col-span-2 md:row-span-2 aspect-square md:aspect-auto',
    icon: Sparkles,
    tone: 'from-[#0b1648] to-[#17171a]',
    label: 'Arte Catrina',
  },
  {
    src: '/images/menu/taco-pastor.png',
    alt: 'Tacos al pastor',
    span: 'aspect-square',
    icon: Flame,
    tone: 'from-[#0b1648]/60 to-[#0a0a0a]',
    label: 'Tacos al pastor',
  },
  {
    src: '/images/menu/ceviche.png',
    alt: 'Ceviche La Catrina',
    span: 'aspect-square',
    icon: Fish,
    tone: 'from-[#0a0a0a] to-[#172b8f]/60',
    label: 'Ceviche',
  },
  {
    src: '/images/gallery/ambiente.png',
    alt: 'Ambiente nocturno',
    span: 'aspect-square',
    icon: Sandwich,
    tone: 'from-[#17171a] to-[#8f6718]/60',
    label: 'Ambiente',
  },
  {
    src: '/images/menu/margarita-azul.png',
    alt: 'Margarita azul',
    span: 'aspect-square',
    icon: Martini,
    tone: 'from-[#0a0a0a] to-[#1a6bff]/50',
    label: 'Coctelería',
  },
  {
    src: '/images/gallery/catrina-corner.png',
    alt: 'Rincón Catrina',
    span: 'aspect-square md:col-span-2 md:aspect-[2/1]',
    icon: CakeSlice,
    tone: 'from-[#0b1648]/70 to-[#b64f00]/30',
    label: 'Detalles',
  },
]

export function Gallery() {
  return (
    <section
      id="galeria"
      className="relative isolate overflow-hidden bg-[var(--color-noche-2)] py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <BlurFade>
          <div className="flex items-end justify-between gap-6">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--color-oro-300)]">
                Galería
              </span>
              <h2 className="font-display mt-3 text-4xl font-semibold leading-tight text-white md:text-5xl">
                Vive La Catrina Azul
              </h2>
            </div>
            <p className="hidden max-w-sm text-sm text-white/60 md:block">
              Platos, rincones y momentos que hacen que la gente vuelva.
            </p>
          </div>
        </BlurFade>

        <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-5">
          {items.map((item, i) => (
            <BlurFade key={item.src} delay={i * 0.08}>
              <GalleryCard item={item} />
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  )
}

function GalleryCard({ item }: { item: Item }) {
  const Icon = item.icon
  return (
    <div
      className={`group relative overflow-hidden rounded-2xl border border-white/5 ${item.span}`}
    >
      <SmartImage
        src={item.src}
        alt={item.alt}
        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
        fallback={
          <div
            className={`relative flex h-full w-full items-center justify-center bg-gradient-to-br ${item.tone}`}
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(26,107,255,0.25),transparent_55%),radial-gradient(circle_at_70%_70%,rgba(212,168,67,0.18),transparent_55%)]" />
            <CatrinaMark className="absolute -right-4 -bottom-4 h-44 w-44 opacity-20" />
            <div className="relative z-10 flex flex-col items-center">
              <div className="rounded-full border border-[var(--color-oro-300)]/30 bg-black/40 p-5 backdrop-blur-sm">
                <Icon className="h-8 w-8 text-[var(--color-oro-300)]" />
              </div>
              <span className="mt-3 font-display text-xs uppercase tracking-[0.25em] text-white/60">
                {item.label}
              </span>
            </div>
          </div>
        }
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--color-noche)]/80 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
    </div>
  )
}
