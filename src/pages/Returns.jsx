import site from '../data/site.json'
import { waLink } from '../lib/links.js'
import { usePageMeta } from '../hooks/usePageMeta.js'
import PageHero from '../components/PageHero.jsx'
import HeroActions from '../components/HeroActions.jsx'
import Section from '../components/ui/Section.jsx'

export default function Returns() {
  usePageMeta('Returns', `Medicine return policy of ${site.name}.`)
  return (
    <>
      <PageHero title="Returns" lead="Keep the bill. It is needed for every return." photos={['tablets', 'counter', 'syrup']}>
        <HeroActions items={[{ href: waLink('Hello, I want to ask about a return.'), label: 'Ask about a return' }, { to: '/questions', label: 'Common questions' }]} />
      </PageHero>
      <Section flush className="max-w-[820px]">
        <ol className="grid gap-4">
          {site.returns.map((rule, i) => (
            <li key={rule} className="flex items-center gap-4.5 rounded-[20px] bg-tint px-5 py-4 text-[17px] leading-snug">
              <span className="grid size-8 flex-none place-items-center rounded-full bg-brand font-semibold text-white">{i + 1}</span>
              {rule}
            </li>
          ))}
        </ol>
      </Section>
    </>
  )
}
