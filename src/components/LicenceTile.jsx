import site from '../data/site.json'
import { address } from '../lib/links.js'
import Tile from './ui/Tile.jsx'

export default function LicenceTile({ title, full = false, className = '', children }) {
  const rows = [
    ['Form 20 licence', site.form20],
    ['Form 21 licence', site.form21],
    ['Licence holder', site.holder],
    ['Valid up to', site.valid],
  ]
  return (
    <Tile tone="brand" title={title} className={className}>
      <dl className="mt-1.5 mb-4.5 grid grid-cols-2 gap-x-5 gap-y-4">
        {rows.map(([label, value]) => (
          <div key={label}>
            <dt className="text-[#d5defb]">{label}</dt>
            <dd className="font-semibold wrap-anywhere sm:text-lg">{value}</dd>
          </div>
        ))}
        {full && (
          <div className="col-span-2">
            <dt className="text-[#d5defb]">Licensed premises</dt>
            <dd className="font-semibold sm:text-lg">{address}</dd>
          </div>
        )}
      </dl>
      {site.sampleNote && <p className="mb-4 text-sm text-[#d5defb]">{site.sampleNote}</p>}
      {children}
    </Tile>
  )
}
