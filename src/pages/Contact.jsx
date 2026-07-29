import Card from '../components/common/Card'
import CommunityForm from '../components/common/CommunityForm'
import Container from '../components/common/Container'
import ImagePlaceholder from '../components/common/ImagePlaceholder'
import PageIntro from '../components/common/PageIntro'
import { contactFields } from '../data/forms'

function Contact() {
  return (
    <>
      <PageIntro eyebrow="Contact" title="We'd love to hear from you." description="Reach out with a question, an idea, or a way you'd like to connect with Helping Hands of Peel." />
      <section className="py-20 sm:py-28"><Container><div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]"><Card className="bg-white/75 p-6 sm:p-8"><h2 className="font-display text-3xl text-espresso">Send a message</h2><p className="mt-3 leading-7 text-cocoa/70">We'll connect you with the right person as soon as we can.</p><div className="mt-7"><CommunityForm fields={contactFields} formLabel="Contact form" submitLabel="Send Message" /></div></Card><div className="space-y-6"><Card><h2 className="font-display text-3xl text-espresso">Contact details</h2><address className="mt-5 space-y-4 not-italic leading-7 text-cocoa/70"><p><strong className="text-espresso">Email</strong><br /><a className="hover:text-terracotta" href="mailto:hello@helpinghandsofpeel.org">hello@helpinghandsofpeel.org</a></p><p><strong className="text-espresso">Phone</strong><br /><a className="hover:text-terracotta" href="tel:+19055550123">(905) 555-0123</a></p><p><strong className="text-espresso">Address</strong><br />Peel Region, Ontario</p></address></Card><ImagePlaceholder className="aspect-[5/3] rounded-3xl" label="Map of Peel Region" scheme="sky" /></div></div></Container></section>
    </>
  )
}

export default Contact
