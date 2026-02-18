// src/hooks/useDebounce.ts
import { useEffect, useState } from 'react'

/**
 * useDebounce returns a debounced value that updates after the delay.
 */
export function useDebounce<T>(value: T, delay = 300) {
  const [debounced, setDebounced] = useState<T>(value)

  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(id)
  }, [value, delay])

  return debounced
}

export default useDebounce
