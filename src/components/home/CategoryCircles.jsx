import { Link } from 'react-router-dom'
import { CATEGORIES, image } from '../../lib/stock.js'
import Heading from '../ui/Heading.jsx'

export default function CategoryCircles() {
  return (
    <section className="mx-auto w-[min(1180px,100%-2rem)]">
      <Heading>Browse the shelves</Heading>
      <div className="grid grid-cols-4 gap-4 lg:grid-cols-8">
        {CATEGORIES.map(({ name, image: file }) => (
          <Link key={name} to={`/medicines?category=${encodeURIComponent(name)}`} className="group text-center text-[15px] leading-tight font-medium">
            <img src={image(file)} alt="" loading="lazy" className={`mb-2.5 aspect-square w-full rounded-full border-4 border-tint object-cover group-hover:border-brand ${file === 'nutrition' ? 'object-[18%_50%]' : ''}`} />
            {name}
          </Link>
        ))}
      </div>
    </section>
  )
}
