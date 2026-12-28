import { X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { mayShow, pauseUpdates, stopUpdates } from '../updatesMemory.js'
import SubscribeForm from './SubscribeForm.jsx'

const randomDelay = () => (15 + Math.random() * 30) * 1000 // 15 to 45 seconds

// Not while the visitor is typing, is in another tab, or is on a page where it would be in the way.
const badMoment = () => document.hidden
  || document.activeElement?.matches('input, textarea, select')
  || /^\/(legal|login|contact)\b/.test(window.location.pathname)

// Appears once at a random moment, then not again for 30 days.
export default function UpdatesPopup() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    let timer
    const wait = () => { timer = setTimeout(tryToOpen, randomDelay()) }
    function tryToOpen() {
      if (!mayShow()) return
      if (badMoment()) wait()
      else if (pauseUpdates()) setOpen(true) // Stays closed if the browser cannot remember it.
    }
    if (mayShow()) wait()
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (!open) return
    const closeOnEscape = event => { if (event.key === 'Escape') setOpen(false) }
    document.addEventListener('keydown', closeOnEscape)
    return () => document.removeEventListener('keydown', closeOnEscape)
  }, [open])

  if (!open) return null
  return (
    <div className="updates-popup" role="dialog" aria-labelledby="popup-title" aria-describedby="popup-note">
      <button type="button" className="popup-close" aria-label="Close" onClick={() => setOpen(false)}>
        <X size="1.25rem" aria-hidden="true" />
      </button>
      <h2 id="popup-title">Want to hear what’s happening in Bohol?</h2>
      <p id="popup-note">Email updates are not open yet. For now, read the <Link to="/news" onClick={() => setOpen(false)}>latest news</Link>.</p>
      <SubscribeForm labelledBy="popup-title" describedBy="popup-note" />
      <button type="button" className="popup-stop" onClick={() => { stopUpdates(); setOpen(false) }}>Don’t show this again</button>
    </div>
  )
}
