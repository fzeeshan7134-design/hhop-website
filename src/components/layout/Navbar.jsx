import { useState } from 'react'
import { NavLink } from 'react-router'
import { navigationItems } from '../../data/navigation'
import Container from '../common/Container'

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const closeMenu = () => setIsMenuOpen(false)

  const linkClasses = (item) => ({ isActive }) => {
    const baseClasses =
      'relative rounded-full px-3 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-caramel'

    if (item.emphasis) {
      return `${baseClasses} bg-espresso text-cream shadow-sm hover:bg-cocoa ${
        isActive ? 'bg-cocoa' : ''
      }`
    }

    return `${baseClasses} ${
      isActive
        ? 'bg-sand/75 text-espresso'
        : 'text-cocoa/75 hover:bg-sand/60 hover:text-espresso'
    }`
  }

  return (
    <nav aria-label="Primary navigation" className="border-b border-cocoa/10 bg-cream/95 backdrop-blur">
      <Container className="flex min-h-20 items-center justify-between gap-4 py-3">
        <NavLink
          aria-label="Helping Hands of Peel home"
          className="flex items-center gap-3 rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-caramel"
          end
          onClick={closeMenu}
          to="/"
        >
          <span
            aria-hidden="true"
            className="grid size-10 place-items-center rounded-2xl bg-espresso font-display text-lg text-cream shadow-sm"
          >
            H
          </span>
          <span className="font-display text-xl tracking-tight text-espresso">
            Helping Hands <span className="whitespace-nowrap text-terracotta">of Peel</span>
          </span>
        </NavLink>

        <div className="hidden items-center gap-1 lg:flex">
          {navigationItems.map((item) => (
            <NavLink
              className={linkClasses(item)}
              end={item.to === '/'}
              key={item.to}
              to={item.to}
            >
              {item.label}
            </NavLink>
          ))}
        </div>

        <button
          aria-controls="mobile-navigation"
          aria-expanded={isMenuOpen}
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex size-11 items-center justify-center rounded-full text-cocoa transition-colors hover:bg-sand/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-caramel lg:hidden"
          onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
          type="button"
        >
          <svg aria-hidden="true" className="size-6" fill="none" viewBox="0 0 24 24">
            {isMenuOpen ? (
              <path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeLinecap="round" strokeWidth="2" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeLinecap="round" strokeWidth="2" />
            )}
          </svg>
        </button>
      </Container>

      <div
        aria-hidden={!isMenuOpen}
        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out lg:hidden ${
          isMenuOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
        id="mobile-navigation"
        inert={isMenuOpen ? undefined : ''}
      >
        <div className="overflow-hidden">
          <Container className="border-t border-cocoa/10 py-3">
            <div className="flex flex-col gap-1">
              {navigationItems.map((item) => (
                <NavLink
                  className={linkClasses(item)}
                  end={item.to === '/'}
                  key={item.to}
                  onClick={closeMenu}
                  to={item.to}
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
          </Container>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
