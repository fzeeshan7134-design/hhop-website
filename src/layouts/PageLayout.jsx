import Footer from '../components/layout/Footer'
import Header from '../components/layout/Header'
import ScrollToTop from '../components/layout/ScrollToTop'
import SiteSeo from '../components/layout/SiteSeo'
import { Outlet } from 'react-router'

function PageLayout() {
  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-cream">
      <ScrollToTop />
      <SiteSeo />
      <Header />
      <main className="flex-1" id="main-content">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export default PageLayout
