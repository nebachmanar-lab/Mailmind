'use client'

import { motion } from 'framer-motion'
import { Mail, UserRound } from 'lucide-react'

interface NeonMailCloudProps {
  className?: string
  compact?: boolean
}

const envelopes = [
  { size: 'h-24 w-24', color: 'text-cyan-400', glow: 'shadow-[0_0_24px_rgba(34,211,238,0.55)]', pos: 'left-[4%] top-[48%]', delay: 0 },
  { size: 'h-20 w-20', color: 'text-orange-400', glow: 'shadow-[0_0_24px_rgba(251,146,60,0.5)]', pos: 'left-[20%] top-[26%]', delay: 0.4 },
  { size: 'h-24 w-24', color: 'text-pink-400', glow: 'shadow-[0_0_26px_rgba(244,114,182,0.52)]', pos: 'left-[32%] top-[38%]', delay: 0.8 },
  { size: 'h-16 w-16', color: 'text-amber-300', glow: 'shadow-[0_0_20px_rgba(252,211,77,0.42)]', pos: 'left-[50%] top-[30%]', delay: 1.1 },
  { size: 'h-20 w-20', color: 'text-sky-400', glow: 'shadow-[0_0_24px_rgba(56,189,248,0.5)]', pos: 'right-[18%] top-[22%]', delay: 0.6 },
  { size: 'h-16 w-16', color: 'text-cyan-300', glow: 'shadow-[0_0_18px_rgba(103,232,249,0.42)]', pos: 'right-[8%] top-[48%]', delay: 1.4 },
]

const avatars = [
  { pos: 'right-[2%] top-[16%]', color: 'border-pink-500/50 bg-pink-500/18 text-pink-300', delay: 0.7 },
  { pos: 'right-[28%] top-[10%]', color: 'border-rose-500/50 bg-rose-500/18 text-rose-300', delay: 1.2 },
  { pos: 'left-[58%] top-[58%]', color: 'border-fuchsia-500/40 bg-fuchsia-500/14 text-fuchsia-300', delay: 1.6 },
]

export default function NeonMailCloud({ className = '', compact = false }: NeonMailCloudProps) {
  return (
    <div className={`relative overflow-hidden rounded-[30px] border border-white/10 bg-[radial-gradient(circle_at_50%_20%,rgba(22,27,54,0.9),rgba(5,7,17,0.98))] shadow-[0_30px_80px_rgba(0,0,0,0.36)] ${className}`}>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_72%,rgba(236,72,153,0.14),transparent_22%),radial-gradient(circle_at_78%_18%,rgba(34,211,238,0.14),transparent_20%),radial-gradient(circle_at_62%_84%,rgba(249,115,22,0.12),transparent_22%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.03),transparent_35%)]" />

        <div className={`absolute right-[10%] top-[18%] rounded-[24px] border border-white/10 bg-[#11192b]/88 p-4 shadow-[0_24px_60px_rgba(0,0,0,0.3)] transition-transform duration-300 hover:-translate-y-1 hover:scale-[1.02] ${compact ? 'scale-90' : ''}`}>
        <div className="space-y-3">
          {['Priority', 'Draft', 'Thread'].map((label, index) => (
            <div key={label} className="flex items-center justify-between gap-12 rounded-2xl border border-white/8 bg-white/5 px-3 py-2 text-xs text-white/70">
              <span>{label}</span>
              <span className={index === 0 ? 'text-orange-300' : index === 1 ? 'text-cyan-300' : 'text-pink-300'}>
                {index === 0 ? '0.92' : index === 1 ? 'Ready' : 'Live'}
              </span>
            </div>
          ))}
        </div>
      </div>

      {envelopes.map((item, index) => (
        <motion.div
          key={item.pos}
          className={`absolute ${item.pos} ${item.glow}`}
          animate={{ y: [0, -18, 0], x: [0, index % 2 === 0 ? 10 : -10, 0], rotate: [0, index % 2 === 0 ? 3 : -3, 0] }}
          transition={{ duration: 6 + index, repeat: Infinity, ease: 'easeInOut', delay: item.delay }}
        >
          <div className={`flex items-center justify-center rounded-[24px] border border-current/60 bg-black/20 backdrop-blur-sm transition-transform duration-300 hover:-translate-y-1 hover:scale-[1.04] ${item.size} ${item.color}`}>
            <Mail className={compact ? 'h-9 w-9' : 'h-11 w-11'} strokeWidth={1.8} />
          </div>
        </motion.div>
      ))}

      {avatars.map((item, index) => (
        <motion.div
          key={item.pos}
          className={`absolute ${item.pos}`}
          animate={{ y: [0, -10, 0], opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 5 + index, repeat: Infinity, ease: 'easeInOut', delay: item.delay }}
        >
          <div className={`flex h-16 w-16 items-center justify-center rounded-[20px] border backdrop-blur-sm transition-transform duration-300 hover:-translate-y-1 hover:scale-[1.04] ${item.color}`}>
            <UserRound className="h-7 w-7" strokeWidth={1.8} />
          </div>
        </motion.div>
      ))}

      {[0, 1, 2, 3].map((index) => (
        <motion.span
          key={index}
          className="absolute rounded-full bg-white/70"
          style={{
            left: `${18 + index * 18}%`,
            top: `${70 - index * 12}%`,
            width: index % 2 === 0 ? 7 : 10,
            height: index % 2 === 0 ? 7 : 10,
          }}
          animate={{ opacity: [0.18, 0.9, 0.18], scale: [1, 1.4, 1] }}
          transition={{ duration: 4.5 + index, repeat: Infinity, delay: index * 0.5 }}
        />
      ))}
    </div>
  )
}
