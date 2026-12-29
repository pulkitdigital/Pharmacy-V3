import { buySteps } from '../data/guides.js'
import { photo } from '../data/photos.js'
import Section from './ui/Section.jsx'

export default function BuySteps() {
  return (
    <Section flush className="grid items-center gap-7 md:grid-cols-[1fr_1.1fr] md:gap-18">
      <img {...photo('counter')} loading="lazy" className="h-60 w-full rounded-4xl object-cover md:h-[500px]" />
      <div>
        <h2 className="text-[27px] md:text-[40px]">Buying a prescription medicine</h2>
        <ol className="mt-6.5">
          {buySteps.map(({ title, text }, i) => (
            <li key={title} className="relative pb-6.5 pl-11 last:pb-0">
              {i < buySteps.length - 1 && <span aria-hidden="true" className="absolute top-3 -bottom-3 left-3 border-l-2 border-[#b9c6ea]" />}
              <span aria-hidden="true" className="absolute top-0.5 left-[3px] size-5 rounded-full border-5 border-brand bg-white" />
              <h3 className="text-[19px]">{title}</h3>
              <p className="mt-1 text-soft">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  )
}
