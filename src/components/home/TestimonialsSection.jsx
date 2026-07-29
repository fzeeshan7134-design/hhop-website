import Card from '../common/Card'
import Container from '../common/Container'
import SectionTitle from '../common/SectionTitle'
import { testimonials } from '../../data/home'

function TestimonialsSection() {
  return (
    <section className="pb-20 sm:pb-28">
      <Container>
        <SectionTitle
          align="center"
          eyebrow="Community voices"
          title="The difference we make, together."
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <Card className="flex flex-col" key={testimonial.name}>
              <span aria-hidden="true" className="font-display text-5xl leading-none text-caramel">“</span>
              <blockquote className="mt-4 flex-1 text-lg leading-8 text-cocoa/80">
                {testimonial.quote}
              </blockquote>
              <footer className="mt-7 border-t border-cocoa/10 pt-5">
                <p className="font-semibold text-espresso">{testimonial.name}</p>
                <p className="mt-1 text-sm text-cocoa/60">{testimonial.detail}</p>
              </footer>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  )
}

export default TestimonialsSection
