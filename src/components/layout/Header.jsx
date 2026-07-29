import Navbar from './Navbar'

function Header() {
  return (
    <header>
      <a
        className="sr-only absolute top-4 left-4 z-50 rounded-full bg-espresso px-5 py-3 font-semibold text-cream focus:not-sr-only focus:outline-2 focus:outline-offset-2 focus:outline-caramel"
        href="#main-content"
      >
        Skip to main content
      </a>
      <Navbar />
    </header>
  )
}

export default Header
