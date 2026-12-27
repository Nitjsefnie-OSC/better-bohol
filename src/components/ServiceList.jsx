import { services } from '../data/services.js'

export default function ServiceList() {
  return (
    <ul className="cards">
      {services.map(service => (
        <li key={service.id} id={service.id}>
          <h3>{service.name}</h3>
          <p>{service.summary}</p>
        </li>
      ))}
    </ul>
  )
}
