import PageTitle from '../components/PageTitle.jsx'
import ServiceList from '../components/ServiceList.jsx'

export default function Services() {
  return (
    <>
      <PageTitle intro="What you can apply for or ask about.">Services</PageTitle>
      <h2 className="visually-hidden">All services</h2>
      <ServiceList />
    </>
  )
}
