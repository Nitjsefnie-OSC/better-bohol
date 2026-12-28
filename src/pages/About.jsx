import { Link } from 'react-router-dom'
import PageTitle from '../components/PageTitle.jsx'
import { repository, site } from '../site.js'

// From README.md and ROADMAP.md. Keep them the same.
const goals = [
  { name: 'Accessible public information', text: 'Make government information easy to find and understand.' },
  { name: 'Digital government services', text: 'Improve access to public services through practical tools.' },
  { name: 'Transparency and accountability', text: 'Help citizens see how public institutions work.' },
  { name: 'Citizen participation', text: 'Create ways for communities to engage and contribute.' },
  { name: 'Open and sustainable technology', text: 'Build digital tools that others can maintain and reuse.' },
]

// Places: Philippine Statistics Authority. Population: 2024 census.
const facts = [
  { name: 'Capital', value: 'Tagbilaran City' },
  { name: 'Region', value: 'Central Visayas' },
  { name: 'Cities and towns', value: '1 city, 47 municipalities' },
  { name: 'Barangays', value: '1,109' },
  { name: 'Population', value: 'About 1.41 million (2024)' },
]

export default function About() {
  return (
    <div className="about">
      <PageTitle intro="Technology for a more informed, connected and empowered Bohol.">{`About ${site.name}`}</PageTitle>

      <section>
        <h2>Who we are</h2>
        <p>{site.name} is an independent civic technology project for the Province of Bohol. Finding a government service or the latest information often means checking many websites, social media pages and offices. We want to bring it together in one place that is easy to search and understand.</p>
        <p className="notice">This is not an official government website. The Provincial Government’s website is <a href="https://bohol.gov.ph">bohol.gov.ph</a>.</p>
      </section>

      <section>
        <h2>Our vision</h2>
        <p>A connected, inclusive and trusted digital ecosystem that helps every Boholano access government information, services, opportunities and public data.</p>
        <h2>Our mission</h2>
        <p>To improve access to public information and services through responsible technology, verified government content, systems that work together, citizen participation and lasting collaboration.</p>
      </section>

      <section>
        <h2>What we are working toward</h2>
        <ul className="cards">
          {goals.map(goal => (
            <li key={goal.name}>
              <h3>{goal.name}</h3>
              <p>{goal.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2>About Bohol</h2>
        <p>Bohol is an island province in the Visayas, known for the Chocolate Hills and the Danajon double barrier reef. In 2023, Bohol Island became the first UNESCO Global Geopark in the Philippines.</p>
        <dl className="facts">
          {facts.map(fact => <div key={fact.name}><dt>{fact.name}</dt><dd>{fact.value}</dd></div>)}
        </dl>
      </section>

      <section>
        <h2>Get involved</h2>
        <p>The project is in early development, and anyone who cares about Bohol is welcome to help. See <a href={`${repository}#contributing`}>how to contribute</a>, read the <a href={`${repository}/blob/main/ROADMAP.md`}>roadmap</a>, or visit the <Link to="/contact">Contact page</Link>.</p>
      </section>
    </div>
  )
}
