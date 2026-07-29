import { NavLink } from 'react-router'
import Button from '../common/Button'
import Container from '../common/Container'

function VolunteerCta() {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <div className="relative overflow-hidden rounded-[2.5rem] bg-espresso px-6 py-14 text-center text-cream shadow-[0_24px_60px_rgba(61,40,31,0.18)] sm:px-12 sm:py-20">
          <div className="absolute -top-24 -right-20 size-72 rounded-full border-[32px] border-caramel/30" />
          <div className="absolute -bottom-32 -left-16 size-72 rounded-full bg-terracotta/25 blur-2xl" />
          <div className="relative mx-auto max-w-2xl">
            <p className="text-xs font-bold tracking-[0.2em] text-caramel uppercase">Give your time</p>
            <h2 className="mt-5 font-display text-4xl leading-tight sm:text-5xl">
              Your time can change a neighbour&apos;s day.
            </h2>
            <p className="mt-5 text-lg leading-8 text-cream/75">
              Whether you have an afternoon or a few hours each month, there is a
              meaningful place for you in our community.
            </p>
            <Button as={NavLink} className="mt-8 bg-cream text-espresso hover:bg-white" size="lg" to="/volunteer">
              Become a Volunteer
            </Button>
          </div>
        </div>
      </Container>
    </section>
  )
}

export default VolunteerCta
