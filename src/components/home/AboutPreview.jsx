import { NavLink } from 'react-router'
import Button from '../common/Button'
import Container from '../common/Container'
import ImagePlaceholder from '../common/ImagePlaceholder'
import SectionTitle from '../common/SectionTitle'

function AboutPreview() {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1fr] lg:gap-20">
          <ImagePlaceholder
            className="aspect-[5/4] rounded-3xl"
            label="Neighbours supporting neighbours"
            scheme="sage"
          />
          <div>
            <SectionTitle
              description="We bring people, practical support, and possibility together. From immediate essentials to lasting community initiatives, our work helps neighbours feel connected and equipped to thrive."
              eyebrow="Our purpose"
              title="Care that begins with community."
            />
            <Button as={NavLink} className="mt-8" to="/about" variant="outline">
              Discover Our Story
            </Button>
          </div>
        </div>
      </Container>
    </section>
  )
}

export default AboutPreview
