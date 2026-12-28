import AuthForm from '../components/AuthForm.jsx'
import { site } from '../site.js'

// The header's button opens the same form in a window. This page is for people who come by its address.
export default function Login() {
  return (
    <>
      <title>{`Login | ${site.name}`}</title>
      <meta name="robots" content="noindex" />
      <div className="mx-auto max-w-md rounded-3xl border border-solid border-line bg-white p-6 sm:p-9">
        <AuthForm heading="h1" />
      </div>
    </>
  )
}
