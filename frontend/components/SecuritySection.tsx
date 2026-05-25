'use client'

import FloatingGlassCard from './FloatingGlassCard'
import NeonSecurityScene from './NeonSecurityScene'

const items = ['encrypted', 'contained', 'private']

export default function SecuritySection() {
  return (
    <section id="security" className="relative py-28 sm:py-32">
      <div className="section-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <FloatingGlassCard className="flex flex-col justify-center p-8 sm:p-10" delay={0.05}>
          <p className="eyebrow text-xs">Security</p>
          <h2 className="mt-5 max-w-lg text-4xl font-medium leading-tight tracking-[-0.05em] text-white sm:text-5xl lg:text-6xl">
            Private by default.
          </h2>
          <p className="mt-6 max-w-md text-base leading-8 text-white/62 sm:text-lg">
            Your privacy is our highest priority. All message analysis is performed using industry-standard encryption, ensuring that your sensitive business data remains strictly confidential and secure.
          </p>
        </FloatingGlassCard>

        <FloatingGlassCard className="overflow-hidden p-4 sm:p-6" delay={0.12}>
          <NeonSecurityScene className="min-h-[420px] p-4" />
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {items.map((item) => (
              <div key={item} className="rounded-[24px] border border-white/10 bg-white/5 p-5 shadow-[0_18px_40px_rgba(0,0,0,0.22)]">
                <p className="text-2xl font-medium text-white">{item}</p>
              </div>
            ))}
          </div>
        </FloatingGlassCard>
      </div>
    </section>
  )
}
