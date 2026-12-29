import site from '../../data/site.json'

export default function StockNote() {
  return (
    <p className="mt-5 max-w-[66ch] text-sm text-soft">
      Prices per pack or unit. Photos are for reference; the actual pack may look different.
      {site.sampleNote && ' Sample stock: brands, makers, prices and quantities are made up.'}
    </p>
  )
}
