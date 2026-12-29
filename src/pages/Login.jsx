import { ClerkFailed, ClerkLoading, SignIn } from '@clerk/react'
import { ArrowLeft } from 'lucide-react'
import { Link, Navigate, useLocation } from 'react-router-dom'
// "Bohol's Chocolate Hills" by Rogel Tura, CC0, from Wikimedia Commons.
import photo from '../assets/chocolate-hills-1920.webp'
import smallPhoto from '../assets/chocolate-hills-960.webp'
import logo from '../assets/logo.webp'
import { returnTo } from '../returnTo.js'
import { signInAvailable, useSession } from '../session.jsx'
import { site } from '../site.js'

// Shown in place of Clerk's form when there is no form to show.
function Message({ children, ...props }) {
  return (
    <div className="login-message" {...props}>
      <img src={logo} alt={site.name} width="1200" height="199" />
      {children}
    </div>
  )
}

// A page of its own, without the site's header and footer. The form is Clerk's, and so are
// its choices: turn on passwords, Google and so on in the Clerk dashboard.
export default function Login() {
  const { isSignedIn } = useSession()
  const { search } = useLocation()
  const next = returnTo(search, window.location.origin)
  if (isSignedIn) return <Navigate to={next} replace />
  return (
    <main className="login-page">
      <title>{`Login | ${site.name}`}</title>
      <meta name="robots" content="noindex" />
      <Link className="login-back" to="/"><ArrowLeft size="1rem" aria-hidden="true" />Back to {site.name}</Link>
      <img className="login-photo" src={photo} srcSet={`${smallPhoto} 960w, ${photo} 1920w`} sizes="100vw" alt="" />
      {!signInAvailable && <Message role="status"><p>Sign-in is not available right now. You can use the rest of the site without an account.</p></Message>}
      {signInAvailable && (
        <>
          <ClerkLoading><Message role="status"><p>Loading…</p></Message></ClerkLoading>
          <ClerkFailed>
            <Message role="alert">
              <p>We could not connect to the sign-in service. Please try again in a few minutes. You can use the rest of the site without an account.</p>
              <button type="button" className="button" onClick={() => window.location.reload()}>Try again</button>
            </Message>
          </ClerkFailed>
          {/* Also signs people up. Without these addresses Clerk sends them to the one in its dashboard. */}
          <SignIn
            routing="hash"
            withSignUp
            forceRedirectUrl={next}
            signUpForceRedirectUrl={next}
            appearance={{ options: { logoImageUrl: logo, logoPlacement: 'inside', logoLinkUrl: '/' } }}
          />
        </>
      )}
    </main>
  )
}
