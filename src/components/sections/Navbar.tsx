import { useRef, useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Menu as MenuIcon, X, MapPin } from 'lucide-react'
import { CatrinaMark } from '../shared/CatrinaMark'
import { cn } from '../../lib/utils'

const links = [
  { href: '#menu', label: 'Menú' },
  { href: '#nosotros', label: 'Nosotros' },
  { href: '#galeria', label: 'Galería' },
  { href: '#resenas', label: 'Reseñas' },
  { href: '#contacto', label: 'Contacto' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      menuButton.current?.focus()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-500',
        scrolled
          ? 'backdrop-blur-xl bg-[#0a0a0a]/80 border-b border-white/5'
          : 'bg-transparent',
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-4 md:px-8">
        <a href="#inicio" className="group flex items-center gap-3">
          <span className="relative inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--color-oro-300)]/40 bg-[var(--color-noche-2)]">
            <CatrinaMark className="h-7 w-7" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-[15px] md:text-base font-semibold tracking-[0.18em] text-[var(--color-hueso)]">
              LA CATRINA
            </span>
            <span className="font-display text-[13px] md:text-sm font-semibold tracking-[0.3em] text-[var(--color-azul-400)]">
              AZUL
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="relative text-sm tracking-wide text-white/70 transition-colors hover:text-[var(--color-oro-300)] after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-[var(--color-oro-300)] after:transition-all hover:after:w-full"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#contacto"
            className="group hidden items-center gap-2 rounded-full bg-[var(--color-azul-400)] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_10px_40px_-10px_rgba(26,107,255,0.6)] transition-all hover:bg-[var(--color-azul-500)] hover:shadow-[0_10px_50px_-8px_rgba(26,107,255,0.9)] md:inline-flex"
          >
            Reservar Mesa
            <MapPin className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </a>
          <button
            onClick={() => setOpen((v) => !v)}
            ref={menuButton}
            aria-expanded={open}
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white md:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden">
          <div className="mx-5 mb-4 rounded-2xl border border-white/5 bg-[var(--color-noche-2)]/95 p-6 backdrop-blur-xl">
            <ul className="flex flex-col gap-4">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block text-lg font-medium text-white/80 hover:text-[var(--color-oro-300)]"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
              <li className="pt-2">
                <a
                  href="#contacto"
                  onClick={() => setOpen(false)}
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--color-azul-400)] px-5 py-3 text-sm font-semibold text-white"
                >
                  Reservar Mesa <MapPin className="h-4 w-4" />
                </a>
              </li>
            </ul>
          </div>
        </div>
      )}
    </motion.header>
  )
}
