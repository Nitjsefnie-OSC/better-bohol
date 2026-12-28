import { Combobox, ComboboxInput, ComboboxOption, ComboboxOptions, Dialog, DialogBackdrop, DialogPanel } from '@headlessui/react'
import { ArrowRight, FileText, Newspaper, Search, SearchX, X } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { popular, resultsPage, search } from '../search.js'
import { useApi } from '../useApi.js'

const shown = 6

// The box looks like the search form, and opens the search window.
export default function SearchDialog() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  return (
    <>
      <button type="button" className="search-form search-open" aria-haspopup="dialog" onClick={() => setOpen(true)}>
        <Search size="1.25rem" aria-hidden="true" />
        <span className="search-hint">Search pages, services and news</span>
        <span className="search-submit">Search <ArrowRight size="1rem" aria-hidden="true" /></span>
      </button>

      <Dialog open={open} onClose={close} aria-label="Search" className="relative z-50">
        <DialogBackdrop transition className="fixed inset-0 bg-brand-dark/60 backdrop-blur-sm transition-opacity duration-200 data-closed:opacity-0 motion-reduce:transition-none" />
        <div className="fixed inset-0 overflow-y-auto p-4 pt-[max(1rem,10dvh)] max-md:pt-4">
          <DialogPanel transition className="mx-auto max-w-2xl overflow-hidden rounded-2xl bg-white text-text shadow-2xl [zoom:var(--zoom,1)] transition duration-200 ease-out data-closed:-translate-y-3 data-closed:scale-97 data-closed:opacity-0 motion-reduce:transition-none">
            {/* Otherwise the first Escape only clears the marked result. */}
            <div onKeyDownCapture={event => { if (event.key === 'Escape') { event.stopPropagation(); close() } }}>
              <Finder close={close} />
            </div>
          </DialogPanel>
        </div>
      </Dialog>
    </>
  )
}

function Finder({ close }) {
  const navigate = useNavigate()
  const [text, setText] = useState('')
  const { data, loading } = useApi('/api/news')
  const query = text.trim()
  const results = search(query, data)
  const items = query ? results.slice(0, shown) : popular

  const go = to => {
    if (!to) return
    close()
    navigate(to)
  }

  return (
    <Combobox onChange={go}>
      <div className="flex items-center gap-3 border-0 border-b border-solid border-line px-5">
        <Search className="flex-none text-brand" size="1.35rem" aria-hidden="true" />
        <ComboboxInput autoFocus autoComplete="off" className="min-h-16 min-w-0 flex-1 border-0 bg-transparent p-0 [font-family:inherit] text-lg text-text outline-none placeholder:text-muted" aria-label="Search pages, services and news" placeholder="What are you looking for?" value={text} onChange={event => setText(event.target.value)} />
        <button type="button" className="-mr-2 grid size-11 flex-none cursor-pointer place-items-center rounded-full border-0 bg-transparent text-muted hover:bg-surface hover:text-brand-dark" aria-label="Close" onClick={close}><X size="1.25rem" aria-hidden="true" /></button>
      </div>

      {items.length > 0 && (
        <ComboboxOptions static modal={false} className="m-0 max-h-[min(30rem,60dvh)] list-none overflow-y-auto p-2.5 outline-none">
          <p className="m-0 px-3 pt-1.5 pb-2 text-xs font-semibold tracking-wide text-muted uppercase" role="presentation">{query ? 'Results' : 'Popular'}</p>
          {items.map(item => <Result key={item.to} item={item} />)}
          {results.length > shown && (
            <ComboboxOption value={resultsPage(query)} className="mt-1 flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-xl text-sm font-semibold text-brand data-focus:bg-surface">
              See all {results.length} results <ArrowRight size="1rem" aria-hidden="true" />
            </ComboboxOption>
          )}
        </ComboboxOptions>
      )}

      {/* Keeps what people type away from the translation service. */}
      <p role="status" className="visually-hidden notranslate" translate="no">{query && !(loading && results.length === 0) ? `${results.length} ${results.length === 1 ? 'result' : 'results'}` : ''}</p>
      {query && results.length === 0 && (
        <div className="px-6 py-12 text-center">
          <SearchX className="text-muted" size="2.25rem" strokeWidth={1.5} aria-hidden="true" />
          <p className="notranslate mt-3 mb-1 font-semibold [overflow-wrap:anywhere] text-brand-dark" translate="no">{loading ? 'Searching…' : `No results for “${query}”`}</p>
          {!loading && <p className="m-0 text-sm text-muted">Try fewer or different words.</p>}
        </div>
      )}

      <div className="flex gap-5 border-0 border-t border-solid border-line bg-surface px-5 py-3 text-xs text-muted max-md:hidden" aria-hidden="true">
        {[['↑ ↓', 'to move'], ['Enter', 'to open'], ['Esc', 'to close']].map(([key, action]) => (
          <span key={key}><kbd className="mr-1.5 rounded-md border border-solid border-line bg-white px-1.5 py-0.5 [font-family:inherit] font-semibold text-brand-dark">{key}</kbd>{action}</span>
        ))}
      </div>
    </Combobox>
  )
}

function Result({ item }) {
  const Icon = item.icon ?? (item.type === 'News' ? Newspaper : FileText)
  return (
    <ComboboxOption value={item.to} className="group flex cursor-pointer items-center gap-3.5 rounded-xl px-3 py-2.5 data-focus:bg-surface">
      <span className="grid size-10 flex-none place-items-center rounded-lg bg-surface text-brand group-data-focus:bg-brand group-data-focus:text-white"><Icon size="1.2rem" aria-hidden="true" /></span>
      <span className="min-w-0 flex-1">
        <span className="block truncate font-semibold text-brand-dark">{item.label}</span>
        {item.text && <span className="block truncate text-sm text-muted">{item.text}</span>}
      </span>
      <span className="flex-none text-xs text-muted max-sm:hidden">{item.type}</span>
      <ArrowRight className="flex-none text-brand opacity-0 group-data-focus:opacity-100" size="1rem" aria-hidden="true" />
    </ComboboxOption>
  )
}
