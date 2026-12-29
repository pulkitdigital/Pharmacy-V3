import { useRef, useState } from 'react'
import Section from '../ui/Section.jsx'
import StripPanel from './StripPanel.jsx'
import StoragePanel from './StoragePanel.jsx'
import PricePanel from './PricePanel.jsx'

const tabs = [
  { id: 'strip', label: 'Read the strip', Panel: StripPanel },
  { id: 'storage', label: 'Store it right', Panel: StoragePanel },
  { id: 'price', label: 'Understand the price', Panel: PricePanel },
]

export default function MedicineGuide({ title = 'Know your medicine' }) {
  const [active, setActive] = useState(0)
  const buttons = useRef([])
  const { id, Panel } = tabs[active]

  function onKeyDown(e) {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key]
    if (!step) return
    const next = (active + step + tabs.length) % tabs.length
    setActive(next)
    buttons.current[next]?.focus()
  }

  return (
    <Section>
      <div className="rounded-3xl bg-tint p-5 md:rounded-4xl md:p-12">
        <h2 className="text-[27px] md:text-[40px]">{title}</h2>
        <div role="tablist" aria-label="Medicine guide" onKeyDown={onKeyDown} className="mt-5.5 mb-7 flex flex-wrap gap-2">
          {tabs.map((tab, i) => (
            <button
              key={tab.id}
              ref={(el) => { buttons.current[i] = el }}
              type="button"
              role="tab"
              id={`tab-${tab.id}`}
              aria-controls={`panel-${tab.id}`}
              aria-selected={i === active}
              tabIndex={i === active ? 0 : -1}
              onClick={() => setActive(i)}
              className={`min-h-11.5 rounded-full px-5 text-[15.5px] font-medium ${i === active ? 'bg-brand text-white' : 'bg-white hover:bg-tint-dark'}`}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <div role="tabpanel" id={`panel-${id}`} aria-labelledby={`tab-${id}`}><Panel /></div>
      </div>
    </Section>
  )
}
