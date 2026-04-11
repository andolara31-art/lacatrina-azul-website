import { Star, Quote } from 'lucide-react'
import { BlurFade } from '../magicui/BlurFade'
import { BorderBeam } from '../magicui/BorderBeam'
import { testimonials } from '../../data/testimonials'

export function Testimonials() {
  return (
    <section
      id="resenas"
      className="relative isolate overflow-hidden bg-[var(--color-noche)] py-24 md:py-32"
    >
      <div className="pointer-events-none absolute left-1/2 top-10 h-[400px] w-[900px] -translate-x-1/2 rounded-full bg-[var(--color-oro-300)]/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <BlurFade>
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--color-oro-300)]">
              Lo que dicen de nosotros
            </span>
            <h2 className="font-display mt-3 text-4xl font-semibold leading-tight text-white md:text-5xl">
              5 estrellas, una y otra vez
            </h2>
          </div>
        </BlurFade>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <BlurFade key={t.id} delay={0.12 + i * 0.1}>
              <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/5 bg-[var(--color-noche-2)] p-8">
                <Quote className="h-8 w-8 text-[var(--color-azul-400)]/40" />
                <p className="mt-5 font-display text-xl leading-relaxed text-white">
                  “{t.quote}”
                </p>
                <div className="mt-auto pt-8">
                  <div className="flex items-center gap-1">
                    {Array.from({ length: t.rating }).map((_, j) => (
                      <Star
                        key={j}
                        className="h-4 w-4 fill-[var(--color-oro-300)] text-[var(--color-oro-300)]"
                      />
                    ))}
                  </div>
                  <p className="mt-3 text-sm font-semibold text-white">
                    {t.author}
                  </p>
                  <p className="text-xs text-white/50">{t.source}</p>
                </div>
                {t.verified && <BorderBeam duration={10} size={70} />}
              </article>
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  )
}
