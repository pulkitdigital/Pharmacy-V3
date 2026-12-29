import { asset } from './links.js'

export const LOW_STOCK = 15

export const CATEGORIES = [
  { name: 'Tablets', image: 'tablets' },
  { name: 'Syrups and ORS', image: 'syrup' },
  { name: 'Injections', image: 'injections' },
  { name: 'IV fluids', image: 'iv' },
  { name: 'Respiratory', image: 'respiratory' },
  { name: 'First aid and surgical', image: 'firstaid' },
  { name: 'Health devices', image: 'devices' },
  { name: 'Nutrition', image: 'nutrition' },
]

export const image = (name) => asset(`img/${name}.jpg`)

// Reference photo by product form. The optional 9th CSV column "Photo" overrides it.
function photoFor(brand, category, own) {
  if (own) return asset(own)
  if (/sachet/i.test(brand)) return image('sachet')
  if (/ointment|cream|gel/i.test(brand)) return image('ointment')
  if (/tablet/i.test(brand)) return image('tablets')
  if (/syringe/i.test(brand)) return image('injections')
  if (/cannula|IV set/i.test(brand)) return image('iv')
  return image(CATEGORIES.find((c) => c.name === category)?.image ?? 'tablets')
}

export const slugify = (text) =>
  text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

export const money = (value) => (Number.isFinite(value) ? `₹${value.toFixed(2)}` : 'Ask')

function parseCsv(text) {
  const rows = []
  let row = ['']
  let quoted = false
  const input = text.replace(/^\uFEFF/, '').replace(/\r/g, '')
  for (let i = 0; i < input.length; i++) {
    const char = input[i]
    if (quoted) {
      if (char !== '"') row[row.length - 1] += char
      else if (input[i + 1] === '"') {
        row[row.length - 1] += '"'
        i++
      } else quoted = false
    } else if (char === '"') quoted = true
    else if (char === ',') row.push('')
    else if (char === '\n') {
      rows.push(row)
      row = ['']
    } else row[row.length - 1] += char
  }
  rows.push(row)
  return rows.map((r) => r.map((cell) => cell.trim())).filter((r) => r.some(Boolean))
}

// Accepts 2026-12-28, 28-12-2026 and 28/12/2026 (Excel often changes the format).
function parseDate(text = '') {
  const parts = text.split(/[-/]/).map(Number)
  const [year, month, day] = parts[0] > 31 ? parts : [parts[2], parts[1], parts[0]]
  return year && month && day ? new Date(year, month - 1, day) : null
}

const number = (text) => (text === '' ? NaN : Number(text))

// Row 1: Updated,<date>   Row 2: column names   Row 3 onwards: medicines
export function parseStock(text) {
  const rows = parseCsv(text)
  if (rows[0]?.[0]?.toLowerCase() !== 'updated') throw new Error('stock.csv must start with "Updated,<date>"')
  const items = rows
    .slice(2)
    .filter((r) => r.length >= 8 && r[0])
    .map(([brand, generic, maker, ptr, ptc, qty, rx, category, photo]) => ({
      slug: slugify(brand),
      brand,
      generic,
      maker,
      ptr: number(ptr),
      ptc: number(ptc),
      qty: Number(qty) || 0,
      rx: /^y/i.test(rx),
      category,
      photo: photoFor(brand, category, photo),
    }))
  const date = parseDate(rows[0][1])
  const updated = date
    ? date.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })
    : ''
  return { items, updated }
}

export const matches = (item, query) =>
  `${item.brand} ${item.generic} ${item.maker}`.toLowerCase().includes(query.trim().toLowerCase())

export function sortItems(items, order) {
  if (order === 'name') return [...items].sort((a, b) => a.brand.localeCompare(b.brand))
  if (order === 'price') return [...items].sort((a, b) => a.ptc - b.ptc)
  return items
}
