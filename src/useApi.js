import { useEffect, useState } from 'react'

// Results are kept until the page is reloaded, so Back shows them at once
// and returns to the same place. They are still refreshed each time.
const cache = new Map()

// const { data, error, loading } = useApi('/api/news')
export function useApi(url) {
  const [state, setState] = useState({ url: null })

  useEffect(() => {
    const controller = new AbortController()
    fetch(url, { signal: controller.signal })
      .then(async response => {
        const body = await response.json().catch(() => ({}))
        if (!response.ok) throw new Error(body.error || 'This information is not available right now.')
        cache.set(url, body)
        setState({ url, data: body })
      })
      .catch(error => {
        if (controller.signal.aborted) return
        // fetch reports a lost connection as a TypeError with technical text.
        const offline = error instanceof TypeError
        if (offline && cache.has(url)) return
        setState({ url, error: offline ? 'Could not connect. Check your internet connection and try again.' : error.message })
      })
    return () => controller.abort()
  }, [url])

  // A result for an earlier address counts as still loading.
  if (state.url === url) return { ...state, loading: false }
  return cache.has(url) ? { data: cache.get(url), loading: false } : { loading: true }
}
