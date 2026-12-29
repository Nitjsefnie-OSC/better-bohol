// One widget: its title, its content, and the controls to change it while editing.
// Each loads and fails alone, so one broken widget never takes the dashboard down.
import { ArrowLeftRight, Eye, EyeOff, GripVertical, Settings2, X } from 'lucide-react'
import { Component, memo, Suspense } from 'react'
import { widgetOf, WIDTHS } from '../../core/dashboard.js'
import { getWidgetData } from '../../core/services/dashboardService.js'
import { useQuery } from '../../shared/hooks.js'
import { Badge } from '../../shared/ui.jsx'
import { REGISTRY } from './registry.js'

const Waiting = () => <div className="skeleton"><span className="visually-hidden">Loading…</span><i /><i /><i /></div>

const Problem = ({ message, retry }) => (
  <div>
    <p>{message}</p>
    <button type="button" className="btn" onClick={retry}>Try again</button>
  </div>
)

class Boundary extends Component {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    if (this.state.failed) return <Problem message="This widget stopped working. The rest of your dashboard is fine." retry={() => this.setState({ failed: false })} />
    return this.props.children
  }
}

function Content({ widgetKey, settings }) {
  const { loading, data, error, retry } = useQuery(() => getWidgetData(widgetKey, settings), [widgetKey, settings])
  const { Body, empty } = REGISTRY[widgetKey]
  if (loading) return <Waiting />
  if (error) return <Problem message={`This could not be loaded. ${error.message}`} retry={retry} />
  return <Body data={data} settings={settings} empty={empty} />
}

function Controls({ item, widget, name, options, on }) {
  return (
    <div className="widget-controls">
      <label className="widget-width">
        <ArrowLeftRight size={16} aria-hidden="true" /><span className="visually-hidden">Width of {name}</span>
        <select value={item.width} onChange={event => on.width(item.key, Number(event.target.value))}>
          {widget.widths.map(width => <option key={width} value={width}>{WIDTHS[width]}</option>)}
        </select>
      </label>
      {options.length > 0 && <button type="button" className="icon-btn" aria-label={`Settings of ${name}`} title="Settings" onClick={() => on.settings(item)}><Settings2 size={18} aria-hidden="true" /></button>}
      <button type="button" className="icon-btn" aria-label={`${item.hidden ? 'Show' : 'Hide'} ${name}`} title={item.hidden ? 'Show' : 'Hide'} onClick={() => on.hide(item.key)}>
        {item.hidden ? <EyeOff size={18} aria-hidden="true" /> : <Eye size={18} aria-hidden="true" />}
      </button>
      <button type="button" className="icon-btn" aria-label={`Remove ${name}`} title="Remove" onClick={() => on.remove(item.key)}><X size={18} aria-hidden="true" /></button>
    </div>
  )
}

// on: the changes, while editing. options: settings with a real choice. live: false shows what the widget is, without data.
export default memo(function Widget({ item, on, options, live = true, dragged, drop }) {
  const widget = widgetOf(item.key)
  const { name } = widget
  const { icon: Icon } = REGISTRY[item.key]
  const id = `widget-${item.key}`
  return (
    <li data-key={item.key} data-width={item.width} data-hidden={item.hidden || undefined} data-dragged={dragged || undefined} data-drop={drop || undefined}>
      <section className="card widget" aria-labelledby={id}>
        <div className="widget-head">
          {on && (
            <button type="button" className="icon-btn widget-handle" aria-label={`Move ${name}`} aria-describedby="move-help" title="Drag to move"
              onPointerDown={event => on.drag(event, item.key)} onKeyDown={event => on.keys(event, item.key)}>
              <GripVertical size={18} aria-hidden="true" />
            </button>
          )}
          <h2 id={id}><Icon size={18} aria-hidden="true" />{name}</h2>
          {item.hidden && <Badge>Hidden</Badge>}
          {on && <Controls item={item} widget={widget} name={name} options={options} on={on} />}
        </div>
        <div className="widget-body" inert={Boolean(on)}>
          {live ? <Boundary><Suspense fallback={<Waiting />}><Content widgetKey={item.key} settings={item.settings} /></Suspense></Boundary> : <p>{widget.about}</p>}
        </div>
        {on && widget.widths.length > 1 && <span className="widget-edge" aria-hidden="true" title="Drag to resize" onPointerDown={event => on.resize(event, item.key)} />}
      </section>
    </li>
  )
})
