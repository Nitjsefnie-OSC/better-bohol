// Moving and resizing with a mouse, finger or pen. The page changes only when the pointer is let go,
// so the browser never loses the thing being dragged.
import { useCallback, useEffect, useRef, useState } from 'react'
import { widgetOf } from '../../core/dashboard.js'

const EDGE = 80 // Close to the top or bottom of the window, the page scrolls along.

// Where a dragged widget would land: { key, side } of the widget next to the pointer.
function spotAt(grid, x, y) {
  let best = null
  for (const element of grid.children) {
    const box = element.getBoundingClientRect()
    const dx = Math.max(box.left - x, 0, x - box.right)
    const dy = Math.max(box.top - y, 0, y - box.bottom)
    const distance = Math.hypot(dx, dy)
    if (!best || distance < best.distance) best = { element, box, distance }
  }
  if (!best) return null
  const wide = best.box.width > grid.clientWidth * 0.9
  const after = wide ? y > best.box.top + best.box.height / 2 : x > best.box.left + best.box.width / 2
  return { key: best.element.dataset.key, side: after ? 'after' : 'before', wide }
}

// Runs until the pointer is let go. Escape, or the browser taking over, cancels.
function follow(event, { move, drop, end }) {
  const tools = new AbortController()
  const { signal } = tools
  const { pointerId } = event
  const finish = apply => { tools.abort(); if (apply) drop(); end() }
  const mine = work => next => next.pointerId === pointerId && work(next)
  window.addEventListener('pointermove', mine(move), { signal })
  window.addEventListener('pointerup', mine(() => finish(true)), { signal })
  window.addEventListener('pointercancel', mine(() => finish(false)), { signal })
  window.addEventListener('keydown', next => next.key === 'Escape' && finish(false), { signal })
  return () => finish(false)
}

export function useDrag({ grid, onMove, onWidth }) {
  const [drag, setDrag] = useState(null) // { key, spot }
  const chip = useRef(null) // The name that follows the pointer.
  const stop = useRef(null)
  const actions = useRef({})
  useEffect(() => { actions.current = { onMove, onWidth } })
  useEffect(() => () => stop.current?.(), [])

  const start = useCallback((event, key) => {
    if (event.button !== 0 || stop.current) return
    event.preventDefault()
    event.currentTarget.focus()
    const point = { x: event.clientX, y: event.clientY }
    let spot = null
    let frame = 0
    const update = () => {
      if (chip.current) chip.current.style.translate = `${point.x + 14}px ${point.y + 10}px`
      const next = spotAt(grid.current, point.x, point.y)
      if (next?.key === spot?.key && next?.side === spot?.side) return
      spot = next
      setDrag({ key, spot })
    }
    const scroll = () => {
      const speed = point.y < EDGE + 60 ? point.y - EDGE - 60 : point.y > window.innerHeight - EDGE ? point.y - window.innerHeight + EDGE : 0
      if (speed) { window.scrollBy(0, speed / 6); update() }
      frame = window.requestAnimationFrame(scroll)
    }
    setDrag({ key, spot })
    frame = window.requestAnimationFrame(() => { update(); scroll() })
    stop.current = follow(event, {
      move: next => { Object.assign(point, { x: next.clientX, y: next.clientY }); update() },
      drop: () => spot && spot.key !== key && actions.current.onMove(key, spot.key, spot.side),
      end: () => { window.cancelAnimationFrame(frame); stop.current = null; setDrag(null) },
    })
  }, [grid])

  // Snaps to the nearest width the widget allows.
  const resize = useCallback((event, key) => {
    if (event.button !== 0 || stop.current) return
    event.preventDefault()
    const { left } = event.currentTarget.closest('li').getBoundingClientRect()
    const column = grid.current.clientWidth / 12
    const { widths } = widgetOf(key)
    stop.current = follow(event, {
      move: next => {
        const wanted = (next.clientX - left) / column
        actions.current.onWidth(key, widths.reduce((best, width) => (Math.abs(width - wanted) < Math.abs(best - wanted) ? width : best)))
      },
      drop: () => {},
      end: () => { stop.current = null },
    })
  }, [grid])

  return { drag, chip, start, resize }
}
