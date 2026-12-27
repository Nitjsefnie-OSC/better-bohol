import { useEffect, useState } from 'react'

// const { data, error, loading } = useApi('/api/news')
export function useApi(url) {
  const [state, setState] = useState({ url: null })

  useEffect(() => {
    const controller = new AbortController()
    fetch(url, { signal: controller.signal })
      .then(async response => {
        const body = await response.json().catch(() => ({}))
        if (!response.ok) throw new Error(body.error || 'This information is not available right now.')
        setState({ url, data: body })
      })
      .catch(error => {
        if (!controller.signal.aborted) setState({ url, error: error.message })
      })
    return () => controller.abort()
  }, [url])

  // A result for an earlier address counts as still loading.
  return state.url === url ? { ...state, loading: false } : { loading: true }
}
