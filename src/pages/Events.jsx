import Button from '../components/common/Button'
import Card from '../components/common/Card'
import Container from '../components/common/Container'
import ImagePlaceholder from '../components/common/ImagePlaceholder'
import PageIntro from '../components/common/PageIntro'
import { events } from '../data/siteContent'

function Events() {
  return (
    <>
      <PageIntro eyebrow="Community calendar" title="Gather, share, and grow together." description="Come as you are. Our events are designed to create connection, joy, and useful local support." />
      <section className="py-20 sm:py-28"><Container><div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">{events.map((event) => <Card className="group flex flex-col overflow-hidden p-0" key={event.name}><ImagePlaceholder className="aspect-[4/3] rounded-none transition-transform duration-500 group-hover:scale-105" label={event.name} scheme={event.scheme} /><div className="flex flex-1 flex-col p-6"><p className="text-sm font-bold text-terracotta">{event.date}</p><h2 className="mt-2 font-display text-3xl text-espresso">{event.name}</h2><p className="mt-2 text-sm font-semibold text-cocoa/60">{event.location}</p><p className="mt-4 flex-1 leading-7 text-cocoa/70">{event.description}</p><Button className="mt-7 self-start" size="sm">Register</Button></div></Card>)}</div></Container></section>
    </>
  )
}

export default Events
