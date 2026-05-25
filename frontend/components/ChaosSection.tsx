'use client'

import { motion } from 'framer-motion'
import FloatingGlassCard from './FloatingGlassCard'

const rows = [
  ['red threads', 'up first'],
  ['cold noise', 'cut out'],
  ['drafts', 'already waiting'],
]

export default function ChaosSection() {
  return (
    <section id="features" className="relative py-28 sm:py-32">
      <div className="section-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <FloatingGlassCard className="flex flex-col justify-center p-8 sm:p-10" delay={0.05}>
          <p className="eyebrow text-xs">Inbox Chaos</p>
          <h2 className="mt-5 max-w-xl text-4xl font-medium leading-tight tracking-[-0.05em] text-white sm:text-5xl lg:text-6xl">
            Too many messages.
            <br />
            Zero mercy.
          </h2>
          <p className="mt-6 max-w-md text-base leading-8 text-white/62 sm:text-lg">
            Stop drowning in an endless sea of notifications. Our AI engine aggressively filters out the noise, surfacing only the critical threads that require your immediate attention.
          </p>
        </FloatingGlassCard>

        <FloatingGlassCard className="p-6 sm:p-8" delay={0.12}>
          <div className="grid gap-4 sm:grid-cols-3">
            {rows.map(([title, state], index) => (
              <motion.div
                key={title}
                initial={false}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
                className="rounded-[24px] border border-white/10 bg-[linear-gradient(180deg,rgba(37,52,79,0.92),rgba(99,32,36,0.7))] p-5"
              >
                <p className="text-sm uppercase tracking-[0.24em] text-white/48">{title}</p>
                <p className="mt-4 text-2xl font-medium text-white">{state}</p>
              </motion.div>
            ))}
          </div>
        </FloatingGlassCard>
      </div>
    </section>
  )
}
