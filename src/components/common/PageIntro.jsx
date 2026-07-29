import Container from './Container'
import Reveal from './Reveal'

function PageIntro({ description, eyebrow, title }) {
  return (
    <section className="border-b border-cocoa/10 bg-sand/30 py-16 sm:py-20">
      <Container>
        <Reveal className="mx-auto max-w-3xl text-center">
        <p className="text-xs font-bold tracking-[0.2em] text-terracotta uppercase">{eyebrow}</p>
        <h1 className="mt-4 font-display text-4xl leading-tight tracking-tight text-espresso sm:text-6xl">
          {title}
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-cocoa/70">{description}</p>
        </Reveal>
      </Container>
    </section>
  )
}

export default PageIntro
