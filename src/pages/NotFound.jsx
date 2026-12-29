import { usePageMeta } from '../hooks/usePageMeta.js'
import PageHero from '../components/PageHero.jsx'
import HeroActions from '../components/HeroActions.jsx'

export default function NotFound() {
  usePageMeta('Page not found', 'This page does not exist.')
  return (
    <PageHero title="This page does not exist" lead="Go to the medicine list or call the pharmacy." photos={['tablets', 'hero', 'syrup']}>
      <HeroActions items={[{ to: '/medicines', label: 'Medicines and prices' }, { to: '/', label: 'Home' }]} />
    </PageHero>
  )
}
