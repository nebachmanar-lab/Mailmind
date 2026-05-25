'use client'

import FloatingGlassCard from './FloatingGlassCard'
import NeonMailCloud from './NeonMailCloud'

export default function GmailIntegration() {
  return (
    <section id="integrations" className="relative py-28 sm:py-32">
      <div className="section-shell grid gap-10 lg:grid-cols-[1.08fr_0.92fr]">
        <FloatingGlassCard className="overflow-hidden p-4 sm:p-6" delay={0.08}>
          <NeonMailCloud compact className="min-h-[430px]" />
        </FloatingGlassCard>

        <FloatingGlassCard className="flex flex-col justify-center p-8 sm:p-10" delay={0.14}>
          <p className="eyebrow text-xs">Integration</p>
          <h2 className="mt-5 max-w-lg text-4xl font-medium leading-tight tracking-[-0.05em] text-white sm:text-5xl lg:text-6xl">
            Plug into Gmail.
          </h2>
          <p className="mt-6 max-w-md text-base leading-8 text-white/62 sm:text-lg">
            Connect once. Let MailMind triage. Seamlessly link your Gmail account with one click. Mailmind instantly processes your incoming streams, running local-first intelligence to prioritize and draft responses without disrupting your existing workflow.
          </p>
        </FloatingGlassCard>
      </div>
    </section>
  )
}
