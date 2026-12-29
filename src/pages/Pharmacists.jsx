import site from '../data/site.json'
import { waLink } from '../lib/links.js'
import { usePageMeta } from '../hooks/usePageMeta.js'
import PageHero from '../components/PageHero.jsx'
import HeroActions from '../components/HeroActions.jsx'
import PharmacistList from '../components/PharmacistList.jsx'
import Section from '../components/ui/Section.jsx'
import Heading from '../components/ui/Heading.jsx'
import InfoTiles from '../components/ui/InfoTiles.jsx'

const questions = [
  { title: 'When and how', text: 'Before or after food, how many times a day, and for how many days.' },
  { title: 'With other medicines', text: 'Tell them everything you already take, including supplements.' },
  { title: 'If you miss a dose', text: 'Ask what to do before you leave. It differs for each medicine.' },
]

export default function Pharmacists() {
  usePageMeta('Registered pharmacists', `Names, registration numbers and duty hours of the registered pharmacists at ${site.name}.`)
  return (
    <>
      <PageHero title="Our pharmacists" lead="A registered pharmacist is present on every shift. Ask them about dose, timing and side effects." photos={['checking', 'hero', 'counter']}>
        <HeroActions items={[{ href: waLink(), label: 'Ask on WhatsApp' }, { to: '/licence', label: 'See drug licence' }]} />
      </PageHero>
      <Section flush>
        <Heading>Who is on duty</Heading>
        <PharmacistList large />
        {site.sampleNote && <p className="mt-4.5 text-sm text-soft">{site.sampleNote}</p>}
      </Section>
      <Section flush>
        <Heading>What to ask your pharmacist</Heading>
        <InfoTiles items={questions} columns="md:grid-cols-3" />
      </Section>
    </>
  )
}
