import { services } from './data/services.js'

// The site's name, text and menu live here so they are changed in one place.
export const site = {
  name: 'Better Bohol',
  tagline: 'News, services and information for Bohol.',
  email: '', // shown on the Contact page once filled in
  weatherPlace: 'Tagbilaran, Bohol', // the location is set in server/weatherRoutes.js
}

// An item with children opens a dropdown.
export const menu = [
  { to: '/', label: 'Home' },
  {
    to: '/services',
    label: 'Services',
    children: [
      { to: '/services', label: 'All services' },
      ...services.map(service => ({ to: `/services#${service.id}`, label: service.name })),
    ],
  },
  { to: '/news', label: 'News' },
]

export const headerButton = { to: '/contact', label: 'Contact' }
