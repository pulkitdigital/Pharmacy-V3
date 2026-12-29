import { useEffect, useState } from 'react'
import { indiaHour } from '../lib/duty.js'

// Current hour in India, refreshed every minute.
export function useIndiaHour() {
  const [hour, setHour] = useState(indiaHour)
  useEffect(() => {
    const timer = setInterval(() => setHour(indiaHour()), 60_000)
    return () => clearInterval(timer)
  }, [])
  return hour
}
