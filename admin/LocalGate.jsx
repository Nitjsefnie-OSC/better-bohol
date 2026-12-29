// Used when the site was built without a Clerk key. Developers can then open the admin on their own
// computer without an account. Everywhere else it stays closed, and the login page says why.
import { useEffect } from 'react'
import { Navigate } from 'react-router-dom'
import { loginPath } from '../src/site.js'
import { startSession } from './core/services/authService.js'
import { useSession } from './shared/hooks.js'

const developer = { id: 'local-developer', name: 'Local Developer', email: 'developer@example.com', twoStep: true }

export default function LocalGate({ children }) {
  const user = useSession()
  useEffect(() => { if (import.meta.env.DEV) startSession(developer) }, [])
  if (!import.meta.env.DEV) return <Navigate to={loginPath} replace />
  return user && children
}
