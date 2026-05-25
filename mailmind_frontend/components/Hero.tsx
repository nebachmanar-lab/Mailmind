'use client'

import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6">
      <div className="max-w-7xl w-full grid lg:grid-cols-2 gap-16 items-center pt-40">
        <div>
          <div className="text-sm tracking-[0.3em] text-white/40 mb-6">
            AI EMAIL INTELLIGENCE SYSTEM
          </div>

          <h1 className="text-7xl lg:text-9xl font-light leading-[0.95] tracking-[-0.06em]">
            Your inbox.
            <br />
            Finally smarter
            <br />
            than you.
          </h1>

          <p className="mt-10 text-lg text-white/50 max-w-xl leading-relaxed">
            MailMind organizes, prioritizes, summarizes and drafts replies before your brain finishes processing the notification.
          </p>
        </div>

        <motion.div
          animate={{ y: [-10, 10, -10] }}
          transition={{ repeat: Infinity, duration: 8 }}
          className="relative"
        >
          <div className="glass rounded-[40px] p-8 relative overflow-hidden shadow-2xl">
            <div className="space-y-4">
              {[1,2,3].map((i) => (
                <div key={i} className="glass rounded-3xl p-5 flex justify-between items-center">
                  <div>
                    <p className="text-lg">Investor follow-up</p>
                    <p className="text-white/40 text-sm mt-1">
                      AI summary generated instantly
                    </p>
                  </div>

                  <div className="text-right">
                    <div className="text-xs text-violet-300">Priority</div>
                    <div className="text-2xl">9.{i}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
