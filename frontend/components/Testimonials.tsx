'use client'

import { motion } from 'framer-motion'
import FloatingGlassCard from './FloatingGlassCard'

const testimonials = [
  {
    quote: 'MailMind feels less like a feature and more like a new layer of executive bandwidth.',
    name: 'Nadia Morel',
    role: 'Chief of Staff, Valence Capital',
  },
  {
    quote: 'It surfaces the one email that can damage a week and drafts the answer before the meeting ends.',
    name: 'Marcus Hall',
    role: 'COO, Northline Systems',
  },
  {
    quote: 'Most AI tools create noise. MailMind removes it with unnerving precision.',
    name: 'Iris Tan',
    role: 'VP Communications, Ethera',
  },
]

export default function Testimonials() {
  return (
    <section className="relative py-28 sm:py-32">
      <div className="section-shell">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow text-xs">Testimonials</p>
          <h2 className="mt-5 text-4xl font-medium leading-tight tracking-[-0.05em] text-white sm:text-5xl lg:text-6xl">
            Trusted by people whose inboxes decide things.
          </h2>
        </div>

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <FloatingGlassCard key={testimonial.name} delay={0.08 + index * 0.08} className="p-6 sm:p-7">
              <motion.div whileHover={{ y: -3 }} className="h-full">
                <p className="text-lg leading-8 text-white/82">"{testimonial.quote}"</p>
                <div className="mt-8 border-t border-white/10 pt-5">
                  <p className="text-sm font-medium uppercase tracking-[0.24em] text-white">{testimonial.name}</p>
                  <p className="mt-2 text-sm text-white/48">{testimonial.role}</p>
                </div>
              </motion.div>
            </FloatingGlassCard>
          ))}
        </div>
      </div>
    </section>
  )
}
