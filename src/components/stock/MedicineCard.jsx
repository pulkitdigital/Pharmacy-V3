import { Link } from 'react-router-dom'
import { money } from '../../lib/stock.js'
import RxTag from './RxTag.jsx'
import StockLevel from './StockLevel.jsx'

export default function MedicineCard({ item }) {
  return (
    <article className="relative flex flex-col rounded-[22px] border border-line bg-white p-3.5 transition-colors hover:border-brand">
      <div className="grid grid-cols-[92px_1fr] items-center gap-3.5">
        <img src={item.photo} alt="" loading="lazy" width="92" height="92" className="size-23 rounded-2xl border border-line object-cover" />
        <div className="min-w-0">
          <h3 className="text-[17px]">
            <Link to={`/medicines/${item.slug}`} className="after:absolute after:inset-0 after:rounded-[22px]">{item.brand}</Link>
          </h3>
          <p className="mt-1 text-[14.5px] leading-snug text-soft">{item.generic}</p>
          <p className="mt-1 text-[14.5px] leading-snug text-soft">By {item.maker}</p>
          {item.rx && <div className="mt-1.5"><RxTag rx /></div>}
        </div>
      </div>
      <dl className="mt-auto grid grid-cols-[1.2fr_1fr_1.2fr] gap-2 pt-3.5 leading-tight">
        <div><dt className="text-[13px] text-soft">You pay (PTC)</dt><dd className="text-[22px] font-semibold text-brand">{money(item.ptc)}</dd></div>
        <div><dt className="text-[13px] text-soft">PTR</dt><dd className="font-semibold">{money(item.ptr)}</dd></div>
        <div><dt className="text-[13px] text-soft">Stock</dt><dd><StockLevel qty={item.qty} /></dd></div>
      </dl>
    </article>
  )
}
