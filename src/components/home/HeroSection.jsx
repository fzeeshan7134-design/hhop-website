import { NavLink } from 'react-router'
import Button from '../common/Button'
import Container from '../common/Container'
import ImagePlaceholder from '../common/ImagePlaceholder'

function HeroSection() {
  return (
    <section className="overflow-hidden pb-16 pt-12 sm:pb-24 sm:pt-16">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_0.92fr] lg:gap-16">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.2em] text-terracotta uppercase">
              Here for Peel
            </p>
            <h1 className="mt-5 font-display text-5xl leading-[0.98] tracking-tight text-espresso sm:text-6xl lg:text-7xl">
              Creating Stronger Communities Together
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-cocoa/70 sm:text-xl">
              Helping Hands of Peel connects volunteers, resources, and community
              programs to support individuals and families across Peel.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button as={NavLink} size="lg" to="/volunteer">
                Get Involved
              </Button>
              <Button as={NavLink} size="lg" to="/about" variant="outline">
                Learn More
              </Button>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
            <div className="absolute -inset-5 -z-10 rounded-[2.5rem] bg-sand/60 blur-2xl" />
            <ImagePlaceholder
              className="aspect-[4/5] min-h-80 rounded-[2.5rem] shadow-[0_28px_64px_rgba(61,40,31,0.16)] sm:aspect-[5/4] lg:aspect-[4/5]"
              label="Community connection"
              scheme="cream"
            />
            <div className="absolute right-5 bottom-5 max-w-52 rounded-2xl bg-cream/95 p-4 shadow-lg backdrop-blur-sm sm:right-7 sm:bottom-7">
              <p className="font-display text-2xl text-espresso">Local care.</p>
              <p className="mt-1 text-sm leading-5 text-cocoa/70">Lasting impact, together.</p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}

export default HeroSection
