import site from '../../data/site.json'
import { stripPoints } from '../../data/guides.js'
import MedicineStrip from '../MedicineStrip.jsx'
import NumberedList from './NumberedList.jsx'

export default function StripPanel() {
  return (
    <>
      <div className="grid items-center gap-6 md:grid-cols-[1.1fr_1fr] md:gap-12">
        <MedicineStrip />
        <NumberedList items={stripPoints} />
      </div>
      {site.sampleNote && <p className="mt-4 text-sm text-soft">Sample strip. Brand, batch and price are made up.</p>}
    </>
  )
}
