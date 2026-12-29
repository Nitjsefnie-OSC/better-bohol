import { loginPath } from './site.js'

const afterSignIn = '/admin'

// The login page's address, remembering the page to open after signing in.
export const loginUrl = path => `${loginPath}?sysparm_url=${encodeURIComponent(path)}`

// Where to go after signing in: sysparm_url (or sysparm_uri) in the login page's address.
// Only pages on this site count, so a login link cannot send people to a fake one.
export function returnTo(search, origin) {
  const params = new URLSearchParams(search)
  const wanted = params.get('sysparm_url') || params.get('sysparm_uri')
  if (!wanted) return afterSignIn
  try {
    const url = new URL(wanted, origin)
    const path = url.pathname + url.search + url.hash
    // A path that starts with // would be read as another site.
    if (url.origin !== origin || path.startsWith('//') || [loginPath, '/login'].includes(url.pathname.replace(/\/+$/, ''))) return afterSignIn
    return path
  } catch {
    return afterSignIn
  }
}
