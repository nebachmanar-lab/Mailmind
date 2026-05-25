'use client'

import FloatingGlassCard from './FloatingGlassCard'

export default function DraftReplies() {
  return (
    <section className="relative py-28 sm:py-32">
      <div className="section-shell grid gap-10 lg:grid-cols-[0.94fr_1.06fr]">
        <FloatingGlassCard className="flex flex-col justify-center p-8 sm:p-10" delay={0.05}>
          <p className="eyebrow text-xs">Draft Replies</p>
          <h2 className="mt-5 max-w-lg text-4xl font-medium leading-tight tracking-[-0.05em] text-white sm:text-5xl lg:text-6xl">
            Reply before the panic.
          </h2>
          <p className="mt-6 max-w-md text-base leading-8 text-white/62 sm:text-lg">
            Say goodbye to the blank page. Mailmind learns your unique professional voice to generate context-aware draft replies, letting you approve, tweak, or send in seconds.
          </p>
        </FloatingGlassCard>

        <FloatingGlassCard className="p-6 sm:p-8" delay={0.12}>
          <div className="rounded-[28px] border border-white/10 bg-[#25344f]/80 p-5">
            <p className="text-xs uppercase tracking-[0.28em] text-white/46">Formal draft</p>
            <p className="mt-5 text-lg leading-9 text-white/82">
              Hi Maya,
              <br />
              corrected total is going out today.
              <br />
              revised copy included.
              <br />
              summary attached.
            </p>
          </div>
        </FloatingGlassCard>
      </div>
    </section>
  )
}
