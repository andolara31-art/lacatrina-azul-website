import { useState, type FormEvent } from 'react'
import { Send, CircleCheck, AlertCircle, MapPin, Clock, Phone } from 'lucide-react'
import { BlurFade } from '../magicui/BlurFade'

const WEB3FORMS_KEY = '57188588-f5f6-4bac-9a8e-075d9af37752'

type Status = 'idle' | 'sending' | 'success' | 'error'

export function Reservation() {
  const [status, setStatus] = useState<Status>('idle')
  const [error, setError] = useState<string | null>(null)

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus('sending')
    setError(null)

    const form = e.currentTarget
    const formData = new FormData(form)
    formData.set('access_key', WEB3FORMS_KEY)
    formData.set('subject', 'Nueva reservación — La Catrina Azul')
    formData.set('from_name', 'Web La Catrina Azul')

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      })
      const data = await res.json()
      if (data.success) {
        setStatus('success')
        form.reset()
      } else {
        setStatus('error')
        setError(data.message ?? 'Ocurrió un error al enviar. Intenta de nuevo.')
      }
    } catch {
      setStatus('error')
      setError('No se pudo conectar. Intenta de nuevo o escríbenos por WhatsApp.')
    }
  }

  return (
    <section
      id="contacto"
      className="relative isolate overflow-hidden bg-[var(--color-noche-2)] py-24 md:py-32"
    >
      <div className="pointer-events-none absolute -left-40 top-20 h-[520px] w-[520px] rounded-full bg-[var(--color-azul-500)]/20 blur-[140px]" />
      <div className="pointer-events-none absolute -right-40 bottom-20 h-[460px] w-[460px] rounded-full bg-[var(--color-oro-300)]/10 blur-[140px]" />

      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-[1fr_1.1fr] lg:items-start">
        <BlurFade>
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--color-oro-300)]">
              Reservaciones
            </span>
            <h2 className="font-display mt-3 text-4xl font-semibold leading-tight text-white md:text-5xl">
              Aparta tu mesa en La Catrina Azul
            </h2>
            <p className="mt-5 text-base text-white/65">
              Dinos cuántos son, qué día y nosotros te confirmamos por
              WhatsApp. También puedes llamarnos directamente.
            </p>

            <ul className="mt-10 space-y-5 text-sm">
              <li className="flex items-start gap-4">
                <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--color-azul-400)]/30 bg-[var(--color-azul-500)]/15 text-[var(--color-azul-300)]">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-semibold text-white">La Recta, Palmares</p>
                  <p className="text-white/55">
                    Contiguo a la Cruz Roja, Alajuela, Costa Rica
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--color-oro-300)]/30 bg-[var(--color-oro-300)]/10 text-[var(--color-oro-300)]">
                  <Phone className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-semibold text-white">+506 6472 3165</p>
                  <p className="text-white/55">WhatsApp y llamadas</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white">
                  <Clock className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-semibold text-white">Abierto hasta 22:00</p>
                  <p className="text-white/55">Los 7 días de la semana</p>
                </div>
              </li>
            </ul>
          </div>
        </BlurFade>

        <BlurFade delay={0.15}>
          <form
            onSubmit={onSubmit}
            className="relative overflow-hidden rounded-3xl border border-white/5 bg-[var(--color-noche)]/70 p-6 backdrop-blur-xl md:p-10"
          >
            <input type="hidden" name="botcheck" className="hidden" />

            <div className="grid gap-5 md:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-xs uppercase tracking-[0.2em] text-white/50">
                  Nombre
                </span>
                <input
                  required
                  name="nombre" autoComplete="name"
                  type="text"
                  placeholder="Tu nombre"
                  className="input-dark"
                />
              </label>
              <label className="block">
                <span className="mb-2 block text-xs uppercase tracking-[0.2em] text-white/50">
                  Teléfono
                </span>
                <input
                  required
                  name="telefono" autoComplete="tel"
                  type="tel"
                  placeholder="+506 0000 0000"
                  className="input-dark"
                />
              </label>
              <label className="block">
                <span className="mb-2 block text-xs uppercase tracking-[0.2em] text-white/50">
                  Fecha
                </span>
                <input
                  required
                  name="fecha"
                  type="date"
                  className="input-dark"
                />
              </label>
              <label className="block">
                <span className="mb-2 block text-xs uppercase tracking-[0.2em] text-white/50">
                  Personas
                </span>
                <input
                  required
                  name="personas"
                  type="number"
                  min={1}
                  max={30}
                  placeholder="2"
                  className="input-dark"
                />
              </label>
            </div>

            <label className="mt-5 block">
              <span className="mb-2 block text-xs uppercase tracking-[0.2em] text-white/50">
                Mensaje (opcional)
              </span>
              <textarea
                name="mensaje"
                rows={4}
                placeholder="Alguna ocasión especial, alergias, preferencias..."
                className="input-dark resize-none"
              />
            </label>

            <button
              type="submit"
              disabled={status === 'sending'}
              className="group mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--color-azul-400)] px-6 py-4 text-sm font-semibold text-white shadow-[0_16px_50px_-12px_rgba(26,107,255,0.7)] transition-all hover:translate-y-[-1px] hover:bg-[var(--color-azul-500)] disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
            >
              {status === 'sending' ? 'Enviando...' : 'Reservar Mesa'}
              <Send className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>

            {status === 'success' && (
              <div role="status" className="mt-5 flex items-center gap-3 rounded-xl border border-emerald-400/30 bg-emerald-400/10 p-4 text-sm text-emerald-200">
                <CircleCheck className="h-5 w-5" />
                ¡Reservación enviada! Te confirmamos pronto.
              </div>
            )}
            {status === 'error' && (
              <div role="alert" className="mt-5 flex items-center gap-3 rounded-xl border border-red-400/30 bg-red-400/10 p-4 text-sm text-red-200">
                <AlertCircle className="h-5 w-5" />
                {error}
              </div>
            )}
          </form>
        </BlurFade>
      </div>
    </section>
  )
}
