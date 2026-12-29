import site from '../../data/site.json'
import { useStock } from '../../context/StockContext.jsx'

// Shows children only when the stock list has loaded.
export default function StockStatus({ children }) {
  const { status } = useStock()
  if (status === 'loading') return <p role="status" className="py-10 text-lg text-soft">Loading the stock list…</p>
  if (status === 'error') {
    return <p role="alert" className="py-10 text-lg">The stock list could not be loaded. Call {site.phone} to check a medicine.</p>
  }
  return children
}
