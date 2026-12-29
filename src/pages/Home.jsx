import site from '../data/site.json'
import { usePageMeta } from '../hooks/usePageMeta.js'
import Section from '../components/ui/Section.jsx'
import HomeHero from '../components/home/HomeHero.jsx'
import OverviewTiles from '../components/home/OverviewTiles.jsx'
import CategoryCircles from '../components/home/CategoryCircles.jsx'
import ShelfPreview from '../components/home/ShelfPreview.jsx'
import MedicineGuide from '../components/guide/MedicineGuide.jsx'
import BuySteps from '../components/BuySteps.jsx'
import FaqList from '../components/FaqList.jsx'

export default function Home() {
  usePageMeta('', `Check medicine stock and prices, drug licence and registered pharmacists at ${site.name}, ${site.city}.`)
  return (
    <>
      <HomeHero />
      <OverviewTiles />
      <CategoryCircles />
      <ShelfPreview />
      <MedicineGuide />
      <BuySteps />
      <Section className="grid items-start gap-6 md:grid-cols-[1.1fr_1fr] md:gap-16">
        <div>
          <h2 className="text-[27px] md:text-[40px]">Common questions</h2>
          <p className="mt-3.5 text-lg text-soft">Not answered here? Call {site.phone}.</p>
        </div>
        <div><FaqList /></div>
      </Section>
    </>
  )
}
