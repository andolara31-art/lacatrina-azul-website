import { ArrowUpRight } from 'lucide-react'
import { menuItems, type MenuItem } from '../../data/menu'
import { BlurFade } from '../magicui/BlurFade'
import { MagicCard } from '../magicui/MagicCard'
import { BorderBeam } from '../magicui/BorderBeam'
import { SmartImage } from '../shared/SmartImage'

export function Menu() {
  return (
    <section
      id="menu"
      className="relative isolate overflow-hidden bg-[var(--color-noche)] py-24 md:py-32"
    >
      <div className="pointer-events-none absolute left-1/2 top-0 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-[var(--color-azul-500)]/20 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <BlurFade>
          <div className="flex flex-col items-center text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--color-oro-300)]">
              Nuestro Menú
            </span>
            <h2 className="font-display mt-3 text-4xl font-semibold leading-tight text-white md:text-6xl">
              Platos que cuentan <br className="hidden md:block" /> historias
            </h2>
            <p className="mt-5 max-w-2xl text-base text-white/60">
              Una selección de nuestras creaciones más pedidas. Cada bocado es
              una mezcla honesta entre tradición mexicana y producto local
              costarricense.
            </p>
          </div>
        </BlurFade>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {menuItems.map((item, i) => (
            <BlurFade key={item.id} delay={0.1 + i * 0.08}>
              <MenuCard item={item} />
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  )
}

function MenuCard({ item }: { item: MenuItem }) {
  const Icon = item.icon
  return (
    <MagicCard className="h-full">
      <div className="relative flex h-full flex-col overflow-hidden rounded-2xl bg-[var(--color-noche-2)]">
        <div className="relative aspect-[4/5] w-full overflow-hidden">
          <SmartImage
            src={item.image}
            alt={item.name}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
            fallback={
              <div
                className={`relative flex h-full w-full items-center justify-center bg-gradient-to-br ${item.accent}`}
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(26,107,255,0.25),transparent_55%),radial-gradient(circle_at_70%_70%,rgba(212,168,67,0.18),transparent_55%)]" />
                <div className="relative flex flex-col items-center">
                  <div className="rounded-full border border-[var(--color-oro-300)]/30 bg-black/40 p-6 backdrop-blur-sm">
                    <Icon className="h-14 w-14 text-[var(--color-oro-300)]" />
                  </div>
                  <span className="mt-4 font-display text-sm uppercase tracking-[0.3em] text-white/50">
                    La Catrina Azul
                  </span>
                </div>
              </div>
            }
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-noche)] via-[var(--color-noche)]/10 to-transparent" />

          {item.badge && (
            <span className="absolute left-4 top-4 rounded-full border border-[var(--color-oro-300)]/50 bg-black/60 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--color-oro-300)] backdrop-blur-md">
              {item.badge}
            </span>
          )}
        </div>

        <div className="relative flex flex-1 flex-col gap-4 p-6">
          <div className="flex items-start justify-between gap-4">
            <h3 className="font-display text-2xl font-semibold text-white">
              {item.name}
            </h3>
            <span className="shrink-0 font-display text-xl font-semibold text-[var(--color-oro-300)]">
              {item.price}
            </span>
          </div>
          <p className="text-sm leading-relaxed text-white/60">
            {item.description}
          </p>
          <div className="mt-auto flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-azul-300)]">
            Pedir <ArrowUpRight className="h-3.5 w-3.5" />
          </div>
        </div>

        {item.badge && <BorderBeam duration={9} size={70} />}
      </div>
    </MagicCard>
  )
}
