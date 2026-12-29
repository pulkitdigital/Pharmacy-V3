import site from '../data/site.json'
import { useStock } from '../context/StockContext.jsx'
import { usePageMeta } from '../hooks/usePageMeta.js'
import PageHero from '../components/PageHero.jsx'
import HeroActions from '../components/HeroActions.jsx'
import Section from '../components/ui/Section.jsx'
import Tile from '../components/ui/Tile.jsx'
import InfoTiles from '../components/ui/InfoTiles.jsx'

export default function About() {
  usePageMeta('About us', `About ${site.name}, the in-house pharmacy of ${site.hospital}, ${site.city}.`)
  const { items } = useStock()
  const [intro, ...more] = site.about
  const facts = [
    ['Hospital', site.hospital],
    ['Hours', site.hours],
    ['Pharmacists', site.pharmacists.length],
    ['Items listed', items.length || '…'],
  ]
  return (
    <>
      <PageHero title="About the pharmacy" lead={intro} photos={['advice', 'counter', 'checking']}>
        <HeroActions items={[{ to: '/licence', label: 'See drug licence' }, { to: '/pharmacists', label: 'Meet the pharmacists' }]} />
      </PageHero>
      <Section flush className="grid gap-4">
        <div className="grid gap-4 md:grid-cols-[7fr_5fr]">
          <Tile tone="brand" title="Open about who we are and what we charge">
            {more.map((text) => <p key={text} className="text-[#d5defb]">{text}</p>)}
          </Tile>
          <Tile title="At a glance">
            <dl className="grid grid-cols-2 gap-4">
              {facts.map(([label, value]) => (
                <div key={label}><dt className="text-soft">{label}</dt><dd className="font-semibold sm:text-lg">{value}</dd></div>
              ))}
            </dl>
          </Tile>
        </div>
        <InfoTiles items={site.practices} />
      </Section>
    </>
  )
}
