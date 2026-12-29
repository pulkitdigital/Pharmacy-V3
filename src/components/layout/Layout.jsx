import { Outlet, useLocation } from 'react-router-dom'
import Header from './Header.jsx'
import Footer from './Footer.jsx'
import BottomTabs from './BottomTabs.jsx'
import HelpBanner from './HelpBanner.jsx'
import ScrollToTop from '../ScrollToTop.jsx'
import PharmacySchema from '../PharmacySchema.jsx'

export default function Layout() {
  const { pathname } = useLocation()
  const showBanner = pathname !== '/' && pathname !== '/poster'
  return (
    <div className="pb-19 nav:pb-0">
      <PharmacySchema />
      <ScrollToTop />
      <a href="#main" className="sr-only focus:not-sr-only focus:block focus:p-3">Skip to content</a>
      <Header />
      <main id="main">
        <Outlet />
      </main>
      {showBanner && <HelpBanner />}
      <Footer />
      <BottomTabs />
    </div>
  )
}
