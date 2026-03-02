import { ReactNode } from 'react'
import { LazyMotion, domAnimation, m, useReducedMotion } from 'framer-motion'

type MotionSectionProps = {
  children: ReactNode
  className?: string
  id?: string
  delay?: number
}

export const MotionSection = ({
  children,
  className,
  id,
  delay = 0,
}: MotionSectionProps) => {
  const prefersReducedMotion = useReducedMotion()

  if (prefersReducedMotion) {
    return (
      <section id={id} className={className}>
        {children}
      </section>
    )
  }

  return (
    <LazyMotion features={domAnimation}>
      <m.section
        id={id}
        className={className}
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.7, delay, ease: [0.18, 0.74, 0.32, 0.98] }}
      >
        {children}
      </m.section>
    </LazyMotion>
  )
}

type MotionCardProps = {
  children: ReactNode
  className?: string
  delay?: number
}

export const MotionCard = ({ children, className, delay = 0 }: MotionCardProps) => {
  const prefersReducedMotion = useReducedMotion()

  if (prefersReducedMotion) {
    return <article className={className}>{children}</article>
  }

  return (
    <LazyMotion features={domAnimation}>
      <m.article
        className={className}
        initial={{ opacity: 0, y: 16, scale: 0.96 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.55, delay, ease: [0.19, 0.8, 0.25, 1] }}
        whileHover={{
          y: -4,
          scale: 1.02,
        }}
      >
        {children}
      </m.article>
    </LazyMotion>
  )
}

