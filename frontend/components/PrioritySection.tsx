'use client'

import { motion } from 'framer-motion'
import FloatingGlassCard from './FloatingGlassCard'
import NeonPriorityScene from './NeonPriorityScene'

const items = [
  ['urgent', '0.96'],
  ['today', '0.84'],
  ['later', '0.22'],
]

export default function PrioritySection() {
  return (
    <section className="relative py-28 sm:py-32">
      <div className="section-shell grid gap-10 lg:grid-cols-[1.04fr_0.96fr]">
        <FloatingGlassCard className="overflow-hidden p-4 sm:p-6" delay={0.08}>
          <NeonPriorityScene className="min-h-[430px] p-4" />
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {items.map(([label, score], index) => (
              <motion.div
                key={label}
                initial={false}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="rounded-[24px] border border-white/10 bg-[linear-gradient(180deg,rgba(213,184,147,0.16),rgba(255,255,255,0.05))] p-5 shadow-[0_18px_40px_rgba(0,0,0,0.22)]"
              >
                <p className="text-xs uppercase tracking-[0.28em] text-white/46">{label}</p>
                <p className="mt-5 text-4xl font-medium text-white">{score}</p>
              </motion.div>
            ))}
          </div>
        </FloatingGlassCard>

        <FloatingGlassCard className="flex flex-col justify-center p-8 sm:p-10" delay={0.12}>
          <p className="eyebrow text-xs">Priority</p>
          <h2 className="mt-5 max-w-lg text-4xl font-medium leading-tight tracking-[-0.05em] text-white sm:text-5xl lg:text-6xl">
            Guard your attention.
          </h2>
          <p className="mt-6 max-w-md text-base leading-8 text-white/62 sm:text-lg">
            Regain control of your workday. Mailmind's priority system assigns dynamic scores to every thread, ensuring that urgent requests always rise to the top while background noise politely fades away.
          </p>
        </FloatingGlassCard>
      </div>
    </section>
  )
}
