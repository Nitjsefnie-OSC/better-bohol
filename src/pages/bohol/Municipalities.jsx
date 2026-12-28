import PageTitle from '../../components/PageTitle.jsx'
import { districts } from '../../data/bohol.js'

export default function Municipalities() {
  return (
    <>
      <PageTitle intro="47 towns and one city in three congressional districts.">Municipalities of Bohol</PageTitle>
      {districts.map(district => (
        <section key={district.name}>
          <h2>{district.name}</h2>
          <ul className="places">
            {district.places.map(place => <li key={place}>{place}</li>)}
          </ul>
        </section>
      ))}
    </>
  )
}
