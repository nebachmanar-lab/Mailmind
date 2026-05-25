'use client'

import { motion } from 'framer-motion'
import { BrainCircuit, FileText, Sparkles } from 'lucide-react'

interface NeonProcessingSceneProps {
  className?: string
}

export default function NeonProcessingScene({ className = '' }: NeonProcessingSceneProps) {
  return (
    <div className={`relative overflow-hidden rounded-[30px] border border-white/10 bg-[radial-gradient(circle_at_50%_14%,rgba(18,24,48,0.95),rgba(6,8,18,0.98))] ${className}`}>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_22%_72%,rgba(56,189,248,0.16),transparent_20%),radial-gradient(circle_at_72%_22%,rgba(244,114,182,0.16),transparent_20%),radial-gradient(circle_at_50%_80%,rgba(251,146,60,0.12),transparent_24%)]" />

      <motion.div
        className="absolute left-1/2 top-[18%] h-44 w-44 -translate-x-1/2 rounded-full border border-cyan-400/25 bg-[radial-gradient(circle,rgba(34,211,238,0.16),rgba(34,211,238,0.05)_44%,transparent_72%)]"
        animate={{ scale: [1, 1.08, 1], opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div className="flex h-full items-center justify-center">
          <BrainCircuit className="h-12 w-12 text-cyan-300" />
        </div>
      </motion.div>

      <div className="absolute left-[12%] top-[26%] rounded-[22px] border border-pink-400/30 bg-pink-500/10 px-4 py-3 text-pink-300 shadow-[0_0_28px_rgba(244,114,182,0.28)]">
        <FileText className="h-6 w-6" />
      </div>
      <div className="absolute right-[12%] top-[26%] rounded-[22px] border border-orange-300/30 bg-orange-400/10 px-4 py-3 text-orange-300 shadow-[0_0_28px_rgba(251,146,60,0.28)]">
        <Sparkles className="h-6 w-6" />
      </div>

      <motion.div
        className="absolute left-[24%] top-[34%] h-px w-[18%] bg-gradient-to-r from-pink-400/70 to-cyan-400/70"
        animate={{ opacity: [0.25, 1, 0.25] }}
        transition={{ duration: 2.4, repeat: Infinity }}
      />
      <motion.div
        className="absolute right-[24%] top-[34%] h-px w-[18%] bg-gradient-to-r from-cyan-400/70 to-orange-300/70"
        animate={{ opacity: [0.25, 1, 0.25] }}
        transition={{ duration: 2.4, repeat: Infinity, delay: 0.7 }}
      />

      <div className="absolute bottom-6 left-6 right-6 grid gap-3 sm:grid-cols-3">
        {[
          ['read', 'cyan'],
          ['score', 'orange'],
          ['draft', 'pink'],
        ].map(([label, tone], index) => (
          <motion.div
            key={label}
            className="rounded-[22px] border border-white/10 bg-[#11192b]/88 px-4 py-4 shadow-[0_20px_50px_rgba(0,0,0,0.3)]"
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 5 + index, repeat: Infinity, ease: 'easeInOut', delay: index * 0.3 }}
          >
            <p className="text-xs uppercase tracking-[0.24em] text-white/42">{label}</p>
            <p className={`mt-3 text-2xl font-medium ${tone === 'cyan' ? 'text-cyan-300' : tone === 'orange' ? 'text-orange-300' : 'text-pink-300'}`}>
              live
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
