'use client'

import { motion } from 'framer-motion'
import { Mail, TriangleAlert } from 'lucide-react'

interface NeonPrioritySceneProps {
  className?: string
}

const stack = [
  { label: 'urgent', score: '0.96', color: 'text-rose-400', pos: 'left-[8%] top-[16%]' },
  { label: 'today', score: '0.84', color: 'text-orange-300', pos: 'left-[26%] top-[34%]' },
  { label: 'reply', score: '0.73', color: 'text-cyan-300', pos: 'left-[50%] top-[24%]' },
  { label: 'later', score: '0.22', color: 'text-sky-400', pos: 'left-[68%] top-[48%]' },
]

export default function NeonPriorityScene({ className = '' }: NeonPrioritySceneProps) {
  return (
    <div className={`relative overflow-hidden rounded-[30px] border border-white/10 bg-[radial-gradient(circle_at_50%_12%,rgba(18,24,48,0.95),rgba(7,8,18,0.98))] ${className}`}>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_80%,rgba(244,63,94,0.18),transparent_22%),radial-gradient(circle_at_78%_22%,rgba(34,211,238,0.14),transparent_20%),radial-gradient(circle_at_54%_54%,rgba(251,146,60,0.14),transparent_24%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.03),transparent_35%)]" />

      <div className="absolute right-6 top-6 rounded-[24px] border border-white/10 bg-white/6 px-4 py-3 text-xs uppercase tracking-[0.28em] text-white/68">
        Focus map
      </div>

      {stack.map((item, index) => (
        <motion.div
          key={item.label}
          className={`absolute ${item.pos}`}
          animate={{ y: [0, -12, 0], rotate: [0, index % 2 === 0 ? 2 : -2, 0] }}
          transition={{ duration: 5 + index, repeat: Infinity, ease: 'easeInOut', delay: index * 0.4 }}
        >
          <div className={`rounded-[22px] border border-current/35 bg-black/20 px-4 py-4 backdrop-blur-sm shadow-[0_0_28px_rgba(0,0,0,0.28)] ${item.color}`}>
            <div className="flex items-center gap-3">
              {index === 0 ? <TriangleAlert className="h-5 w-5" /> : <Mail className="h-5 w-5" />}
              <span className="text-sm uppercase tracking-[0.24em]">{item.label}</span>
            </div>
            <p className="mt-4 text-3xl font-medium text-white">{item.score}</p>
          </div>
        </motion.div>
      ))}

      <motion.div
        className="absolute bottom-6 left-6 right-6 rounded-[24px] border border-white/10 bg-[#11192b]/88 p-4 shadow-[0_24px_60px_rgba(0,0,0,0.34)]"
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div className="grid gap-3 sm:grid-cols-3">
          {[
            ['hot', 'move first'],
            ['warm', 'today'],
            ['cold', 'mute'],
          ].map(([label, value], index) => (
            <div key={label} className="rounded-2xl border border-white/8 bg-white/5 px-3 py-3 text-sm">
              <p className="uppercase tracking-[0.22em] text-white/42">{label}</p>
              <p className={`mt-2 ${index === 0 ? 'text-rose-300' : index === 1 ? 'text-orange-300' : 'text-cyan-300'}`}>{value}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
