import site from '../../data/site.json'
import { telHref } from '../../lib/links.js'
import Section from '../ui/Section.jsx'
import Button from '../ui/Button.jsx'

export default function HelpBanner() {
  return (
    <Section>
      <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-4.5 rounded-4xl bg-brand p-6.5 text-white md:p-12">
        <div>
          <h2 className="text-[27px] md:text-[40px]">Need a medicine today?</h2>
          <p className="mt-2 text-[#d5defb]">Open {site.hours}. {site.where}.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button to="/medicines" variant="white">Check stock</Button>
          <Button href={telHref} variant="ghost">Call {site.phone}</Button>
        </div>
      </div>
    </Section>
  )
}
