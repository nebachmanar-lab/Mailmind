'use client'

import { ReactNode } from 'react'
import { HTMLMotionProps, motion } from 'framer-motion'

interface FloatingGlassCardProps extends HTMLMotionProps<'div'> {
  children: ReactNode
  delay?: number
}

export default function FloatingGlassCard({
  children,
  className = '',
  delay = 0,
  ...props
}: FloatingGlassCardProps) {
  return (
    <motion.div
      initial={false}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -8, scale: 1.012 }}
      className={`glass-panel interactive-shadow rounded-[28px] ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  )
}
