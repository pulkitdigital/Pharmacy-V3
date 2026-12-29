import { Printer } from 'lucide-react'
import site from '../data/site.json'
import { usePageMeta } from '../hooks/usePageMeta.js'
import PageHero from '../components/PageHero.jsx'
import QrCode from '../components/QrCode.jsx'
import Section from '../components/ui/Section.jsx'
import Button from '../components/ui/Button.jsx'

export default function Poster() {
  usePageMeta('Counter QR poster', `Printable counter poster with the QR code of ${site.name}.`)
  return (
    <>
      <div className="print:hidden">
        <PageHero title="Counter QR poster" lead="Print on A4 and place it at the billing counter. Only the poster prints.">
          <Button onClick={() => window.print()} className="mt-6"><Printer className="size-5" aria-hidden="true" /> Print poster</Button>
        </PageHero>
      </div>
      <Section className="print:py-0!">
        <article className="mx-auto max-w-[700px] overflow-hidden rounded-4xl border-3 border-brand text-center [print-color-adjust:exact]">
          <header className="bg-brand px-5.5 py-7.5 text-white">
            <h2 className="text-3xl md:text-4xl">{site.name}</h2>
            <p className="mt-2 text-lg">Form 20: {site.form20}<br />Form 21: {site.form21}</p>
          </header>
          <div className="px-5.5 py-6.5 text-lg">
            <QrCode className="mx-auto w-4/5 max-w-[330px]" />
            <p className="mt-2 text-2xl font-semibold wrap-anywhere md:text-3xl">{site.url.replace(/^https?:\/\//, '')}</p>
            <p lang="hi" className="mt-3 font-semibold">दवा का स्टॉक, कीमत, लाइसेंस और फार्मासिस्ट की जानकारी देखने के लिए स्कैन करें</p>
            <p className="mt-2">Scan to see medicine stock, prices, our licence and pharmacists</p>
          </div>
          <p className="bg-tint px-5 py-4 text-lg"><span lang="hi">शिकायत</span> / Complaints: UP FSDA <b className="whitespace-nowrap">1800 180 5533</b></p>
        </article>
      </Section>
    </>
  )
}
