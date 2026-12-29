export default function RxTag({ rx, large = false }) {
  const size = large ? 'rounded-2xl px-3.5 py-1 text-[15px]' : 'rounded-lg px-2.5 text-[13px]'
  return (
    <span className={`inline-block font-semibold ${size} ${rx ? 'bg-peach text-coral' : 'bg-[#d9f3e8] text-ok'}`}>
      {rx ? 'Prescription needed' : 'No prescription needed'}
    </span>
  )
}
