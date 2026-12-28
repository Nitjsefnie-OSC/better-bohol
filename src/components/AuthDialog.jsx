import { Dialog, DialogBackdrop, DialogPanel } from '@headlessui/react'
import { X } from 'lucide-react'
import photo from '../assets/chocolate-hills-960.webp'
import { site } from '../site.js'
import AuthForm from './AuthForm.jsx'

export default function AuthDialog({ open, onClose }) {
  return (
    <Dialog open={open} onClose={onClose} aria-label="Login" className="relative z-50">
      <DialogBackdrop transition className="fixed inset-0 bg-brand-dark/60 backdrop-blur-sm transition-opacity duration-200 data-closed:opacity-0 motion-reduce:transition-none" />
      <div className="fixed inset-0 overflow-y-auto">
        <div className="grid min-h-full place-items-center p-4">
          <DialogPanel transition className="relative grid w-full max-w-md overflow-hidden rounded-3xl bg-white text-text shadow-2xl [zoom:var(--zoom,1)] transition duration-200 ease-out data-closed:translate-y-3 data-closed:scale-97 data-closed:opacity-0 motion-reduce:transition-none md:max-w-4xl md:grid-cols-[5fr_6fr]">
            <div className="relative flex flex-col justify-end overflow-hidden bg-brand-dark p-8 text-white max-md:hidden">
              <img className="absolute inset-0 size-full object-cover" src={photo} alt="" />
              <div className="absolute inset-0 bg-linear-to-t from-brand-dark via-brand-dark/60 to-brand-dark/10" />
              <div className="relative">
                <p className="m-0 font-heading text-2xl leading-tight font-bold">Everything Bohol, in one place.</p>
                <p className="mt-2 mb-0 text-white/85">{site.tagline}</p>
              </div>
            </div>
            <div className="p-6 pt-8 sm:p-9">
              <AuthForm />
            </div>
            <button type="button" className="absolute top-3 right-3 grid size-11 cursor-pointer place-items-center rounded-full border-0 bg-transparent text-muted hover:bg-surface hover:text-brand-dark" aria-label="Close" onClick={onClose}><X size="1.25rem" aria-hidden="true" /></button>
          </DialogPanel>
        </div>
      </div>
    </Dialog>
  )
}
