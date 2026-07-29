import Card from '../components/common/Card'
import Container from '../components/common/Container'
import ImagePlaceholder from '../components/common/ImagePlaceholder'
import PageIntro from '../components/common/PageIntro'
import SectionTitle from '../components/common/SectionTitle'
import { coreValues, teamMembers } from '../data/siteContent'

function About() {
  return (
    <>
      <PageIntro eyebrow="About us" title="Care begins when neighbours come together." description="Helping Hands of Peel creates practical pathways to support, connection, and belonging across our community." />
      <section className="py-20 sm:py-28"><Container><div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20"><ImagePlaceholder className="aspect-[5/4] rounded-3xl" label="Our story" scheme="cream" /><div><SectionTitle eyebrow="Our story" title="Built by and for the Peel community." description="What began as neighbours helping neighbours has grown into a network of volunteers, partners, and programs rooted in local care. We listen first, then work alongside community to make support feel accessible and welcoming." /></div></div></Container></section>
      <section className="bg-sand/35 py-20 sm:py-28"><Container><div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20"><div className="lg:order-2"><ImagePlaceholder className="aspect-[5/4] rounded-3xl" label="Shared purpose" scheme="sky" /></div><div className="lg:order-1"><SectionTitle eyebrow="Our direction" title="Practical support. Lasting belonging." description="Our mission is to connect people with resources, relationships, and opportunities to thrive. Our vision is a Peel where every person feels supported, included, and able to contribute." /></div></div></Container></section>
      <section className="py-20 sm:py-28"><Container><SectionTitle align="center" eyebrow="What guides us" title="Our core values" /><div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{coreValues.map(([title, description]) => <Card key={title}><h2 className="font-display text-2xl text-espresso">{title}</h2><p className="mt-3 leading-7 text-cocoa/70">{description}</p></Card>)}</div></Container></section>
      <section className="border-t border-cocoa/10 bg-white/45 py-20 sm:py-28"><Container><SectionTitle align="center" eyebrow="Our people" title="Meet the team" /><div className="mt-12 grid gap-6 sm:grid-cols-3">{teamMembers.map(([name, role], index) => <Card className="text-center" key={name}><ImagePlaceholder className="mx-auto aspect-square max-w-44 rounded-full" label={name} scheme={['amber', 'sage', 'sky'][index]} /><h2 className="mt-5 font-display text-2xl text-espresso">{name}</h2><p className="mt-1 text-sm font-semibold text-terracotta">{role}</p></Card>)}</div></Container></section>
    </>
  )
}

export default About
