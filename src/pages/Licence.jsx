import site from '../data/site.json'
import { helplines } from '../data/guides.js'
import { usePageMeta } from '../hooks/usePageMeta.js'
import PageHero from '../components/PageHero.jsx'
import HeroActions from '../components/HeroActions.jsx'
import LicenceTile from '../components/LicenceTile.jsx'
import QrCode from '../components/QrCode.jsx'
import Section from '../components/ui/Section.jsx'
import Heading from '../components/ui/Heading.jsx'
import Tile from '../components/ui/Tile.jsx'

export default function Licence() {
  usePageMeta('Drug licence', `Drug licence numbers, licence holder and premises of ${site.name}, ${site.city}.`)
  return (
    <>
      <PageHero title="Our drug licence" lead="Check these details against the licence displayed at the counter." photos={['checking', 'counter', 'tablets']}>
        <HeroActions items={[{ to: '/pharmacists', label: 'See our pharmacists' }, { to: '/poster', label: 'Counter QR poster' }]} />
      </PageHero>
      <Section flush className="grid gap-4 md:grid-cols-[7fr_5fr]">
        <LicenceTile title={site.name} full />
        <Tile className="items-center text-center">
          <QrCode className="mb-3 w-full max-w-[230px] rounded-2xl" />
          <h3 className="text-[19px]">Scan at the counter</h3>
          <p className="text-sm wrap-anywhere text-soft">{site.url}</p>
        </Tile>
      </Section>
      <Section flush>
        <Heading>Complaints and side effects</Heading>
        <div className="grid gap-4 md:grid-cols-3">
          {helplines.map(({ title, number, text }) => (
            <Tile key={number} tone="peach" title={title}>
              <p className="text-[27px] leading-tight font-semibold whitespace-nowrap text-coral">{number}</p>
              <p className="mt-2 text-soft">{text}</p>
            </Tile>
          ))}
        </div>
      </Section>
    </>
  )
}
