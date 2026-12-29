import { createContext, useContext, useEffect, useState } from 'react'
import { asset } from '../lib/links.js'
import { parseStock } from '../lib/stock.js'

const StockContext = createContext(null)

// Reads public/data/stock.csv in the browser, so a new CSV goes live without a rebuild.
export function StockProvider({ children }) {
  const [stock, setStock] = useState({ items: [], updated: '', status: 'loading' })

  useEffect(() => {
    const controller = new AbortController()
    fetch(asset('data/stock.csv'), { cache: 'no-cache', signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`stock.csv returned ${res.status}`)
        return res.text()
      })
      .then((text) => setStock({ ...parseStock(text), status: 'ready' }))
      .catch((error) => {
        if (error.name === 'AbortError') return
        console.error(error)
        setStock({ items: [], updated: '', status: 'error' })
      })
    return () => controller.abort()
  }, [])

  return <StockContext.Provider value={stock}>{children}</StockContext.Provider>
}

export const useStock = () => useContext(StockContext)
