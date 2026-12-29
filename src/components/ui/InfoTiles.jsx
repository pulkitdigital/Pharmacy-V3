import Tile from './Tile.jsx'

export default function InfoTiles({ items, columns = 'sm:grid-cols-2' }) {
  return (
    <div className={`grid gap-4 ${columns}`}>
      {items.map(({ title, text }) => (
        <Tile key={title} title={title}><p className="text-soft">{text}</p></Tile>
      ))}
    </div>
  )
}
