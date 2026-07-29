import { NavLink } from 'react-router'
import Button from '../common/Button'
import Container from '../common/Container'

function FinalCta() {
  return (
    <section className="border-y border-cocoa/10 bg-white/50 py-20 sm:py-24">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold tracking-[0.2em] text-terracotta uppercase">Take the next step</p>
          <h2 className="mt-4 font-display text-4xl leading-tight text-espresso sm:text-5xl">
            There&apos;s a place for you in this work.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-cocoa/70">
            Lend your time, make a gift, or get in touch. Small acts of care can
            create lasting change across Peel.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button as={NavLink} to="/volunteer">Volunteer</Button>
            <Button as={NavLink} to="/donate" variant="outline">Donate</Button>
            <Button as={NavLink} to="/contact" variant="outline">Contact Us</Button>
          </div>
        </div>
      </Container>
    </section>
  )
}

export default FinalCta
