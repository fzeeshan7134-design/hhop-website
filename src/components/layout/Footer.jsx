import { NavLink } from 'react-router'
import { navigationItems } from '../../data/navigation'
import Container from '../common/Container'

const socialLinks = [
  { label: 'Instagram', href: '#' },
  { label: 'Facebook', href: '#' },
  { label: 'LinkedIn', href: '#' },
]

function Footer() {
  return (
    <footer className="mt-16 border-t border-cocoa/10 bg-[#efe5d7] text-cocoa">
      <Container className="py-14 sm:py-16">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr] lg:gap-16">
          <div className="max-w-sm">
            <p className="font-display text-2xl tracking-tight text-espresso">
              Helping Hands <span className="text-terracotta">of Peel</span>
            </p>
            <p className="mt-4 leading-7 text-cocoa/70">
              Building stronger, more connected communities across Peel through
              thoughtful programs, volunteering, and shared care.
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              {socialLinks.map((link) => (
                <a
                  className="text-sm font-semibold text-cocoa/75 underline-offset-4 transition-colors hover:text-terracotta hover:underline focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-caramel"
                  href={link.href}
                  key={link.label}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-sm font-bold tracking-[0.14em] text-espresso uppercase">
              Explore
            </h2>
            <ul className="mt-5 space-y-3">
              {navigationItems.map((item) => (
                <li key={item.to}>
                  <NavLink
                    className="text-sm text-cocoa/70 transition-colors hover:text-terracotta focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-caramel"
                    to={item.to}
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-bold tracking-[0.14em] text-espresso uppercase">
              Contact
            </h2>
            <address className="mt-5 space-y-3 text-sm leading-6 not-italic text-cocoa/70">
              <p>Peel Region, Ontario</p>
              <p>
                <a
                  className="transition-colors hover:text-terracotta focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-caramel"
                  href="mailto:hello@helpinghandsofpeel.org"
                >
                  hello@helpinghandsofpeel.org
                </a>
              </p>
              <p>
                <a
                  className="transition-colors hover:text-terracotta focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-caramel"
                  href="tel:+19055550123"
                >
                  (905) 555-0123
                </a>
              </p>
            </address>
          </div>
        </div>

        <div className="mt-14 border-t border-cocoa/10 pt-6 text-sm text-cocoa/60 sm:flex sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Helping Hands of Peel.</p>
          <p className="mt-2 sm:mt-0">Community care, close to home.</p>
        </div>
      </Container>
    </footer>
  )
}

export default Footer
