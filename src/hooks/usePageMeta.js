import { useEffect } from 'react'
import site from '../data/site.json'

export function usePageMeta(title, description) {
  useEffect(() => {
    document.title = title ? `${title} | ${site.name}` : `${site.name}, ${site.city}: stock, prices and licence`
    if (description) document.querySelector('meta[name="description"]')?.setAttribute('content', description)
  }, [title, description])
}
