import { Star, Truck, Clock4, MapPin } from 'lucide-react'
import { BlurFade } from '../magicui/BlurFade'
import { NumberTicker } from '../magicui/NumberTicker'

const stats = [
  {
    icon: Star,
    value: 5,
    decimals: 1,
    suffix: '★',
    label: 'Rating en Tripadvisor',
  },
  {
    icon: Truck,
    value: 100,
    decimals: 0,
    suffix: '%',
    label: 'Delivery activo en Uber Eats',
  },
  { icon: Clock4, value: 7, decimals: 0, suffix: ' días', label: 'Abiertos toda la semana' },
  {
    icon: MapPin,
    value: 1,
    decimals: 0,
    suffix: '°',
    label: 'Mexicano premium en Palmares',
  },
]

export function Stats() {
  return (
    <section className="relative isolate overflow-hidden bg-[var(--color-noche-2)] py-20">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => {
            const Icon = s.icon
            return (
              <BlurFade key={s.label} delay={i * 0.12}>
                <div className="group relative overflow-hidden rounded-2xl border border-white/5 bg-white/[0.02] p-7 transition hover:border-[var(--color-oro-300)]/30">
                  <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[var(--color-azul-500)]/10 blur-2xl transition group-hover:bg-[var(--color-azul-500)]/20" />
                  <Icon className="h-6 w-6 text-[var(--color-oro-300)]" />
                  <div className="mt-6 flex items-baseline gap-1">
                    <NumberTicker
                      value={s.value}
                      decimalPlaces={s.decimals}
                      className="font-display text-5xl font-semibold text-white"
                    />
                    <span className="font-display text-3xl font-semibold text-[var(--color-azul-300)]">
                      {s.suffix}
                    </span>
                  </div>
                  <p className="mt-3 text-sm text-white/60">{s.label}</p>
                </div>
              </BlurFade>
            )
          })}
        </div>
      </div>
    </section>
  )
}
