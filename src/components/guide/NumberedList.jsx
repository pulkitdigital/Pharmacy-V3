export default function NumberedList({ items }) {
  return (
    <ol className="grid gap-3">
      {items.map(({ title, text }, i) => (
        <li key={title} className="flex gap-3.5 leading-snug">
          <span className="grid size-8 flex-none place-items-center rounded-full bg-brand font-semibold text-white">{i + 1}</span>
          <p><b className="block">{title}</b><span className="text-soft">{text}</span></p>
        </li>
      ))}
    </ol>
  )
}
