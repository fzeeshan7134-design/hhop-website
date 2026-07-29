import { NavLink } from 'react-router'
import Button from '../common/Button'
import Card from '../common/Card'
import Container from '../common/Container'
import ImagePlaceholder from '../common/ImagePlaceholder'
import SectionTitle from '../common/SectionTitle'
import { programs } from '../../data/home'

function ProgramsSection() {
  return (
    <section className="bg-sand/35 py-20 sm:py-28">
      <Container>
        <SectionTitle
          align="center"
          description="Practical, people-first support that meets our community where it is."
          eyebrow="What we do"
          title="Programs that make room for everyone."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {programs.map((program) => (
            <Card className="group flex flex-col overflow-hidden p-0" key={program.title}>
              <ImagePlaceholder
                className="aspect-[4/3] rounded-none transition-transform duration-500 group-hover:scale-105"
                label={program.title}
                scheme={program.scheme}
              />
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-2xl text-espresso">{program.title}</h3>
                <p className="mt-3 flex-1 leading-7 text-cocoa/70">{program.description}</p>
                <Button as={NavLink} className="mt-6 self-start" size="sm" to="/programs" variant="outline">
                  Learn More
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  )
}

export default ProgramsSection
