
'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, Play } from 'lucide-react'
import FloatingGlassCard from './FloatingGlassCard'
import NeonMailCloud from './NeonMailCloud'

export default function Hero() {
  return (
    <section className="relative min-h-screen pt-24 sm:pt-28">
      <div className="section-shell pb-12">
        <motion.div
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="glass-panel shadow-bloom relative overflow-hidden rounded-[42px] px-5 py-6 sm:px-8 sm:py-8 lg:px-10 lg:py-10"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(247,239,228,0.14),transparent_24%),radial-gradient(circle_at_82%_22%,rgba(97,120,145,0.16),transparent_26%),radial-gradient(circle_at_72%_82%,rgba(99,32,36,0.18),transparent_30%)]" />

          <div className="relative grid gap-12 lg:grid-cols-[minmax(0,0.78fr)_minmax(500px,1fr)] lg:items-center">
            <div className="max-w-2xl">
              <div className="eyebrow text-xs">AI Email Intelligence System</div>
              <h1 className="text-gradient mt-6 text-[3.3rem] font-medium leading-[0.92] tracking-[-0.065em] sm:text-[4.7rem] lg:text-[6rem]">
                Your inbox.
                <br />
                Finally smarter
                <br />
                than you.
              </h1>
              <p className="mt-7 max-w-lg text-lg leading-8 text-[var(--muted)] sm:text-xl">
                Experience the next generation of email intelligence. Mailmind analyzes your communication patterns to prioritize what matters, draft perfect responses, and clear the clutter automatically.
              </p>

              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
                  <Link
                    href="/login"
                    className="cta-glow inline-flex items-center justify-center gap-2 rounded-full bg-[linear-gradient(135deg,#f7efe4,#d5b893)] px-7 py-4 text-sm font-medium text-[#25344f]"
                  >
                    Enter MailMind
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </motion.div>

                <motion.a
                  whileHover={{ scale: 1.02, y: -2 }}
                  href="#ai-engine"
                  className="inline-flex items-center justify-center gap-3 rounded-full border border-white/10 bg-white/5 px-7 py-4 text-sm text-white/80 backdrop-blur-xl"
                >
                  <Play className="h-4 w-4" />
                  Watch Demo
                </motion.a>
              </div>

              <div className="mt-12 grid gap-4 sm:grid-cols-3">
                {[
                  ['Latency', '3.4s'],
                  ['Priority', '0.92'],
                  ['Draft', 'Ready'],
                ].map(([label, value], index) => (
                  <FloatingGlassCard key={label} delay={0.12 + index * 0.08} className="rounded-[24px] p-4">
                    <p className="text-xs uppercase tracking-[0.28em] text-white/42">{label}</p>
                    <p className="mt-3 text-2xl font-medium tracking-[-0.04em] text-white">{value}</p>
                  </FloatingGlassCard>
                ))}
              </div>
            </div>

            <NeonMailCloud className="min-h-[560px] p-4" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
