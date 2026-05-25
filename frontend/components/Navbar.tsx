'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

const items = ['Features', 'AI Engine', 'Integrations', 'Security', 'Pricing']

export default function Navbar() {
  return (
    <motion.nav
      initial={false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="fixed left-1/2 top-4 z-50 w-[min(1220px,calc(100vw-24px))] -translate-x-1/2"
    >
      <div className="glass-panel rounded-full px-4 py-3 sm:px-6">
        <div className="flex items-center gap-4">
          <Link href="/" className="flex min-w-[160px] items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/12 bg-white/8 text-sm font-semibold tracking-[0.22em] text-white">
              MM
            </div>
            <div>
              <div className="text-sm font-medium tracking-[0.28em] text-white/90">MAILMIND</div>
              <div className="text-[10px] uppercase tracking-[0.3em] text-white/45">Neural mail OS</div>
            </div>
          </Link>

          <div className="hidden flex-1 items-center justify-center gap-2 lg:flex">
            {items.map((item) => (
              <motion.a
                key={item}
                href={`#${item.toLowerCase().replace(/\s+/g, '-')}`}
                whileHover={{ y: -2 }}
                className="rounded-full px-4 py-2 text-sm text-white/64 transition hover:bg-white/6 hover:text-white"
              >
                {item}
              </motion.a>
            ))}
          </div>

          <div className="ml-auto flex items-center gap-2">
            <Link
              href="/login"
              className="hidden rounded-full border border-white/10 bg-white/4 px-4 py-2 text-sm text-white/75 transition hover:bg-white/8 hover:text-white sm:inline-flex"
            >
              Log in
            </Link>
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
              <Link
                href="/login"
                className="cta-glow inline-flex items-center gap-2 rounded-full bg-[linear-gradient(135deg,#f7efe4,#d5b893)] px-5 py-2.5 text-sm font-medium text-[#25344f]"
              >
                Enter MailMind
                <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.nav>
  )
}
