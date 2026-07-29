import { NavLink } from 'react-router'
import Button from '../components/common/Button'
import Card from '../components/common/Card'
import Container from '../components/common/Container'
import ImagePlaceholder from '../components/common/ImagePlaceholder'
import PageIntro from '../components/common/PageIntro'
import SectionTitle from '../components/common/SectionTitle'
import { donationFaqs, donationImpacts } from '../data/siteContent'

function Donate() {
  return (
    <>
      <PageIntro eyebrow="Donate" title="Your generosity stays close to home." description="Every gift helps create practical support, meaningful connection, and more possibility across Peel." />
      <section className="py-20 sm:py-28"><Container><div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20"><div><SectionTitle eyebrow="Why it matters" title="A gift can become a turning point." description="Donations help us respond with care when neighbours need food, connection, a safe place to belong, or a chance to participate." /><Button as={NavLink} className="mt-8" to="/contact">Talk to Our Team</Button></div><ImagePlaceholder className="aspect-[5/4] rounded-3xl" label="Generosity in action" scheme="sunset" /></div></Container></section>
      <section className="bg-sand/35 py-20 sm:py-28"><Container><SectionTitle align="center" eyebrow="Your impact" title="What your gift can do" /><div className="mt-12 grid gap-6 md:grid-cols-3">{donationImpacts.map(([amount, description]) => <Card className="text-center" key={amount}><p className="font-display text-5xl text-terracotta">{amount}</p><p className="mt-4 leading-7 text-cocoa/70">{description}</p></Card>)}</div></Container></section>
      <section className="py-20 sm:py-28"><Container><div className="grid gap-12 lg:grid-cols-2"><div><SectionTitle eyebrow="Ways to give" title="Choose what feels right for you." /><ul className="mt-7 space-y-4 text-cocoa/70"><li><strong className="text-espresso">One-time gift:</strong> make an immediate contribution online or by mail.</li><li><strong className="text-espresso">Monthly giving:</strong> provide steady care for local programs.</li><li><strong className="text-espresso">Community partnerships:</strong> work with us through your organization or workplace.</li></ul></div><div><h2 className="font-display text-3xl text-espresso">Frequently asked questions</h2><div className="mt-6 space-y-3">{donationFaqs.map(([question, answer]) => <details className="rounded-2xl border border-cocoa/10 bg-white/60 p-5" key={question}><summary className="cursor-pointer font-semibold text-espresso">{question}</summary><p className="mt-3 leading-7 text-cocoa/70">{answer}</p></details>)}</div></div></div></Container></section>
    </>
  )
}

export default Donate
