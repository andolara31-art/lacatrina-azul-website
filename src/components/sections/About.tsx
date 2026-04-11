import { Flame, Heart, Utensils } from 'lucide-react'
import { BlurFade } from '../magicui/BlurFade'
import { SmartImage } from '../shared/SmartImage'
import { CatrinaMark } from '../shared/CatrinaMark'

const pillars = [
  {
    icon: Flame,
    title: 'Sabor auténtico',
    body: 'Recetas mexicanas tradicionales preparadas con técnica y producto fresco del Valle Central.',
  },
  {
    icon: Heart,
    title: 'Servicio que se siente',
    body: 'Atendemos cada mesa como familia — por eso somos 5★ en Tripadvisor.',
  },
  {
    icon: Utensils,
    title: 'Fusión sin miedo',
    body: 'Lo mejor de México y Costa Rica en un mismo plato, pensado para quien busca algo distinto.',
  },
]

export function About() {
  return (
    <section
      id="nosotros"
      className="relative isolate overflow-hidden bg-[var(--color-noche)] py-24 md:py-32"
    >
      <div className="pointer-events-none absolute right-0 top-10 h-[460px] w-[460px] rounded-full bg-[var(--color-oro-300)]/10 blur-[130px]" />

      <div className="relative mx-auto grid max-w-7xl gap-14 px-5 md:px-8 lg:grid-cols-2 lg:items-center">
        <BlurFade direction="right">
          <div className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-white/5">
              <SmartImage
                src="/images/about-interior.png"
                alt="Interior de La Catrina Azul"
                className="h-full w-full object-cover"
                fallback={
                  <div className="relative flex h-full w-full items-center justify-center bg-gradient-to-br from-[#0b1648] via-[#0a0a0a] to-[#17171a]">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(26,107,255,0.35),transparent_55%),radial-gradient(circle_at_70%_80%,rgba(212,168,67,0.2),transparent_55%)]" />
                    <CatrinaMark className="h-[360px] w-[360px] opacity-25" />
                  </div>
                }
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-noche)] via-transparent to-transparent" />
            </div>
            {/* Floating tag */}
            <div className="absolute -right-4 bottom-8 hidden rounded-2xl border border-[var(--color-oro-300)]/40 bg-[var(--color-noche-2)]/90 p-5 backdrop-blur-xl md:block">
              <p className="font-display text-3xl font-semibold text-white">
                Desde 2024
              </p>
              <p className="mt-1 text-xs uppercase tracking-[0.25em] text-[var(--color-oro-300)]">
                En Palmares
              </p>
            </div>
          </div>
        </BlurFade>

        <BlurFade direction="left" delay={0.1}>
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--color-oro-300)]">
              Nuestra historia
            </span>
            <h2 className="font-display mt-3 text-4xl font-semibold leading-tight text-white md:text-5xl">
              Una experiencia que va más allá del sabor
            </h2>
            <p className="mt-5 text-base text-white/65">
              La Catrina Azul nace en Palmares, Alajuela, con una misión clara:
              llevar la cocina mexicana a otro nivel usando ingredientes
              costarricenses y una atención que no se olvida. Cada plato es una
              celebración de color, tradición y sabor.
            </p>

            <div className="mt-10 grid gap-5 sm:grid-cols-3">
              {pillars.map((p) => {
                const Icon = p.icon
                return (
                  <div
                    key={p.title}
                    className="rounded-2xl border border-white/5 bg-white/[0.02] p-5 transition hover:border-[var(--color-azul-400)]/30"
                  >
                    <Icon className="h-5 w-5 text-[var(--color-azul-300)]" />
                    <h3 className="mt-4 font-display text-lg font-semibold text-white">
                      {p.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-white/55">
                      {p.body}
                    </p>
                  </div>
                )
              })}
            </div>
          </div>
        </BlurFade>
      </div>
    </section>
  )
}
