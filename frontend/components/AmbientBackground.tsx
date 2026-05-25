'use client'

import { motion } from 'framer-motion'
import NeuralGrid from './NeuralGrid'

const particles = [
  { left: '9%', top: '18%', size: 8, delay: 0 },
  { left: '22%', top: '62%', size: 10, delay: 1.2 },
  { left: '51%', top: '22%', size: 6, delay: 0.6 },
  { left: '74%', top: '36%', size: 12, delay: 1.8 },
  { left: '87%', top: '72%', size: 7, delay: 0.9 },
]

export default function AmbientBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(213,184,147,0.14),transparent_22%),radial-gradient(circle_at_80%_15%,rgba(97,120,145,0.15),transparent_18%),radial-gradient(circle_at_50%_100%,rgba(99,32,36,0.14),transparent_26%)]" />
      <motion.div
        className="absolute -left-32 top-20 h-[420px] w-[420px] rounded-full bg-[#d5b893]/18 blur-[120px]"
        animate={{ x: [0, 40, 0], y: [0, -20, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute right-[-120px] top-[16%] h-[360px] w-[360px] rounded-full bg-[#617891]/18 blur-[120px]"
        animate={{ x: [0, -50, 0], y: [0, 26, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-[-160px] left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-[#632024]/16 blur-[140px]"
        animate={{ scale: [0.96, 1.08, 0.96] }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(37,52,79,0.08)_0%,rgba(37,52,79,0.44)_44%,rgba(99,32,36,0.76)_100%)]" />
      <div className="absolute inset-x-0 top-0 h-[42vh] bg-[radial-gradient(circle_at_top,rgba(255,247,236,0.1),transparent_52%)]" />
      <div className="opacity-45">
        <NeuralGrid />
      </div>

      {particles.map((particle) => (
        <motion.span
          key={`${particle.left}-${particle.top}`}
          className="absolute rounded-full bg-[#f3e6d6]/55 shadow-[0_0_20px_rgba(213,184,147,0.42)]"
          style={{
            left: particle.left,
            top: particle.top,
            width: particle.size,
            height: particle.size,
          }}
          animate={{ y: [0, -18, 0], opacity: [0.24, 0.72, 0.24] }}
          transition={{
            duration: 7 + particle.delay,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: particle.delay,
          }}
        />
      ))}
    </div>
  )
}
