import PageTitle from '../components/PageTitle.jsx'
import TopicList from '../components/TopicList.jsx'
import { serviceGroups } from '../data/services.js'

export default function Services() {
  return (
    <>
      <PageTitle intro="Where to go and which official website to use.">Services</PageTitle>
      <TopicList groups={serviceGroups} />
    </>
  )
}
