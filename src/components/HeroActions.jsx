import Button from './ui/Button.jsx'

// First action is the main one. Each item takes "to" or "href" and a label.
export default function HeroActions({ items }) {
  return (
    <div className="mt-6 flex flex-wrap justify-center gap-3">
      {items.map(({ label, ...link }, i) => (
        <Button key={label} variant={i === 0 ? 'solid' : 'soft'} {...link}>{label}</Button>
      ))}
    </div>
  )
}
