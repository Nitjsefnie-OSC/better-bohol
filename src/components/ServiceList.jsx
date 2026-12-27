import { services } from '../data/services.js'

export default function ServiceList() {
  return (
    <ul className="cards">
      {services.map(service => (
        <li key={service.name}>
          <h3>{service.name}</h3>
          <p>{service.summary}</p>
        </li>
      ))}
    </ul>
  )
}
