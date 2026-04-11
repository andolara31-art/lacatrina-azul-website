import { Marquee } from '../magicui/Marquee'

const items = [
  'TACOS',
  'CEVICHES',
  'HAMBURGUESAS',
  'FUSIÓN',
  'DELIVERY',
  'OPEN LATE',
  'MEZCAL',
  'QUESABIRRIA',
]

export function MenuStrip() {
  return (
    <section
      aria-hidden="true"
      className="relative isolate overflow-hidden border-y border-black/20 bg-[var(--color-oro-300)] py-5"
    >
      <Marquee pauseOnHover className="[--gap:3rem] [--duration:40s]">
        {items.map((t, i) => (
          <div
            key={`${t}-${i}`}
            className="flex shrink-0 items-center gap-12 font-display text-2xl font-bold tracking-[0.25em] text-[var(--color-noche)] md:text-3xl"
          >
            <span>{t}</span>
            <span className="text-xl">✦</span>
          </div>
        ))}
      </Marquee>
    </section>
  )
}
