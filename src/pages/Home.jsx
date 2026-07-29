import AboutPreview from '../components/home/AboutPreview'
import FinalCta from '../components/home/FinalCta'
import HeroSection from '../components/home/HeroSection'
import ImpactStats from '../components/home/ImpactStats'
import ProgramsSection from '../components/home/ProgramsSection'
import TestimonialsSection from '../components/home/TestimonialsSection'
import VolunteerCta from '../components/home/VolunteerCta'

function Home() {
  return (
    <>
      <HeroSection />
      <ImpactStats />
      <AboutPreview />
      <ProgramsSection />
      <VolunteerCta />
      <TestimonialsSection />
      <FinalCta />
    </>
  )
}

export default Home
