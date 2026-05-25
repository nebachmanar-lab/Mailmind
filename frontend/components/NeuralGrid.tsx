'use client'

import { motion } from 'framer-motion'

export default function NeuralGrid() {
  return (
    <div className="absolute inset-0 noise-mask opacity-60">
      <div className="grid-lines absolute inset-0" />
      <motion.div
        className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-white/30 to-transparent"
        animate={{ opacity: [0.2, 0.6, 0.2], scaleY: [0.8, 1.05, 0.8] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      />
      <div className="absolute inset-y-0 left-[14%] w-[1px] bg-white/6" />
      <div className="absolute inset-y-0 right-[18%] w-[1px] bg-white/6" />
      <div className="absolute inset-x-0 top-[28%] h-px bg-white/5" />
      <div className="absolute inset-x-0 bottom-[24%] h-px bg-white/5" />
    </div>
  )
}
