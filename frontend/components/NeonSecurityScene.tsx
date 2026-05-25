'use client'

import { motion } from 'framer-motion'
import { Lock, Shield } from 'lucide-react'

interface NeonSecuritySceneProps {
  className?: string
}

export default function NeonSecurityScene({ className = '' }: NeonSecuritySceneProps) {
  return (
    <div className={`relative overflow-hidden rounded-[30px] border border-white/10 bg-[radial-gradient(circle_at_50%_18%,rgba(18,24,48,0.95),rgba(5,7,17,0.98))] ${className}`}>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_24%_76%,rgba(34,211,238,0.12),transparent_24%),radial-gradient(circle_at_74%_26%,rgba(213,184,147,0.16),transparent_22%),radial-gradient(circle_at_52%_82%,rgba(244,114,182,0.1),transparent_24%)]" />

      <motion.div
        className="absolute left-1/2 top-[16%] h-52 w-52 -translate-x-1/2 rounded-full border border-white/12 bg-[radial-gradient(circle,rgba(213,184,147,0.14),rgba(34,211,238,0.06)_44%,transparent_72%)]"
        animate={{ rotate: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
      />

      <div className="absolute left-1/2 top-[28%] -translate-x-1/2 rounded-[28px] border border-cyan-300/25 bg-cyan-400/10 p-5 text-cyan-300 shadow-[0_0_36px_rgba(34,211,238,0.18)]">
        <Shield className="h-12 w-12" />
      </div>
      <div className="absolute left-[16%] top-[56%] rounded-[20px] border border-orange-300/25 bg-orange-400/10 p-4 text-orange-300">
        <Lock className="h-7 w-7" />
      </div>
      <div className="absolute right-[16%] top-[56%] rounded-[20px] border border-pink-400/25 bg-pink-500/10 p-4 text-pink-300">
        <Lock className="h-7 w-7" />
      </div>

      <div className="absolute bottom-6 left-6 right-6 grid gap-3 sm:grid-cols-3">
        {['encrypted', 'contained', 'private'].map((label, index) => (
          <motion.div
            key={label}
            className="rounded-[22px] border border-white/10 bg-[#11192b]/88 px-4 py-4 text-center shadow-[0_20px_50px_rgba(0,0,0,0.28)]"
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 5 + index, repeat: Infinity, ease: 'easeInOut', delay: index * 0.4 }}
          >
            <p className="text-lg font-medium text-white">{label}</p>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
