import site from '../data/site.json'
import { privacy } from '../data/policies.js'
import { usePageMeta } from '../hooks/usePageMeta.js'
import PageHero from '../components/PageHero.jsx'
import Section from '../components/ui/Section.jsx'
import InfoTiles from '../components/ui/InfoTiles.jsx'

export default function Privacy() {
  usePageMeta('Privacy', `Privacy policy of ${site.name}.`)
  return (
    <>
      <PageHero title="Privacy" lead="What this website does with your information." photos={['devices', 'advice', 'syrup']} />
      <Section flush><InfoTiles items={privacy} /></Section>
    </>
  )
}
