// The widgets this person may add and does not have yet.
import { Plus } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { REGISTRY } from './registry.js'

export default function WidgetLibrary({ widgets, add, close }) {
  const ref = useRef(null)
  const done = useRef(null)
  const [message, setMessage] = useState('')
  useEffect(() => { ref.current.showModal() }, [])

  function choose(widget) {
    add(widget.key)
    setMessage(`${widget.name} added at the end`)
    done.current.focus() // The button that was pressed is gone.
  }

  return (
    <dialog ref={ref} className="adm dialog library" aria-labelledby="library-title" onClose={close}>
      <h2 id="library-title">Add widgets</h2>
      <p className="help" role="status">{message || (widgets.length ? 'You see only widgets that fit your access.' : '')}</p>
      {widgets.length === 0 && <p>All widgets are on the dashboard. A hidden one can be shown again with its eye button.</p>}
      <ul className="rows">
        {widgets.map(widget => {
          const { icon: Icon } = REGISTRY[widget.key]
          return (
            <li key={widget.key}>
              <Icon size={20} aria-hidden="true" />
              <span><strong>{widget.name}</strong><span className="help">{widget.about}</span></span>
              <button type="button" className="btn" onClick={() => choose(widget)}><Plus size={16} aria-hidden="true" />Add<span className="visually-hidden"> {widget.name}</span></button>
            </li>
          )
        })}
      </ul>
      <div className="dialog-actions"><button ref={done} type="button" className="btn primary" onClick={() => ref.current.close()}>Done</button></div>
    </dialog>
  )
}
