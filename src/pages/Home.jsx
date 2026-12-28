import { ArrowRight, Megaphone } from 'lucide-react'
import { Link } from 'react-router-dom'
import CommonServices from '../components/CommonServices.jsx'
import Hero from '../components/Hero.jsx'
import NewsList from '../components/NewsList.jsx'
import { site } from '../site.js'

export default function Home() {
  return (
    <>
      <title>{site.name}</title>
      <Hero />
      <CommonServices />
      <section className="container">
        <div className="home-news mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 rounded-2xl px-6 py-4">
          <Megaphone className="flex-none text-brand" size="2rem" aria-hidden="true" />
          <div className="min-w-0 flex-[1_1_16rem]">
            <h2 className="m-0 text-lg text-brand-dark">Latest news</h2>
            <NewsList limit={3} />
          </div>
          <Link className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold whitespace-nowrap text-brand no-underline hover:underline" to="/news">View all news <ArrowRight size="1rem" aria-hidden="true" /></Link>
        </div>
      </section>
    </>
  )
}
