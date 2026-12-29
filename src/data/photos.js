import { image } from '../lib/stock.js'

const alt = {
  hero: 'Pharmacist checking medicine stock',
  advice: 'Pharmacist giving advice',
  checking: 'Pharmacist picking medicine from the shelf',
  counter: 'Pharmacist working at the counter',
  tablets: 'Tablet strips',
  syrup: 'Syrup bottle',
  injections: 'Injection vial and syringe',
  iv: 'IV drip',
  devices: 'Pulse oximeter',
  firstaid: 'Gauze and cotton',
  nutrition: 'Supplement capsules',
}

export const photo = (name) => ({ src: image(name), alt: alt[name] ?? '' })
