import { Link } from 'react-router-dom'

// Shows the groups from src/data/services.js, travel.js or transparency.js as cards.
export default function TopicList({ groups }) {
  return groups.map(group => (
    <section key={group.title}>
      <h2>{group.title}</h2>
      <ul className="cards">
        {group.items.map(item => (
          <li key={item.id} id={item.id}>
            <h3>{item.to ? <Link to={item.to}>{item.label}</Link> : item.label}</h3>
            <p>{item.more ?? item.text}</p>
            {item.url && <p><a href={item.url}>{item.source}</a></p>}
          </li>
        ))}
      </ul>
    </section>
  ))
}
