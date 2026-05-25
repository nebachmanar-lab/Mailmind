'use client'

import { motion } from 'framer-motion'
import { BrainCircuit } from 'lucide-react'
import FloatingGlassCard from './FloatingGlassCard'
import NeonProcessingScene from './NeonProcessingScene'

const steps = ['read', 'score', 'draft']

export default function AIEngine() {
  return (
    <section id="ai-engine" className="relative py-28 sm:py-32">
      <div className="section-shell grid gap-10 lg:grid-cols-[0.92fr_1.08fr]">
        <FloatingGlassCard className="flex flex-col justify-center p-8 sm:p-10" delay={0.05}>
          <p className="eyebrow text-xs">AI Engine</p>
          <h2 className="mt-5 max-w-xl text-4xl font-medium leading-tight tracking-[-0.05em] text-white sm:text-5xl lg:text-6xl">
            Thinks in one pass.
          </h2>
          <p className="mt-6 max-w-md text-base leading-8 text-white/62 sm:text-lg">
            Our core engine processes every incoming message in real-time. By understanding context rather than just keywords, it identifies priority, sentiment, and required actions in a single pass.
          </p>
        </FloatingGlassCard>

        <FloatingGlassCard className="overflow-hidden p-4 sm:p-6" delay={0.12}>
          <NeonProcessingScene className="min-h-[430px] p-4" />
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {steps.map((item, index) => (
              <motion.div
                key={item}
                initial={false}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="rounded-[24px] border border-white/10 bg-white/5 p-5 shadow-[0_18px_40px_rgba(0,0,0,0.2)]"
              >
                <BrainCircuit className="h-5 w-5 text-[#d5b893]" />
                <p className="mt-6 text-2xl font-medium text-white">{item}</p>
              </motion.div>
            ))}
          </div>
        </FloatingGlassCard>
      </div>
    </section>
  )
}
