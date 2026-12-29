import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { moreNav, tabNav } from '../../data/navigation.js'

const tab = 'grid min-h-13 content-center justify-items-center gap-0.5 text-[13px] font-medium'

export default function BottomTabs() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const inMore = moreNav.some(({ to }) => to === pathname)

  useEffect(() => setOpen(false), [pathname])

  return (
    <>
      {open && <button type="button" aria-label="Close menu" onClick={() => setOpen(false)} className="fixed inset-0 z-20 bg-ink/25 nav:hidden" />}
      <nav aria-label="Quick menu" className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-white px-1 pt-1.5 pb-[calc(6px+env(safe-area-inset-bottom))] nav:hidden print:hidden">
        {open && (
          <div id="more-menu" className="absolute inset-x-2 bottom-[calc(100%+8px)] grid grid-cols-2 gap-2 rounded-3xl border border-line bg-white p-3 shadow-2xl">
            {moreNav.map(({ to, label }) => (
              <NavLink key={to} to={to} onClick={() => setOpen(false)} className={({ isActive }) => `rounded-2xl bg-tint px-4 py-3.5 text-[15px] font-medium ${isActive ? 'text-brand' : ''}`}>{label}</NavLink>
            ))}
          </div>
        )}
        <div className="grid grid-cols-5">
          {tabNav.map(({ to, label, Icon }) => (
            <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => `${tab} ${isActive ? 'text-brand' : 'text-soft'}`}>
              <Icon aria-hidden="true" /> {label}
            </NavLink>
          ))}
          <button type="button" aria-expanded={open} aria-controls="more-menu" onClick={() => setOpen(!open)} className={`${tab} ${open || inMore ? 'text-brand' : 'text-soft'}`}>
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />} More
          </button>
        </div>
      </nav>
    </>
  )
}
