import Button from './Button.jsx'

export default function SearchPill({ value, onChange, onSubmit, label, placeholder }) {
  function submit(e) {
    e.preventDefault()
    onSubmit?.()
  }
  return (
    <form role="search" onSubmit={submit} className="mx-auto mt-7 flex max-w-[680px] items-center gap-2 rounded-full border-2 border-brand bg-white py-1.5 pr-1.5 pl-4 shadow-xl shadow-brand/15 focus-within:ring-4 focus-within:ring-brand/20 sm:pl-5.5">
      <input type="search" value={value} onChange={(e) => onChange(e.target.value)} aria-label={label} placeholder={placeholder} className="h-12.5 min-w-0 flex-1 bg-transparent text-[17px] outline-none placeholder:text-[#66708f]" />
      <Button className="px-4.5! sm:px-6!">Search</Button>
    </form>
  )
}
