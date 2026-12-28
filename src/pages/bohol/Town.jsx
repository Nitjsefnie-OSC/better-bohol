import { ArrowLeft } from 'lucide-react'
import { lazy, Suspense, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import ErrorPage from '../../components/ErrorPage.jsx'
import { totals, towns } from '../../data/province.js'
import profiles from '../../data/townProfiles.json'
import { reportProblem, site } from '../../site.js'
import { allTowns } from '../../towns.js'

const TownMap = lazy(() => import('../../components/TownMap.jsx'))

const number = new Intl.NumberFormat('en-PH')
const signed = new Intl.NumberFormat('en-PH', { signDisplay: 'exceptZero' })
const percent = new Intl.NumberFormat('en-PH', { style: 'percent', minimumFractionDigits: 1, maximumFractionDigits: 1 })
const signedPercent = new Intl.NumberFormat('en-PH', { style: 'percent', minimumFractionDigits: 1, maximumFractionDigits: 1, signDisplay: 'exceptZero' })

const province = towns.reduce((total, town) => total + town.people, 0)

// Towns with a website of their own.
const websites = { Getafe: 'https://getafe.betterbohol.org' }

export default function Town() {
  const { slug } = useParams()
  const town = allTowns.find(item => item.slug === slug)
  return town ? <Profile key={slug} town={town} /> : <ErrorPage code={404} />
}

function Profile({ town }) {
  const [streets, setStreets] = useState(false)
  const focus = useMemo(() => ({ name: town.name }), [town])
  const { census, barangays, next } = profiles[town.name]
  const neighbors = next.map(name => allTowns.find(item => item.name === name))
  const website = websites[town.name]

  const summary = [
    { name: 'Type', value: town.type },
    { name: 'District', value: town.districtName },
    { name: 'ZIP code', value: town.zip },
    { name: 'Barangays', value: town.barangays },
    { name: 'Population (2020)', value: number.format(town.people) },
    { name: 'Population (2015)', value: number.format(town.before) },
    { name: 'Land area', value: `${number.format(town.area)} km²` },
    { name: 'People per km²', value: number.format(Math.round(town.people / town.area)) },
  ]

  return (
    <article className="town">
      <title>{`${town.name}, Bohol | ${site.name}`}</title>
      <Link className="town-back" to="/bohol/municipalities"><ArrowLeft size="1rem" aria-hidden="true" /> All towns</Link>
      <h1 className="notranslate" translate="no">{town.name}</h1>
      <p className="intro">{town.type === 'City' ? 'The capital and only city of Bohol.' : `A municipality in the ${town.districtName} of Bohol.`}</p>

      <div className="town-layout">
        <aside className="town-summary" aria-labelledby="summary-title">
          <h2 id="summary-title">Summary</h2>
          <dl>{summary.map(({ name, value }) => <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}</dl>
          <Suspense fallback={<p className="town-map" role="status">Loading map…</p>}>
            <TownMap focus={focus} markers={false} streets={streets} />
          </Suspense>
          {/* Off at first, because OpenStreetMap then sees the visitor's IP address. The privacy policy says so. */}
          <label className="town-streets"><input type="checkbox" checked={streets} onChange={event => setStreets(event.target.checked)} /> Street map from OpenStreetMap</label>
        </aside>

        <div className="town-sections">
          <section>
            <h2>Overview</h2>
            <p>{town.name} has {town.barangays} barangays and a land area of {number.format(town.area)} square kilometers. The 2020 census counted {number.format(town.people)} people, or {percent.format(town.people / province)} of the province.</p>
            {website && <p>See the town’s own website: <a href={website}>{website.replace('https://', '')}</a></p>}
          </section>

          <section>
            <h2>Population</h2>
            <div className="table-scroll" role="region" aria-label="Population by census year" tabIndex={0}>
              <table className="town-table">
                <thead><tr><th scope="col">Census</th><th scope="col">Population</th><th scope="col">Change</th><th scope="col">Change in percent</th></tr></thead>
                <tbody>
                  {census.map(([year, people], index) => {
                    const before = census[index - 1]?.[1]
                    return (
                      <tr key={year}>
                        <th scope="row">{year}</th>
                        <td>{number.format(people)}</td>
                        <td>{before ? signed.format(people - before) : '–'}</td>
                        <td>{before ? signedPercent.format(people / before - 1) : '–'}</td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <h2>Barangays</h2>
            <div className="table-scroll" role="region" aria-label="Barangays" tabIndex={0}>
              <table className="town-table notranslate" translate="no">
                <thead><tr><th scope="col">Barangay</th><th scope="col">2020</th><th scope="col">2015</th><th scope="col">Change</th></tr></thead>
                <tbody>
                  {barangays.map(([name, people, before]) => (
                    <tr key={name}>
                      <th scope="row">{name}</th>
                      <td>{number.format(people)}</td>
                      <td>{number.format(before)}</td>
                      <td>{before ? signedPercent.format(people / before - 1) : '–'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {neighbors.length > 0 && (
            <section>
              <h2>Neighboring towns</h2>
              <ul className="town-neighbors notranslate" translate="no">
                {neighbors.map(({ name, to }) => <li key={name}><Link to={to}>{name}</Link></li>)}
              </ul>
            </section>
          )}

          <section className="town-sources">
            <h2>Where the figures come from</h2>
            <ul>
              <li>Population, barangays and land area: Philippine Statistics Authority, through <a href="https://www.philatlas.com/visayas/r07/bohol.html">PhilAtlas</a>. The 2024 census counted {number.format(totals.population)} people in Bohol, but we do not have its figures by town yet.</li>
              <li>ZIP code: Philippine Postal Corporation.</li>
              <li>Borders and neighboring towns: <a href="https://www.geoboundaries.org">geoBoundaries</a>, from NAMRIA, the Philippine Statistics Authority and OCHA Philippines (<a href="https://creativecommons.org/licenses/by/3.0/igo/">CC BY 3.0 IGO</a>), simplified. Borders are approximate.</li>
            </ul>
            <p>Is something wrong or out of date? <a href={reportProblem}>Report it</a>.</p>
          </section>
        </div>
      </div>
    </article>
  )
}
