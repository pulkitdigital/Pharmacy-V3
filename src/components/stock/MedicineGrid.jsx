import MedicineCard from './MedicineCard.jsx'

export default function MedicineGrid({ items }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
      {items.map((item) => <MedicineCard key={item.slug} item={item} />)}
    </div>
  )
}
