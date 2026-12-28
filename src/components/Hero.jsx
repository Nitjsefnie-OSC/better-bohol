import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import picture from '../assets/geopark-banner-1983.webp'
import smallPicture from '../assets/geopark-banner-1200.webp'
import { serviceGroups } from '../data/services.js'
import ChangeAgenda from './ChangeAgenda.jsx'
import SearchDialog from './SearchDialog.jsx'

export default function Hero() {
  const banner = useRef(null)
  const strip = useRef(null)
  const [stuck, setStuck] = useState(false)

  // The strip is stuck under the menu once the banner has scrolled away from it.
  useEffect(() => {
    const check = () => setStuck(banner.current.getBoundingClientRect().bottom < strip.current.getBoundingClientRect().top - 1)
    check()
    window.addEventListener('scroll', check, { passive: true })
    window.addEventListener('resize', check)
    return () => {
      window.removeEventListener('scroll', check)
      window.removeEventListener('resize', check)
    }
  }, [])

  return (
    <>
      <section ref={banner} className="banner" aria-labelledby="hero-title">
        <h1 id="hero-title" className="visually-hidden">Welcome to Bohol</h1>
        {/* The title and logos are part of the picture, so they are in its alt text. */}
        <img src={picture} srcSet={`${smallPicture} 1200w, ${picture} 1983w`} sizes="100vw" width="1983" height="793" fetchPriority="high" alt="Welcome to Bohol Island Geopark, the Philippines’ first UNESCO Global Geopark. The Provincial Capitol, a stone church, the Chocolate Hills and a tarsier." />
        <ChangeAgenda />
      </section>
      {/* Outside the section, so that it can stay under the menu down the whole page on wide screens. */}
      <div ref={strip} className={stuck ? 'search-strip stuck' : 'search-strip'}>
        <div className="container">
          {/* One line on wide screens. On smaller ones the parts wrap onto their own lines. */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
            <div className="min-w-0 grow basis-80"><SearchDialog /></div>
            <nav className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm max-md:w-full" aria-label="Quick links">
              <span className="font-bold text-white max-md:hidden">Quick links:</span>
              <ul className="m-0 flex list-none flex-wrap gap-2.5 p-0 max-md:grid max-md:w-full max-md:grid-cols-3">
                {serviceGroups[0].items.slice(0, 3).map(({ id, icon: Icon, label }) => (
                  <li key={id}>
                    <Link className="inline-flex min-h-9 items-center gap-2 rounded-full border border-solid border-white/70 bg-brand-dark/50 px-3.5 font-semibold text-white no-underline hover:bg-white hover:text-brand-dark max-md:h-full max-md:w-full max-md:flex-col max-md:justify-center max-md:rounded-2xl max-md:border-line max-md:bg-white max-md:px-1.5 max-md:py-3 max-md:text-center max-md:text-xs max-md:text-brand-dark max-md:hover:border-brand" to={`/services#${id}`}>
                      <Icon className="max-md:size-6 max-md:text-brand" size="1.1rem" aria-hidden="true" />{label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </div>
    </>
  )
}
