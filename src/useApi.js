import { useEffect, useState } from 'react'

// Results are kept until the page is reloaded, so Back shows them at once
// and returns to the same place. They are still refreshed each time.
const cache = new Map()

// const { data, code, loading } = useApi('/api/news')
// code is the HTTP error code, or 'offline' when there is no connection.
export function useApi(url) {
  const [state, setState] = useState({ url: null })

  useEffect(() => {
    const controller = new AbortController()
    async function load() {
      let response
      try {
        response = await fetch(url, { signal: controller.signal })
      } catch {
        if (!controller.signal.aborted && !cache.has(url)) setState({ url, code: 'offline' })
        return
      }
      const body = response.ok && await response.json().catch(() => null)
      if (controller.signal.aborted) return
      if (body) cache.set(url, body)
      else cache.delete(url)
      // A successful answer that cannot be read is a server problem.
      setState(body ? { url, data: body } : { url, code: response.ok ? 502 : response.status })
    }
    load()
    return () => controller.abort()
  }, [url])

  // A result for an earlier address counts as still loading.
  if (state.url === url) return { ...state, loading: false }
  return cache.has(url) ? { data: cache.get(url), loading: false } : { loading: true }
}
