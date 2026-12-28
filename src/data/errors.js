// The text for each error page. "retry" adds a Try again button.
const errors = {
  400: { title: 'Bad request', text: 'The address or the information sent was not valid. Check it and try again.' },
  401: { title: 'Sign-in required', text: 'You need to sign in to see this page.' },
  403: { title: 'Access denied', text: 'You do not have permission to see this page.' },
  404: { title: 'Page not found', text: 'The address may be wrong, or the page may have moved.' },
  408: { title: 'Request timed out', text: 'Your connection took too long. Try again.', retry: true },
  410: { title: 'Page removed', text: 'This page has been removed and is no longer available.' },
  429: { title: 'Too many requests', text: 'Please wait a minute, then try again.', retry: true },
  500: { title: 'Something went wrong', text: 'The problem is on our side. Try again in a few minutes.', retry: true },
  502: { title: 'Service not responding', text: 'A service we rely on gave an invalid answer. Try again in a few minutes.', retry: true },
  503: { title: 'Temporarily unavailable', text: 'This part of the site is not available right now. Try again in a few minutes.', retry: true },
  504: { title: 'Service took too long', text: 'A service we rely on did not answer in time. Try again in a few minutes.', retry: true },
  offline: { title: 'No connection', text: 'Check your internet connection and try again.', retry: true },
}

// Any other code uses the closest general message.
export const errorFor = code => errors[code] ?? (code >= 400 && code < 500 ? errors[400] : errors[500])
