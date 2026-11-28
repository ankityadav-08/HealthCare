// Single source of truth for brand + contact details (override via .env).
import { serviceCategories } from '../data/seed.js'
const env = import.meta.env

export const site = {
  name: 'Home to Home',
  tagline: 'Healthcare at Your Doorstep.',
  phone: env.VITE_COMPANY_PHONE || '+910000000000',
  whatsapp: env.VITE_COMPANY_WHATSAPP || '910000000000',
  email: env.VITE_COMPANY_EMAIL || 'care@hometohome.example',
  address: env.VITE_COMPANY_ADDRESS || 'Your clinic or office address',
}

export const whatsappLink = (msg = 'Hello Home to Home, I would like to know more about your services.') =>
  `https://wa.me/${site.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(msg)}`

export const telLink = `tel:${site.phone.replace(/[^\d+]/g, '')}`

export const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services', children: serviceCategories.map((c) => ({ to: `/services?category=${c.slug}`, label: c.name })) },
  { to: '/camps', label: 'Camps' },
  { to: '/blog', label: 'Blog' },
  { to: '/seasonal-health', label: 'Seasonal Health' },
  { to: '/faq', label: 'FAQ' },
  { to: '/careers', label: 'Careers' },
  { to: '/contact', label: 'Contact' },
]
