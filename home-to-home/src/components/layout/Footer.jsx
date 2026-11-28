import { Link } from 'react-router-dom'
import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react'
import Container from '../ui/Container.jsx'
import { site, navLinks, telLink, whatsappLink } from '../../config/site.js'

export default function Footer() {
  return (
    <footer className="mt-24 bg-brand-900 text-brand-100">
      <Container className="grid gap-10 py-14 md:grid-cols-3">
        <div>
          <p className="font-display text-2xl font-bold text-white">{site.name}</p>
          <p className="mt-2 text-brand-200">{site.tagline}</p>
          <p className="mt-4 max-w-sm text-sm text-brand-200">
            Our care team provides home healthcare services. We do not provide medical diagnosis or emergency care.
          </p>
        </div>

        <nav aria-label="Footer">
          <p className="font-semibold text-white">Explore</p>
          <ul className="mt-3 space-y-2 text-sm">
            {[...navLinks.slice(1), { to: "/book", label: "Book Now" }, { to: "/login", label: "Log in" }].map((l) => (
              <li key={l.to}><Link to={l.to} className="hover:text-white">{l.label}</Link></li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="font-semibold text-white">Get in touch</p>
          <ul className="mt-3 space-y-3 text-sm">
            <li><a href={telLink} className="flex items-center gap-2 hover:text-white"><Phone className="h-4 w-4" aria-hidden />{site.phone}</a></li>
            <li><a href={whatsappLink()} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-white"><MessageCircle className="h-4 w-4" aria-hidden />Chat on WhatsApp</a></li>
            <li><a href={`mailto:${site.email}`} className="flex items-center gap-2 hover:text-white"><Mail className="h-4 w-4" aria-hidden />{site.email}</a></li>
            <li className="flex items-start gap-2"><MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />{site.address}</li>
          </ul>
        </div>
      </Container>
      <div className="border-t border-white/10 py-5 text-center text-xs text-brand-200">
        © {new Date().getFullYear()} {site.name}. All rights reserved.
      </div>
    </footer>
  )
}
