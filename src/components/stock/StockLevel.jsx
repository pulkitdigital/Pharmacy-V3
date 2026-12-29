import { LOW_STOCK } from '../../lib/stock.js'

export default function StockLevel({ qty }) {
  if (qty <= 0) return <b className="text-coral">Out of stock</b>
  if (qty < LOW_STOCK) return <b className="text-low">{qty} left</b>
  return <b className="text-ok">{qty}</b>
}
