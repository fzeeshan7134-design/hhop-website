import { NavLink } from 'react-router'
import Button from '../components/common/Button'
import Card from '../components/common/Card'
import Container from '../components/common/Container'
import ImagePlaceholder from '../components/common/ImagePlaceholder'
import PageIntro from '../components/common/PageIntro'
import { detailedPrograms } from '../data/siteContent'

function Programs() {
  return (<><PageIntro eyebrow="Our programs" title="Support that meets people where they are." description="Our programs respond to everyday needs while nurturing connection, confidence, and opportunity." /><section className="py-20 sm:py-28"><Container><div className="space-y-12">{detailedPrograms.map((program, index) => <article className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16" key={program.title}><ImagePlaceholder className={`aspect-[5/4] rounded-3xl ${index % 2 ? 'lg:order-2' : ''}`} label={program.title} scheme={program.scheme} /><div className={index % 2 ? 'lg:order-1' : ''}><p className="text-xs font-bold tracking-[0.18em] text-terracotta uppercase">Community program</p><h2 className="mt-3 font-display text-4xl text-espresso">{program.title}</h2><p className="mt-4 text-lg leading-8 text-cocoa/70">{program.description}</p><Card className="mt-6 border-none bg-sand/50 p-5 shadow-none"><p className="text-sm font-semibold text-cocoa">{program.impact}</p></Card><Button as={NavLink} className="mt-6" to="/contact" variant="outline">Learn More</Button></div></article>)}</div></Container></section></>)
}

export default Programs
