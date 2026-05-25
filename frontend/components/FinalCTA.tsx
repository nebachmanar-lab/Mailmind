'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import FloatingGlassCard from './FloatingGlassCard'
import NeonMailCloud from './NeonMailCloud'

export default function FinalCTA() {
  return (
    <section id="pricing" className="relative py-28 pb-36 sm:py-32 sm:pb-40">
      <div className="section-shell">
        <FloatingGlassCard className="relative overflow-hidden px-6 py-12 sm:px-10 lg:px-14 lg:py-16" delay={0.08}>
          <div className="relative grid gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
            <div className="max-w-3xl">
              <p className="eyebrow text-xs">Final Call</p>
              <h2 className="mt-5 text-4xl font-medium leading-[0.94] tracking-[-0.06em] text-white sm:text-6xl lg:text-[5.2rem]">
                Stop sorting.
                <br />
                Start deciding.
              </h2>
              <p className="mt-10 max-w-lg text-lg leading-8 text-white/62 sm:text-xl">
                Join thousands of professionals who have reclaimed their time and focus. Start your journey towards a zero-effort inbox today.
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
              </div>
            </div>

            <NeonMailCloud compact className="min-h-[420px]" />
          </div>
        </FloatingGlassCard>
      </div>
    </section>
  )
}
