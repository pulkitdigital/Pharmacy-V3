import { Route, Routes } from 'react-router-dom'
import Layout from './components/layout/Layout.jsx'
import Home from './pages/Home.jsx'
import Medicines from './pages/Medicines.jsx'
import MedicineDetail from './pages/MedicineDetail.jsx'
import Licence from './pages/Licence.jsx'
import Pharmacists from './pages/Pharmacists.jsx'
import Services from './pages/Services.jsx'
import Guide from './pages/Guide.jsx'
import About from './pages/About.jsx'
import Faq from './pages/Faq.jsx'
import Contact from './pages/Contact.jsx'
import Returns from './pages/Returns.jsx'
import Policies from './pages/Policies.jsx'
import Privacy from './pages/Privacy.jsx'
import Poster from './pages/Poster.jsx'
import NotFound from './pages/NotFound.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="medicines" element={<Medicines />} />
        <Route path="medicines/:slug" element={<MedicineDetail />} />
        <Route path="licence" element={<Licence />} />
        <Route path="pharmacists" element={<Pharmacists />} />
        <Route path="services" element={<Services />} />
        <Route path="guide" element={<Guide />} />
        <Route path="about" element={<About />} />
        <Route path="questions" element={<Faq />} />
        <Route path="contact" element={<Contact />} />
        <Route path="returns" element={<Returns />} />
        <Route path="policies" element={<Policies />} />
        <Route path="privacy" element={<Privacy />} />
        <Route path="poster" element={<Poster />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
