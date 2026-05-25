import AmbientBackground from '@/components/AmbientBackground'
import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import ChaosSection from '@/components/ChaosSection'
import AIEngine from '@/components/AIEngine'
import PrioritySection from '@/components/PrioritySection'
import DraftReplies from '@/components/DraftReplies'
import GmailIntegration from '@/components/GmailIntegration'
import SecuritySection from '@/components/SecuritySection'
import FinalCTA from '@/components/FinalCTA'

export default function HomePage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[var(--obsidian)] text-[var(--ink)]">
      <AmbientBackground />
      <Navbar />
      <div className="relative z-10">
        <Hero />
        <ChaosSection />
        <AIEngine />
        <PrioritySection />
        <DraftReplies />
        <GmailIntegration />
        <SecuritySection />
        <FinalCTA />
      </div>
    </main>
  )
}
