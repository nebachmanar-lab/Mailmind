'use client'

import Link from 'next/link'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { useState } from 'react'

const items = ['Features', 'AI Engine', 'Integrations', 'Security', 'Pricing']

export default function Navbar() {
  const { scrollY } = useScroll()
  const [isHovered, setIsHovered] = useState(false)
  
  // Smooth scroll-based backdrop blur and shadow
  const backdropBlur = useTransform(scrollY, [0, 100], [24, 32])
  const shadowOpacity = useTransform(scrollY, [0, 100], [0.42, 0.6])

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="fixed left-0 right-0 top-0 z-[100] flex justify-center px-4 pt-4"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <motion.div
        className="glass-panel w-[min(1220px,100%)] rounded-full px-4 py-3 sm:px-6"
        animate={{
          boxShadow: isHovered
            ? '0 0 0 1px rgba(255, 247, 236, 0.12), 0 40px 120px rgba(0, 0, 0, 0.65), 0 0 80px rgba(213, 184, 147, 0.18)'
            : '0 0 0 1px rgba(255, 247, 236, 0.05), 0 30px 80px rgba(0, 0, 0, 0.42), 0 0 60px rgba(111, 77, 56, 0.16)',
          borderColor: isHovered ? 'rgba(213, 184, 147, 0.24)' : 'rgba(213, 184, 147, 0.14)',
        }}
        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="flex items-center gap-4">
          <Link href="/" className="group flex min-w-[160px] items-center gap-3">
            <motion.div
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/12 bg-white/8 text-sm font-semibold tracking-[0.22em] text-white"
              whileHover={{ 
                scale: 1.08,
                backgroundColor: 'rgba(255, 255, 255, 0.12)',
                borderColor: 'rgba(255, 255, 255, 0.2)',
                boxShadow: '0 0 20px rgba(213, 184, 147, 0.3)'
              }}
              transition={{ duration: 0.15, ease: [0.22, 1, 0.36, 1] }}
            >
              MM
            </motion.div>
            <div>
              <motion.div 
                className="text-sm font-medium tracking-[0.28em] text-white/90"
                whileHover={{ color: 'rgba(255, 255, 255, 1)' }}
                transition={{ duration: 0.15 }}
              >
                MAILMIND
              </motion.div>
              <div className="text-[10px] uppercase tracking-[0.3em] text-white/45">Neural mail OS</div>
            </div>
          </Link>

          <div className="hidden flex-1 items-center justify-center gap-2 lg:flex">
            {items.map((item, index) => (
              <motion.a
                key={item}
                href={`#${item.toLowerCase().replace(/\s+/g, '-')}`}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ 
                  duration: 0.5, 
                  delay: 0.1 + index * 0.05,
                  ease: [0.22, 1, 0.36, 1] 
                }}
                whileHover={{ 
                  y: -3,
                  backgroundColor: 'rgba(255, 255, 255, 0.1)',
                  color: 'rgba(255, 255, 255, 1)',
                  boxShadow: '0 4px 12px rgba(213, 184, 147, 0.15)'
                }}
                whileTap={{ scale: 0.96 }}
                className="rounded-full px-4 py-2 text-sm text-white/64 transition-all duration-300"
              >
                {item}
              </motion.a>
            ))}
          </div>

          <div className="ml-auto flex items-center gap-2">
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
              <Link
                href="/login"
                className="hidden rounded-full border border-white/10 bg-white/4 px-4 py-2 text-sm text-white/75 transition-all duration-300 hover:border-white/20 hover:bg-white/10 hover:text-white hover:shadow-[0_4px_16px_rgba(255,255,255,0.1)] sm:inline-flex"
              >
                Log in
              </Link>
            </motion.div>
            <motion.div 
              whileHover={{ 
                scale: 1.05,
                boxShadow: '0 16px 48px rgba(111, 77, 56, 0.4), inset 0 1px 0 rgba(255, 247, 236, 0.5)'
              }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <Link
                href="/login"
                className="cta-glow group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-[linear-gradient(135deg,#f7efe4,#d5b893)] px-5 py-2.5 text-sm font-medium text-[#25344f] transition-all duration-300"
              >
                <span className="relative z-10">Enter MailMind</span>
                <motion.div
                  animate={{ x: [0, 3, 0] }}
                  transition={{ 
                    duration: 1.5, 
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  <ArrowRight className="relative z-10 h-4 w-4" />
                </motion.div>
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-[#f7efe4] via-[#d5b893] to-[#f7efe4]"
                  initial={{ x: '-100%' }}
                  whileHover={{ x: '100%' }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                />
              </Link>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </motion.nav>
  )
}
