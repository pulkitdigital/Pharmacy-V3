import site from '../data/site.json'
import { photo } from '../data/photos.js'
import { usePageMeta } from '../hooks/usePageMeta.js'
import PageHero from '../components/PageHero.jsx'
import HeroActions from '../components/HeroActions.jsx'
import BuySteps from '../components/BuySteps.jsx'
import Section from '../components/ui/Section.jsx'

const photos = ['checking', 'counter', 'hero', 'injections', 'advice', 'firstaid']

export default function Services() {
  usePageMeta('Services', `Ward supply, OPD counter, emergency medicines, cold storage and discharge medicines at ${site.name}.`)
  return (
    <>
      <PageHero title="Services" lead={`For patients of ${site.hospital} and anyone with a valid prescription.`} photos={['iv', 'counter', 'firstaid']}>
        <HeroActions items={[{ to: '/medicines', label: 'Check stock' }, { to: '/contact', label: 'Contact us' }]} />
      </PageHero>
      <Section flush className="grid gap-9 md:gap-16">
        {site.services.map(({ title, short, points }, i) => (
          <div key={title} className="grid items-center gap-6 md:grid-cols-2 md:gap-18">
            <img {...photo(photos[i % photos.length])} loading="lazy" className={`h-52 w-full rounded-4xl object-cover object-[50%_30%] md:h-80 ${i % 2 ? 'md:order-last' : ''}`} />
            <div>
              <h2 className="text-2xl md:text-[32px]">{title}</h2>
              <p className="mt-2 text-lg text-soft">{short}</p>
              <ul className="mt-3.5 list-disc space-y-1.5 pl-5 text-soft marker:text-brand">
                {points.map((point) => <li key={point}>{point}</li>)}
              </ul>
            </div>
          </div>
        ))}
      </Section>
      <BuySteps />
    </>
  )
}
