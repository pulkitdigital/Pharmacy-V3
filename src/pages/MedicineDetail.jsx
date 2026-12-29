import { Link, useParams } from 'react-router-dom'
import site from '../data/site.json'
import { useStock } from '../context/StockContext.jsx'
import { usePageMeta } from '../hooks/usePageMeta.js'
import { waLink } from '../lib/links.js'
import { money } from '../lib/stock.js'
import Section from '../components/ui/Section.jsx'
import Heading from '../components/ui/Heading.jsx'
import Button from '../components/ui/Button.jsx'
import MedicineGrid from '../components/stock/MedicineGrid.jsx'
import PriceBars from '../components/stock/PriceBars.jsx'
import RxTag from '../components/stock/RxTag.jsx'
import StockLevel from '../components/stock/StockLevel.jsx'
import StockNote from '../components/stock/StockNote.jsx'
import StockStatus from '../components/stock/StockStatus.jsx'

function Fact({ label, children }) {
  return (
    <div className="rounded-[18px] bg-tint px-4 py-3.5 first:col-span-2 sm:first:col-span-1">
      <dt className="text-sm leading-snug text-soft">{label}</dt>
      <dd className="text-[21px] font-semibold">{children}</dd>
    </div>
  )
}

export default function MedicineDetail() {
  const { slug } = useParams()
  const { items, updated } = useStock()
  const item = items.find((i) => i.slug === slug)
  usePageMeta(item?.brand ?? 'Medicine', item && `${item.brand} (${item.generic}) by ${item.maker}: price and stock at ${site.name}.`)

  if (!item) {
    return (
      <Section flush>
        <StockStatus>
          <h1 className="text-4xl">This medicine is not in the list</h1>
          <p className="mt-3 mb-6 text-lg text-soft">It may have been removed in the last weekly update. Call {site.phone} to check.</p>
          <Button to="/medicines">All medicines</Button>
        </StockStatus>
      </Section>
    )
  }

  const others = items.filter((i) => i !== item)
  const similar = [...others.filter((i) => i.category === item.category), ...others.filter((i) => i.category !== item.category)].slice(0, 3)

  return (
    <>
      <Section flush className="grid items-center gap-6 md:grid-cols-[1fr_1.1fr] md:gap-16">
        <img src={item.photo} alt="" width="640" height="480" className="aspect-[1.6] w-full rounded-4xl border border-line object-cover md:aspect-[1.1]" />
        <div>
          <Link to={`/medicines?category=${encodeURIComponent(item.category)}`} className="text-sm text-soft underline">{item.category}</Link>
          <h1 className="mt-1.5 text-3xl md:text-[46px]">{item.brand}</h1>
          <p className="mt-3 text-lg text-soft">{item.generic}</p>
          <p className="mb-3.5 text-soft">Made by {item.maker}</p>
          <RxTag rx={item.rx} large />
          <dl className="mt-5.5 grid grid-cols-2 gap-3 sm:grid-cols-3">
            <Fact label="You pay (PTC)"><span className="text-brand">{money(item.ptc)}</span></Fact>
            <Fact label="Pharmacy paid (PTR)">{money(item.ptr)}</Fact>
            <Fact label="Stock"><StockLevel qty={item.qty} /></Fact>
          </dl>
          <PriceBars item={item} />
          <div className="mt-5.5 flex flex-wrap gap-3">
            <Button href={waLink(`Hello, is this available: ${item.brand}?`)}>Ask on WhatsApp</Button>
            <Button to="/medicines" variant="soft">All medicines</Button>
          </div>
        </div>
      </Section>
      <Section flush>
        <Heading>Also on the shelf</Heading>
        <MedicineGrid items={similar} />
        <StockNote />
        <p className="mt-1 text-sm text-soft">Stock updated {updated}. This page is not advice to take a medicine.</p>
      </Section>
    </>
  )
}
