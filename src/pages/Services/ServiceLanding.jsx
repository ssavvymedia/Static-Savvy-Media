import ServiceLandingTemplate from '../../templates/ServiceLandingTemplate.jsx'
import { getServiceLanding } from '../../data/serviceLandings.js'

/** One component for the data-driven service pages; content lives in src/data/serviceLandings.js. */
export default function ServiceLanding({ slug }) {
  const service = getServiceLanding(slug)
  if (!service) return null
  return <ServiceLandingTemplate service={service} />
}
