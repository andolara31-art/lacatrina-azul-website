import { useEffect, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, Phone, Clock, Star } from 'lucide-react'
import { AnimatedShinyText } from '../magicui/AnimatedShinyText'
import { BlurFade } from '../magicui/BlurFade'
import { CatrinaMark } from '../shared/CatrinaMark'
import { SmartImage } from '../shared/SmartImage'

const WHATSAPP = 'https://wa.me/50664723165?text=' +
  encodeURIComponent('Hola, quiero hacer una reserva en La Catrina Azul')

export function Hero() {
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 600], [0, 160])
  const opacity = useTransform(scrollY, [0, 500], [1, 0])
  const [hasImage, setHasImage] = useState(true)

  useEffect(() => {
    const img = new Image()
    img.onload = () => setHasImage(true)
    img.onerror = () => setHasImage(false)
    img.src = '/images/hero-bg.png'
  }, [])

  return (
    <section
      id="inicio"
      className="relative isolate min-h-screen overflow-hidden bg-[var(--color-noche)] grain"
    >
      {/* Parallax background */}
      <motion.div
        style={{ y }}
        className="pointer-events-none absolute inset-0 -z-10"
      >
        {hasImage ? (
          <SmartImage
            src="/images/hero-bg.png"
            alt=""
            className="h-full w-full object-cover opacity-60"
            fallback={<HeroArt />}
          />
        ) : (
          <HeroArt />
        )}
        <div className="absolute inset-0 hero-vignette" />
      </motion.div>

      {/* Glow orbs */}
      <div className="pointer-events-none absolute -left-40 top-1/3 h-[520px] w-[520px] rounded-full bg-[var(--color-azul-500)]/30 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 top-20 h-[480px] w-[480px] rounded-full bg-[var(--color-oro-300)]/20 blur-[120px]" />

      <motion.div
        style={{ opacity }}
        className="relative z-10 mx-auto flex min-h-screen max-w-6xl flex-col items-center justify-center px-5 pt-32 pb-20 text-center md:px-8"
      >
        <BlurFade delay={0.1}>
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--color-oro-300)]/30 bg-white/5 px-4 py-1.5 backdrop-blur-sm">
            <Star className="h-3.5 w-3.5 fill-[var(--color-oro-300)] text-[var(--color-oro-300)]" />
            <span className="text-xs tracking-wide text-white/80">
              5.0 en Tripadvisor · Restaurante en Palmares
            </span>
          </div>
        </BlurFade>

        <BlurFade delay={0.22}>
          <h1 className="font-display mt-8 text-[clamp(3rem,10vw,7rem)] font-semibold leading-[0.95] text-balance">
            <span className="block text-white">SABOR QUE</span>
            <span className="block">
              <AnimatedShinyText className="font-display">
                ENAMORA
              </AnimatedShinyText>
            </span>
          </h1>
        </BlurFade>

        <BlurFade delay={0.35}>
          <p className="mx-auto mt-6 max-w-xl text-base text-white/70 md:text-lg">
            Cocina mexicana con alma costarricense en el corazón de
            <span className="text-[var(--color-oro-300)]"> Palmares, Alajuela</span>.
            Tacos, ceviches y fusión — abierto hasta las 10 pm.
          </p>
        </BlurFade>

        <BlurFade delay={0.5}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#menu"
              className="group inline-flex items-center gap-2 rounded-full bg-[var(--color-azul-400)] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_14px_40px_-10px_rgba(26,107,255,0.8)] transition-all hover:translate-y-[-2px] hover:bg-[var(--color-azul-500)]"
            >
              Ver Menú
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--color-oro-300)]/50 bg-white/5 px-7 py-3.5 text-sm font-semibold text-[var(--color-oro-300)] backdrop-blur-sm transition-all hover:bg-[var(--color-oro-300)]/10"
            >
              <Phone className="h-4 w-4" />
              WhatsApp
            </a>
          </div>
        </BlurFade>

        <BlurFade delay={0.7}>
          <div className="mt-14 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-white/60">
            <span className="inline-flex items-center gap-2">
              <Clock className="h-4 w-4 text-[var(--color-oro-300)]" />
              Abierto hasta 22:00
            </span>
            <span className="hidden h-3 w-px bg-white/20 md:inline" />
            <span className="inline-flex items-center gap-2">
              <span className="inline-block h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              Delivery activo en Uber Eats
            </span>
          </div>
        </BlurFade>
      </motion.div>

      {/* Scroll hint */}
      <div className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 md:block">
        <div className="h-10 w-6 rounded-full border border-white/20 p-1">
          <motion.div
            animate={{ y: [0, 14, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="h-2 w-full rounded-full bg-[var(--color-oro-300)]"
          />
        </div>
      </div>
    </section>
  )
}

function HeroArt() {
  return (
    <div className="relative h-full w-full">
      <div className="absolute inset-0 bg-gradient-to-b from-[#050814] via-[#0a0a0a] to-[#0a0a0a]" />
      <div className="absolute inset-0 opacity-[0.08]" style={{
        backgroundImage:
          'radial-gradient(circle at 20% 20%, #1a6bff 0 2px, transparent 3px), radial-gradient(circle at 80% 40%, #d4a843 0 2px, transparent 3px), radial-gradient(circle at 60% 80%, #c2185b 0 2px, transparent 3px)',
        backgroundSize: '80px 80px, 120px 120px, 100px 100px',
      }} />
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <CatrinaMark className="h-[520px] w-[520px] opacity-[0.08]" />
      </div>
    </div>
  )
}
