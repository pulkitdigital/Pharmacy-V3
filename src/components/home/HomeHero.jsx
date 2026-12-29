import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import site from '../../data/site.json'
import PageHero from '../PageHero.jsx'
import SearchPill from '../ui/SearchPill.jsx'

const popular = ['Paracetamol', 'Insulin', 'Pantoprazole', 'Oximeter']
const searchUrl = (query) => `/medicines${query ? `?q=${encodeURIComponent(query)}` : ''}`

export default function HomeHero() {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()
  return (
    <PageHero
      large
      title="Is your medicine in stock?"
      lead={`Search the shelves of ${site.name} before you walk to the counter. Open ${site.hours}.`}
      photos={['advice', 'hero', 'checking']}
    >
      <SearchPill value={query} onChange={setQuery} onSubmit={() => navigate(searchUrl(query.trim()))} label="Search medicine by brand or salt name" placeholder="Medicine or salt name" />
      <div className="mt-4.5 flex flex-wrap justify-center gap-2">
        {popular.map((name) => (
          <Link key={name} to={searchUrl(name)} className="rounded-full bg-tint px-4 py-2 text-[15px] font-medium hover:bg-tint-dark">{name}</Link>
        ))}
      </div>
    </PageHero>
  )
}
