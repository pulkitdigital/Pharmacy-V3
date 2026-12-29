import { Link, NavLink } from 'react-router-dom'
import site from '../../data/site.json'
import { mainNav } from '../../data/navigation.js'
import { asset, waLink } from '../../lib/links.js'
import Button from '../ui/Button.jsx'

export default function Header() {
  return (
    <header className="sticky top-3 z-20 mx-auto mt-3 flex w-[min(1180px,100%-2rem)] items-center gap-2 rounded-full border border-line bg-white py-2 pr-2 pl-2.5 shadow-lg sm:pl-4 shadow-brand/10 print:hidden">
      <Link to="/" className="mr-auto flex min-w-0 items-center gap-2.5 text-[15px] leading-tight sm:text-[17px] font-semibold">
        <img src={asset('icon.svg')} alt="" className="size-10 sm:size-11" />
        {site.name}
      </Link>
      <nav aria-label="Main" className="hidden nav:flex">
        {mainNav.map(({ to, label }) => (
          <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => `rounded-full px-3.5 py-2.5 text-[15.5px] font-medium hover:bg-tint ${isActive ? 'bg-tint text-brand' : ''}`}>
            {label}
          </NavLink>
        ))}
      </nav>
      <Button href={waLink()} className="px-4! sm:px-6!">WhatsApp</Button>
    </header>
  )
}
