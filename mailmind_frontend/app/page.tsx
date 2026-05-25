import AmbientBackground from '@/components/AmbientBackground'
import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import ChaosSection from '@/components/ChaosSection'
import AIEngine from '@/components/AIEngine'
import PrioritySection from '@/components/PrioritySection'
import DraftReplies from '@/components/DraftReplies'
import GmailIntegration from '@/components/GmailIntegration'
import SecuritySection from '@/components/SecuritySection'
import Testimonials from '@/components/Testimonials'
import FinalCTA from '@/components/FinalCTA'

export default function HomePage() {
  return (
    <main className="relative overflow-hidden bg-[#050507] text-white">
      <AmbientBackground />
      <Navbar />
      <Hero />
      <ChaosSection />
      <AIEngine />
      <PrioritySection />
      <DraftReplies />
      <GmailIntegration />
      <SecuritySection />
      <Testimonials />
      <FinalCTA />
    </main>
  )
}
