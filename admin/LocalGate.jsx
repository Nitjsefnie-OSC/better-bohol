// Used when the site was built without a Clerk key. Developers can then open the admin on their own
// computer without an account. Everywhere else it stays closed, and the login page says why.
import { useEffect } from 'react'
import { Navigate } from 'react-router-dom'
import { loginPath } from '../src/site.js'
import { ROLES } from './core/constants.js'
import { startSession } from './core/services/authService.js'
import { useSession } from './shared/hooks.js'

// To work on the content screens, start with VITE_LOCAL_ROLE=editor in .env.
const role = Object.hasOwn(ROLES, import.meta.env.VITE_LOCAL_ROLE || '') ? import.meta.env.VITE_LOCAL_ROLE : 'superadmin'
const developer = { role, id: 'local-developer', name: 'Local Developer', email: 'developer@example.com', twoStep: true }

export default function LocalGate({ children }) {
  const user = useSession()
  useEffect(() => { if (import.meta.env.DEV) startSession(developer) }, [])
  if (!import.meta.env.DEV) return <Navigate to={loginPath} replace />
  return user && children
}
