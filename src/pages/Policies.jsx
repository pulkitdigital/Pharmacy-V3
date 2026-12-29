import site from '../data/site.json'
import { policies } from '../data/policies.js'
import { usePageMeta } from '../hooks/usePageMeta.js'
import PageHero from '../components/PageHero.jsx'
import HeroActions from '../components/HeroActions.jsx'
import Section from '../components/ui/Section.jsx'
import InfoTiles from '../components/ui/InfoTiles.jsx'

export default function Policies() {
  usePageMeta('Policies', `Prescription and price policies of ${site.name}.`)
  return (
    <>
      <PageHero title="Policies" lead="How we handle prescriptions, prices and stock." photos={['injections', 'checking', 'tablets']}>
        <HeroActions items={[{ to: '/returns', label: 'Returns' }, { to: '/privacy', label: 'Privacy' }]} />
      </PageHero>
      <Section flush><InfoTiles items={policies} /></Section>
    </>
  )
}
