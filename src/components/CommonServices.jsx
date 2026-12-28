import { ArrowRight, ChevronRight, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import { commonServices, featuredServices, serviceGroups } from '../data/services.js'

const services = serviceGroups.flatMap(group => group.items)
const iconOf = id => services.find(service => service.id === id).icon
const linkTo = id => `/services#${id}`

// Makes a heading's link cover its whole card.
const cover = "no-underline after:absolute after:inset-0 after:rounded-2xl after:content-['']"

function Place({ children }) {
  return <p className="m-0 flex items-center gap-1.5 text-sm font-medium"><MapPin className="flex-none" size="1rem" aria-hidden="true" />{children}</p>
}

// The first card is dark and the second is light.
function Featured({ service, dark }) {
  const Icon = iconOf(service.iconFrom ?? service.id)
  return (
    <li className={`group relative flex flex-col rounded-2xl border border-solid p-5 sm:p-7 ${dark ? 'border-brand-dark bg-brand-dark text-white' : 'border-line bg-surface text-brand-dark'}`}>
      <div className="flex items-start justify-between">
        <Icon className={dark ? 'text-accent' : 'text-brand'} size="2.4rem" strokeWidth={1.75} aria-hidden="true" />
        <span className={`grid size-11 place-items-center rounded-full transition-transform group-hover:translate-x-1 ${dark ? 'bg-white text-brand-dark' : 'bg-brand text-white'}`}><ArrowRight size="1.1rem" aria-hidden="true" /></span>
      </div>
      <h3 className="mt-4 mb-1 text-2xl"><Link className={`${cover} ${dark ? 'text-white' : 'text-brand-dark'}`} to={linkTo(service.id)}>{service.label}</Link></h3>
      <p className={`m-0 ${dark ? 'text-white/85' : 'text-text'}`}>{service.text}</p>
      <ul className="mt-5 mb-6 flex list-none flex-wrap gap-2 p-0">
        {service.links.map(({ id, label }) => (
          <li key={label}>
            <Link className={`relative z-1 inline-flex min-h-11 items-center rounded-lg px-4 text-sm font-semibold no-underline ${dark ? 'bg-white/15 text-white hover:bg-white hover:text-brand-dark' : 'border border-solid border-line bg-white text-brand hover:bg-brand hover:text-white'}`} to={linkTo(id)}>{label}</Link>
          </li>
        ))}
      </ul>
      <div className={`mt-auto border-0 border-t border-solid pt-4 ${dark ? 'border-white/25' : 'border-line'}`}><Place>{service.place}</Place></div>
    </li>
  )
}

export default function CommonServices() {
  return (
    <section className="container">
      <div className="mt-4 mb-6 flex items-end justify-between gap-x-2">
        <div>
          <h2 className="m-0 text-2xl text-brand-dark sm:text-3xl">Common services</h2>
          <p className="m-0 text-sm text-muted sm:text-base">What you need and where to go.</p>
        </div>
        <Link className="inline-flex min-h-11 items-center gap-2 font-semibold whitespace-nowrap text-brand no-underline hover:underline" to="/services" aria-label={`View all ${services.length} services`}><span>View all<span className="max-sm:hidden"> {services.length} services</span></span> <ArrowRight size="1.1rem" aria-hidden="true" /></Link>
      </div>
      <ul className="m-0 grid list-none gap-4 p-0 lg:grid-cols-2">
        {featuredServices.map((service, index) => <Featured key={service.id} service={service} dark={index === 0} />)}
      </ul>
      <ul className="mt-4 mb-0 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3">
        {commonServices.map(({ id, label, text, place }) => {
          const Icon = iconOf(id)
          return (
            <li key={id} className="group relative flex items-center gap-4 rounded-2xl border border-solid border-line bg-white p-5 transition-shadow hover:shadow-md">
              <Icon className="flex-none self-start text-brand" size="1.75rem" strokeWidth={1.75} aria-hidden="true" />
              <div className="min-w-0 flex-1 text-brand-dark">
                <h3 className="m-0 text-lg"><Link className={`${cover} text-brand-dark`} to={linkTo(id)}>{label}</Link></h3>
                <p className="mt-0 mb-2.5 text-sm text-muted">{text}</p>
                <Place>{place}</Place>
              </div>
              <ChevronRight className="flex-none text-muted transition-transform group-hover:translate-x-1" size="1.25rem" aria-hidden="true" />
            </li>
          )
        })}
      </ul>
    </section>
  )
}
