import { Listbox, ListboxButton, ListboxOption, ListboxOptions } from '@headlessui/react'
import { Check, ChevronDown } from 'lucide-react'
import { useState } from 'react'
import { chooseLanguage, language, languages } from '../translate.js'

// A white button on small screens, and a see-through one on the blue bar of wide screens.
const button = 'language-button flex min-h-9 w-23 max-[30rem]:w-20 max-[30rem]:px-1.5 cursor-pointer items-center justify-between gap-1 rounded-md border border-solid border-[#8ca2b7] bg-white px-2 [font-family:inherit] text-[.82rem] text-text hover:border-brand '
  + 'min-[64.01rem]:min-h-7.5 min-[64.01rem]:w-26 min-[64.01rem]:rounded-full min-[64.01rem]:border-transparent min-[64.01rem]:bg-white/10 min-[64.01rem]:px-3 min-[64.01rem]:text-white min-[64.01rem]:hover:bg-white/20'

export default function Language() {
  const [value, setValue] = useState(language)
  return (
    <div className="notranslate relative" translate="no">
      <Listbox value={value} onChange={code => { if (chooseLanguage(code)) setValue(code) }}>
        <ListboxButton className={button} aria-label={`Language: ${languages.find(({ code }) => code === value)?.name}`}>
          <span className="truncate">{languages.find(({ code }) => code === value)?.name}</span>
          <ChevronDown className="flex-none transition-transform in-aria-expanded:rotate-180" size=".95rem" aria-hidden="true" />
        </ListboxButton>
        <ListboxOptions modal={false} transition className="absolute top-full right-0 z-20 m-0 mt-2 max-h-[calc(100dvh-8rem)] w-48 origin-top-right overflow-y-auto rounded-xl border border-solid border-line bg-white p-1.5 text-text shadow-xl transition duration-100 ease-out data-closed:scale-95 data-closed:opacity-0 focus:outline-none">
          {languages.map(({ code, name }) => (
            <ListboxOption key={code} value={code} lang={code} className="group flex min-h-9 cursor-pointer items-center justify-between gap-2 rounded-lg px-3 text-sm select-none data-focus:bg-surface data-focus:text-brand data-selected:font-semibold data-selected:text-brand">
              {name}
              <Check className="flex-none not-group-data-selected:hidden" size="1rem" aria-hidden="true" />
            </ListboxOption>
          ))}
        </ListboxOptions>
      </Listbox>
    </div>
  )
}
