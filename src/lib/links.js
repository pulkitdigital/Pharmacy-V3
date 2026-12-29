import site from '../data/site.json'

export const asset = (path) => import.meta.env.BASE_URL + path.replace(/^\//, '')
export const address = `${site.street}, ${site.city}, ${site.state} ${site.pin}`
export const telHref = `tel:${site.phone.replace(/\s/g, '')}`
export const waLink = (text = 'Hello, I want to check if a medicine is available.') =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`
export const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${site.name}, ${address}`)}`
