import { useMemo, useRef } from 'react'
import { useSearchParams } from 'react-router-dom'
import site from '../data/site.json'
import { useStock } from '../context/StockContext.jsx'
import { usePageMeta } from '../hooks/usePageMeta.js'
import { matches, sortItems } from '../lib/stock.js'
import PageHero from '../components/PageHero.jsx'
import SearchPill from '../components/ui/SearchPill.jsx'
import Section from '../components/ui/Section.jsx'
import MedicineGrid from '../components/stock/MedicineGrid.jsx'
import StockFilters from '../components/stock/StockFilters.jsx'
import StockNote from '../components/stock/StockNote.jsx'
import StockStatus from '../components/stock/StockStatus.jsx'

export default function Medicines() {
  usePageMeta('Medicines and prices', `Weekly medicine stock at ${site.name} with manufacturer, brand, generic name, PTR and PTC for every item.`)
  const { items, updated } = useStock()
  const [params, setParams] = useSearchParams()
  const results = useRef(null)

  // Search and filters live in the URL, so a filtered list can be shared.
  const query = params.get('q') ?? ''
  const filters = {
    category: params.get('category') ?? '',
    sort: params.get('sort') ?? '',
    stock: params.has('stock'),
    otc: params.has('otc'),
  }

  function update(key, value) {
    setParams((prev) => {
      const next = new URLSearchParams(prev)
      if (value) next.set(key, value)
      else next.delete(key)
      return next
    }, { replace: true })
  }

  const categories = useMemo(() => [...new Set(items.map((i) => i.category))], [items])
  const shown = sortItems(
    items.filter(
      (i) =>
        (!filters.category || i.category === filters.category) &&
        (!filters.stock || i.qty > 0) &&
        (!filters.otc || !i.rx) &&
        matches(i, query),
    ),
    filters.sort,
  )

  return (
    <>
      <PageHero
        title="Medicines and prices"
        lead={`${updated ? `${items.length} items, updated ${updated}. ` : ''}PTR is what the pharmacy paid, PTC is what you pay.`}
        photos={['syrup', 'tablets', 'injections']}
      >
        <SearchPill value={query} onChange={(value) => update('q', value)} onSubmit={() => results.current?.scrollIntoView({ behavior: 'smooth' })} label="Search stock" placeholder="Brand, generic or maker" />
      </PageHero>
      <Section flush>
        <div ref={results} className="scroll-mt-26">
          <StockFilters categories={categories} filters={filters} onChange={update} />
          <StockStatus>
            <p aria-live="polite" className="mt-4 mb-3 text-sm text-soft">Showing {shown.length} of {items.length} items</p>
            {shown.length > 0 ? (
              <MedicineGrid items={shown} />
            ) : (
              <p className="py-6 text-lg">Not in this week's list. Call {site.phone} and the pharmacist will check for you.</p>
            )}
            <StockNote />
          </StockStatus>
        </div>
      </Section>
    </>
  )
}
