import site from '../data/site.json'
import { waLink } from '../lib/links.js'
import { usePageMeta } from '../hooks/usePageMeta.js'
import PageHero from '../components/PageHero.jsx'
import HeroActions from '../components/HeroActions.jsx'
import FaqList from '../components/FaqList.jsx'
import Section from '../components/ui/Section.jsx'

export default function Faq() {
  usePageMeta('Common questions', `Answers on prescriptions, returns, payment and stock at ${site.name}.`)
  return (
    <>
      <PageHero title="Common questions" lead="Short answers before you visit or call." photos={['checking', 'advice', 'counter']}>
        <HeroActions items={[{ href: waLink(), label: 'Ask on WhatsApp' }, { to: '/contact', label: 'Contact us' }]} />
      </PageHero>
      <Section flush className="max-w-[820px]"><FaqList /></Section>
    </>
  )
}
