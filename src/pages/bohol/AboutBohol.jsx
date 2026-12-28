import { Link } from 'react-router-dom'
import PageTitle from '../../components/PageTitle.jsx'
import { boholPages, facts } from '../../data/bohol.js'

export default function AboutBohol() {
  return (
    <>
      <PageTitle intro="The province at a glance.">About Bohol</PageTitle>
      <p className="prose">Bohol is an island province in the Visayas, known for the Chocolate Hills and the Danajon double barrier reef. In 2023, Bohol Island became the first UNESCO Global Geopark in the Philippines.</p>
      <dl className="facts">
        {facts.map(fact => <div key={fact.name}><dt>{fact.name}</dt><dd>{fact.value}</dd></div>)}
      </dl>
      <h2>Learn more</h2>
      <ul className="cards">
        {boholPages.slice(1).map(page => (
          <li key={page.to}>
            <h3><Link to={page.to}>{page.label}</Link></h3>
            <p>{page.text}</p>
          </li>
        ))}
      </ul>
    </>
  )
}
