// The admin opens only for people signed in with Clerk. This does not protect real data: the
// backend must check each request. The people and roles inside are still the demo ones.
import { ClerkFailed } from '@clerk/react'
import { useEffect } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { loginUrl } from '../src/returnTo.js'
import { useSession as useClerkSession } from '../src/session.jsx'
import { useApi } from '../src/useApi.js'
import * as auth from './core/services/authService.js'
import { useSession } from './shared/hooks.js'

// The API adds the account to its database the first time this is asked.
function SaveAccount() {
  useApi('/api/me')
  return null
}

export default function ClerkGate({ children }) {
  const { isLoaded, isSignedIn } = useClerkSession()
  const demoUser = useSession()
  const { pathname, search } = useLocation()
  const login = <Navigate to={loginUrl(pathname + search)} replace />

  // The demo session follows the Clerk one.
  useEffect(() => {
    if (!isLoaded) return
    if (isSignedIn && !demoUser) auth.startDemo()
    if (!isSignedIn && demoUser) auth.signOut()
  }, [isLoaded, isSignedIn, demoUser])

  // The login page explains when Clerk cannot be reached.
  if (!isLoaded) return <><p role="status">Loading admin…</p><ClerkFailed>{login}</ClerkFailed></>
  if (!isSignedIn) return login
  return <><SaveAccount />{demoUser && children}</>
}
