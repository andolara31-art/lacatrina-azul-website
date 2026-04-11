import { useRef, type ReactNode } from 'react'
import {
  AnimatePresence,
  motion,
  useInView,
  type MotionProps,
  type Variants,
} from 'framer-motion'

interface BlurFadeProps extends MotionProps {
  children: ReactNode
  className?: string
  duration?: number
  delay?: number
  offset?: number
  direction?: 'up' | 'down' | 'left' | 'right'
  inView?: boolean
  inViewMargin?: string
  blur?: string
}

export function BlurFade({
  children,
  className,
  duration = 0.5,
  delay = 0,
  offset = 12,
  direction = 'up',
  inView = true,
  inViewMargin = '-80px',
  blur = '8px',
  ...props
}: BlurFadeProps) {
  const ref = useRef(null)
  const inViewResult = useInView(ref, {
    once: true,
    margin: inViewMargin as never,
  })
  const isInView = !inView || inViewResult

  const axis = direction === 'left' || direction === 'right' ? 'x' : 'y'
  const signed = direction === 'right' || direction === 'down' ? -offset : offset

  const variants: Variants = {
    hidden: { [axis]: signed, opacity: 0, filter: `blur(${blur})` },
    visible: { [axis]: 0, opacity: 1, filter: 'blur(0px)' },
  }

  return (
    <AnimatePresence>
      <motion.div
        ref={ref}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        exit="hidden"
        variants={variants}
        transition={{ delay: 0.04 + delay, duration, ease: 'easeOut' }}
        className={className}
        {...props}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  )
}
