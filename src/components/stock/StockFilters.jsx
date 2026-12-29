import { control } from '../ui/Field.jsx'

function Check({ label, checked, onChange }) {
  return (
    <label className="flex min-h-10 items-center gap-2.5 font-medium">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="size-5 accent-brand" />
      {label}
    </label>
  )
}

export default function StockFilters({ categories, filters, onChange }) {
  return (
    <div className="grid items-center gap-3 rounded-3xl bg-tint p-4.5 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_auto]">
      <select aria-label="Category" value={filters.category} onChange={(e) => onChange('category', e.target.value)} className={control}>
        <option value="">All categories</option>
        {categories.map((name) => <option key={name}>{name}</option>)}
      </select>
      <select aria-label="Sort" value={filters.sort} onChange={(e) => onChange('sort', e.target.value)} className={control}>
        <option value="">Pharmacy order</option>
        <option value="name">Brand, A to Z</option>
        <option value="price">Lowest price</option>
      </select>
      <div className="flex flex-wrap gap-x-6 px-2 sm:col-span-2 lg:col-span-1">
        <Check label="In stock only" checked={filters.stock} onChange={(on) => onChange('stock', on ? '1' : '')} />
        <Check label="No prescription needed" checked={filters.otc} onChange={(on) => onChange('otc', on ? '1' : '')} />
      </div>
    </div>
  )
}
