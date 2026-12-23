import { ContactSection } from '../components/ContactSection'
import { CredentialsSection } from '../components/CredentialsSection'
import { ExperienceSection } from '../components/ExperienceSection'
import { FeaturedProjects } from '../components/FeaturedProjects'
import { HeroBento } from '../components/HeroBento'
import { SkillsSection } from '../components/SkillsSection'

type HomePageProps = {
  onOpenCommandPalette: () => void
}

export function HomePage({ onOpenCommandPalette }: HomePageProps) {
  return (
    <main id="main-content" tabIndex={-1} className="outline-none">
      <HeroBento onOpenCommandPalette={onOpenCommandPalette} />
      <FeaturedProjects />
      <ExperienceSection />
      <SkillsSection />
      <CredentialsSection />
      <ContactSection />
    </main>
  )
}
