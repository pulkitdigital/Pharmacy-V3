import { Link } from 'react-router-dom'
import site from '../../data/site.json'
import { footerNav } from '../../data/navigation.js'
import { useStock } from '../../context/StockContext.jsx'
import { address } from '../../lib/links.js'

export default function Footer() {
  const { updated } = useStock()
  return (
    <footer className="rounded-t-[36px] bg-brand-dark text-[15px] text-[#dbe3fc] print:hidden">
      <div className="mx-auto grid w-[min(1180px,100%-2rem)] grid-cols-2 gap-7 pt-11 pb-7 md:grid-cols-[1.6fr_1fr_1fr]">
        <div className="col-span-2 md:col-span-1">
          <b className="text-lg text-white">{site.name}</b>
          <p>{address}</p>
          <p>Form 20: {site.form20}</p>
          <p>Form 21: {site.form21}</p>
          <p>{site.phone}</p>
        </div>
        {footerNav.map((links, i) => (
          <ul key={i}>
            {links.map(({ to, label }) => (
              <li key={to}><Link to={to} className="block py-1.5 hover:text-white hover:underline">{label}</Link></li>
            ))}
          </ul>
        ))}
        <p className="col-span-full border-t border-[#4660bd] pt-4">
          {updated && `Stock updated ${updated}. `}Prices are for information and may change with new stock.
        </p>
      </div>
    </footer>
  )
}
