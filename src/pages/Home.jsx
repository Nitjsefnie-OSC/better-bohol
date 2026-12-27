import logo from '../assets/logo.webp'
import ButtonLink from '../components/ButtonLink.jsx'
import NewsList from '../components/NewsList.jsx'
import ServiceList from '../components/ServiceList.jsx'
import { site } from '../site.js'

export default function Home() {
  return (
    <>
      <title>{site.name}</title>
      <section className="hero">
        <h1><img src={logo} alt={site.name} width="1200" height="199" /></h1>
        <p>{site.tagline}</p>
        <ButtonLink to="/services">Find a service</ButtonLink>
      </section>
      <section>
        <h2>Latest news</h2>
        <NewsList limit={3} />
      </section>
      <section>
        <h2>Services</h2>
        <ServiceList />
      </section>
    </>
  )
}
