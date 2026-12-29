import { usePageMeta } from '../hooks/usePageMeta.js'
import PageHero from '../components/PageHero.jsx'
import BuySteps from '../components/BuySteps.jsx'
import MedicineGuide from '../components/guide/MedicineGuide.jsx'

export default function Guide() {
  usePageMeta('Medicine guide', 'How to read a medicine strip, where to store medicines at home, and what PTR and PTC mean.')
  return (
    <>
      <PageHero title="Medicine guide" lead="Read the strip, store it right and understand the price." photos={['syrup', 'tablets', 'nutrition']} />
      <MedicineGuide title="Three things worth knowing" />
      <BuySteps />
    </>
  )
}
