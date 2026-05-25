'use client'

export default function Navbar() {
  return (
    <nav className="fixed top-6 left-1/2 z-50 w-[92%] max-w-7xl -translate-x-1/2">
      <div className="glass rounded-full px-8 py-5 flex items-center justify-between">
        <div className="text-2xl tracking-tight font-semibold">
          MailMind
        </div>

        <div className="hidden md:flex items-center gap-10 text-sm text-white/60">
          <a href="#">Features</a>
          <a href="#">AI Engine</a>
          <a href="#">Security</a>
        </div>

        <button className="rounded-full bg-white text-black px-6 py-3 text-sm font-medium">
          Enter MailMind
        </button>
      </div>
    </nav>
  )
}
