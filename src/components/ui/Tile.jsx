const tones = { tint: 'bg-tint', brand: 'bg-brand text-white', peach: 'bg-peach' }

export default function Tile({ tone = 'tint', title, className = '', children }) {
  return (
    <div className={`flex flex-col rounded-3xl p-5.5 sm:p-6.5 ${tones[tone]} ${className}`}>
      {title && <h3 className="mb-2.5 text-[19px]">{title}</h3>}
      {children}
    </div>
  )
}
