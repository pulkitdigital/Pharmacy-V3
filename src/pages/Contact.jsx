import site from '../data/site.json'
import { address, mapsLink, telHref } from '../lib/links.js'
import { usePageMeta } from '../hooks/usePageMeta.js'
import PageHero from '../components/PageHero.jsx'
import HeroActions from '../components/HeroActions.jsx'
import EnquiryForm from '../components/EnquiryForm.jsx'
import Section from '../components/ui/Section.jsx'

const details = [
  ['Phone', site.phone],
  ['Email', site.email],
  ['Address', address],
  ['Where to find us', site.where],
  ['Counter hours', site.hours],
  ['Payment', site.payment],
]

export default function Contact() {
  usePageMeta('Contact', `Phone, WhatsApp, address and counter hours of ${site.name}, ${site.city}.`)
  return (
    <>
      <PageHero title="Contact the pharmacy" lead="Call for anything urgent. Use WhatsApp to check a medicine." photos={['advice', 'hero', 'counter']}>
        <HeroActions items={[{ href: telHref, label: `Call ${site.phone}` }, { href: mapsLink, label: 'Open in Google Maps' }]} />
      </PageHero>
      <Section flush className="grid items-start gap-6 md:grid-cols-[1.1fr_1fr] md:gap-14">
        <div className="rounded-3xl bg-tint p-5 md:p-8.5">
          <h2 className="mb-5 text-[28px]">Ask about a medicine</h2>
          <EnquiryForm />
        </div>
        <dl className="grid gap-3">
          {details.map(([label, value]) => (
            <div key={label} className="rounded-[18px] bg-tint px-5 py-4">
              <dt className="text-[15px] text-soft">{label}</dt>
              <dd className="text-lg font-semibold wrap-anywhere">{value}</dd>
            </div>
          ))}
        </dl>
      </Section>
    </>
  )
}
