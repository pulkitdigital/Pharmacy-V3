import { storageZones } from '../../data/guides.js'

export default function StoragePanel() {
  return (
    <>
      <div className="grid gap-3.5 md:grid-cols-3">
        {storageZones.map(({ range, place, color, text }) => (
          <div key={place} className="rounded-[22px] bg-white p-5.5">
            <span className="mb-4.5 block h-3 rounded-full" style={{ background: color }} />
            <p className="mb-2 text-[28px] leading-tight font-semibold">{range}</p>
            <h3 className="text-[19px]">{place}</h3>
            <p className="mt-1.5 text-soft">{text}</p>
          </div>
        ))}
      </div>
      <p className="mt-4 text-sm text-soft">Always follow the storage line printed on your own pack.</p>
    </>
  )
}
