import { money } from '../../lib/stock.js'

export default function PriceBars({ item }) {
  const width = item.ptc > 0 && item.ptr >= 0 ? Math.min(100, (item.ptr / item.ptc) * 100) : 0
  return (
    <div className="mt-4 grid gap-2 font-medium">
      <div className="rounded-full bg-[#9db3ee] py-1.5 pl-4 whitespace-nowrap" style={{ width: `${width}%` }}>PTR {money(item.ptr)}</div>
      <div className="rounded-full bg-brand py-1.5 pl-4 text-white">PTC {money(item.ptc)}</div>
    </div>
  )
}
