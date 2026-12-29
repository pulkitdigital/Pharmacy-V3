import site from '../data/site.json'
import { asset } from '../lib/links.js'
import { isOnDuty } from '../lib/duty.js'
import { useIndiaHour } from '../hooks/useIndiaHour.js'

const initials = (name) => name.split(' ').map((w) => w[0]).join('').slice(0, 2)

function PharmacistCard({ person, onDuty, large }) {
  const { name, role, reg, shift, photo } = person
  const size = large ? 'size-18 text-[22px]' : 'size-13'
  return (
    <article className={`flex items-center gap-3.5 rounded-[18px] leading-snug ${large ? 'bg-tint p-4.5' : 'bg-white px-3.5 py-2.5'} ${onDuty ? 'ring-2 ring-ok' : ''}`}>
      {photo ? (
        <img src={asset(photo)} alt={name} className={`${size} flex-none rounded-full object-cover`} />
      ) : (
        <span aria-hidden="true" className={`${size} grid flex-none place-items-center rounded-full bg-[#d6e0fa] font-semibold text-brand`}>{initials(name)}</span>
      )}
      <div>
        <b>{name}</b>
        {onDuty && <span className="ml-2 inline-block rounded-xl bg-[#d9f3e8] px-2.5 text-sm font-semibold whitespace-nowrap text-ok">On duty now</span>}
        <p className="text-sm text-soft">{role}, {reg}</p>
        <p className="text-sm text-soft">{shift}</p>
      </div>
    </article>
  )
}

export default function PharmacistList({ large = false }) {
  const hour = useIndiaHour()
  return (
    <div className={large ? 'grid gap-4 sm:grid-cols-2 lg:grid-cols-3' : 'grid gap-2.5'}>
      {site.pharmacists.map((person) => (
        <PharmacistCard key={person.reg} person={person} large={large} onDuty={isOnDuty(person.shift, hour)} />
      ))}
    </div>
  )
}
