import { useStock } from '../../context/StockContext.jsx'
import PriceBars from '../stock/PriceBars.jsx'

export default function PricePanel() {
  const example = useStock().items[0]
  return (
    <div className="grid items-center gap-6 md:grid-cols-[1.1fr_1fr] md:gap-12">
      {example && (
        <div>
          <h3 className="text-[19px]">{example.brand}</h3>
          <PriceBars item={example} />
        </div>
      )}
      <div>
        <h3 className="text-[19px]">Both prices are public here</h3>
        <p className="mt-2 text-soft">
          PTR is what the pharmacy paid. PTC is what you pay, and it can never be more than the MRP printed on the pack.
        </p>
      </div>
    </div>
  )
}
