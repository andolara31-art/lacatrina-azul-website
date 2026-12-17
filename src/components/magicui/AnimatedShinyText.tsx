import type { ComponentPropsWithoutRef, CSSProperties, FC } from 'react'
import { cn } from '../../lib/utils'

export interface AnimatedShinyTextProps extends ComponentPropsWithoutRef<'span'> {
  shimmerWidth?: number
}

export const AnimatedShinyText: FC<AnimatedShinyTextProps> = ({
  children,
  className,
  shimmerWidth = 140,
  ...props
}) => {
  return (
    <span
      style={{ ['--shiny-width' as string]: `${shimmerWidth}px` } as CSSProperties}
      className={cn(
        'inline-block bg-[#d4a843] bg-clip-text text-transparent motion-reduce:animate-none',
        'animate-[shiny-text_6s_cubic-bezier(.6,.6,0,1)_infinite]',
        '[background-size:var(--shiny-width)_100%] [background-repeat:no-repeat] [background-position:0_0]',
        '[background-image:linear-gradient(110deg,transparent_40%,#d4a843_50%,#f5f0e8_55%,#d4a843_60%,transparent_70%)]',
        className,
      )}
      {...props}
    >
      {children}
    </span>
  )
}
