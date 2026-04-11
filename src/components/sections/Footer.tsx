import { MapPin, Phone, Clock, ExternalLink } from 'lucide-react'
import { CatrinaMark } from '../shared/CatrinaMark'
import { InstagramIcon } from '../shared/InstagramIcon'

const UBER_EATS =
  'https://www.ubereats.com/cr-en/store/la-catrina-azul-palmares/T6q7e-NgVY-8SOhb9bGxCg'

export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="relative isolate overflow-hidden border-t border-white/5 bg-[var(--color-noche)] pt-20 pb-10">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[300px] w-[600px] -translate-x-1/2 rounded-full bg-[var(--color-azul-500)]/10 blur-[120px]" />

      <div className="relative mx-auto grid max-w-7xl gap-10 px-5 md:grid-cols-4 md:px-8">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-oro-300)]/40 bg-[var(--color-noche-2)]">
              <CatrinaMark className="h-8 w-8" />
            </span>
            <div className="leading-none">
              <p className="font-display text-base font-semibold tracking-[0.18em] text-white">
                LA CATRINA
              </p>
              <p className="font-display text-sm font-semibold tracking-[0.3em] text-[var(--color-azul-400)]">
                AZUL
              </p>
            </div>
          </div>
          <p className="mt-5 max-w-md text-sm text-white/55">
            Restaurante mexicano con alma costarricense en La Recta, Palmares.
            Sabor auténtico, atención familiar y delivery para toda la zona.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href="https://www.instagram.com/lacatrinaazul/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold text-white/80 transition hover:bg-white/10"
            >
              <InstagramIcon className="h-4 w-4" />
              @lacatrinaazul
            </a>
            <a
              href={UBER_EATS}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--color-oro-300)]/40 bg-[var(--color-oro-300)]/10 px-4 py-2 text-xs font-semibold text-[var(--color-oro-300)] transition hover:bg-[var(--color-oro-300)]/20"
            >
              Uber Eats
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[var(--color-oro-300)]">
            Contacto
          </p>
          <ul className="mt-5 space-y-4 text-sm text-white/70">
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 text-[var(--color-azul-300)]" />
              <span>
                La Recta, contiguo a la Cruz Roja,
                <br />
                Palmares, Alajuela, Costa Rica
              </span>
            </li>
            <li className="flex items-start gap-3">
              <Phone className="mt-0.5 h-4 w-4 text-[var(--color-azul-300)]" />
              <a href="tel:+50664723165" className="hover:text-white">
                +506 6472 3165
              </a>
            </li>
            <li className="flex items-start gap-3">
              <Clock className="mt-0.5 h-4 w-4 text-[var(--color-azul-300)]" />
              <span>Lun–Dom · hasta las 22:00</span>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[var(--color-oro-300)]">
            Explora
          </p>
          <ul className="mt-5 space-y-3 text-sm text-white/70">
            <li><a href="#menu" className="hover:text-white">Menú</a></li>
            <li><a href="#nosotros" className="hover:text-white">Nosotros</a></li>
            <li><a href="#galeria" className="hover:text-white">Galería</a></li>
            <li><a href="#resenas" className="hover:text-white">Reseñas</a></li>
            <li><a href="#contacto" className="hover:text-white">Reservaciones</a></li>
          </ul>
        </div>
      </div>

      <div className="relative mx-auto mt-16 flex max-w-7xl flex-col items-center justify-between gap-3 border-t border-white/5 px-5 pt-8 text-xs text-white/40 md:flex-row md:px-8">
        <p>© {year} La Catrina Azul · Palmares, Alajuela · Costa Rica</p>
        <p>
          Hecho con <span className="text-[var(--color-magenta)]">♥</span> en
          Palmares
        </p>
      </div>
    </footer>
  )
}
