import { useState } from 'react'

export const readFilter = name => new URLSearchParams(window.location.search).get(name) ?? ''

// Changes the address without the router: Layout builds the page again and scrolls up on every visit the router sees.
export function saveFilter(name, value) {
  const params = new URLSearchParams(window.location.search)
  if (value) params.set(name, value)
  else params.delete(name)
  const search = params.toString()
  // Leaves out a #service, which would scroll away from the results.
  window.history.replaceState(window.history.state, '', window.location.pathname + (search && `?${search}`))
}

// Like useState, but the text is also in the address, so Back and a copied address show the same list.
export function useAddressFilter(name) {
  const [value, setValue] = useState(() => readFilter(name))
  return [value, next => { setValue(next); saveFilter(name, next) }]
}
