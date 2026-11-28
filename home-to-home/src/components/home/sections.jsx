import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ShieldCheck, UserRoundCheck, CalendarCheck, ClipboardCheck, BadgeCheck, Wallet, MessageCircle,
  Phone, Mail, ArrowRight, Tent, CloudRain, Sun, Snowflake, Quote, Home as HomeIcon, Search, LayoutDashboard,
} from 'lucide-react'
import Container from '../ui/Container.jsx'
import Button from '../ui/Button.jsx'
import Accordion from '../ui/Accordion.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'
import { site, telLink, whatsappLink } from '../../config/site.js'
import { serviceCategories, featuredServices, seasonal, faqs, testimonials, professionals, camps } from '../../data/seed.js'

const Section = ({ className = '', children }) => (
  <section className={`py-16 sm:py-24 ${className}`}><Container>{children}</Container></section>
)
const card = 'rounded-card border border-surface-line bg-white p-6 transition duration-300 hover:-translate-y-1 hover:shadow-lift'

/* ---------- Hero ---------- */
export function Hero() {
  const [hasPhoto, setHasPhoto] = useState(true)
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-mist to-white">
      <div aria-hidden className="pointer-events-none absolute -right-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-brand-100/60 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-mint-100/70 blur-3xl" />

      <Container className="relative grid items-center gap-16 py-14 lg:grid-cols-[1.1fr_.9fr] lg:py-24">
        <div>
          <h1 className="animate-rise">Quality Healthcare, Delivered to Your Home.</h1>
          <p className="mt-6 max-w-xl animate-rise text-lg text-ink-soft" style={{ animationDelay: '120ms' }}>
            Doctors, nurses, lab sample collection and care from our own trained team. Send a request, we confirm it, and a professional visits you.
          </p>
          <div className="mt-8 flex animate-rise flex-wrap gap-3" style={{ animationDelay: '220ms' }}>
            <Button to="/book" size="lg">Book Now</Button>
            <Button to="/services" variant="secondary" size="lg">Explore Services</Button>
          </div>
          <ul className="mt-9 flex animate-rise flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-ink-soft" style={{ animationDelay: '320ms' }}>
            {['Our own trained team', 'Prices shown before you book', 'Track every request'].map((t) => (
              <li key={t} className="flex items-center gap-2"><BadgeCheck className="h-5 w-5 text-mint-500" aria-hidden />{t}</li>
            ))}
          </ul>
        </div>

        {/* Doorway arch. Put a real photo at public/images/hero.jpg and it replaces the illustration. */}
        <div className="relative mx-auto w-full max-w-sm animate-rise sm:max-w-md" style={{ animationDelay: '200ms' }}>
          <div aria-hidden className="absolute -right-6 -top-6 h-full w-full rounded-b-[2rem] rounded-t-full border-2 border-brand-200" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-b-[2rem] rounded-t-full bg-gradient-to-b from-brand-400 via-brand-600 to-brand-900 shadow-lift">
            <svg viewBox="0 0 320 400" className="absolute inset-0 h-full w-full" aria-hidden>
              <circle cx="160" cy="140" r="150" fill="#fff" opacity=".07" />
              <path d="M160 150 70 230h24v110h132V230h24z" fill="#fff" opacity=".96" />
              <path d="M136 340V278a24 24 0 0 1 48 0V340z" fill="#187e74" opacity=".35" />
              <path d="M160 184v32M144 200h32" stroke="#3d9a72" strokeWidth="9" strokeLinecap="round" />
              <rect x="40" y="340" width="240" height="6" rx="3" fill="#fff" opacity=".25" />
            </svg>
            {hasPhoto && (
              <img src="/images/hero.jpg" alt="Home to Home nurse visiting a patient" className="absolute inset-0 h-full w-full object-cover" onError={() => setHasPhoto(false)} />
            )}
          </div>

          <div aria-hidden className="absolute -left-6 top-24 h-20 w-20 rounded-full border-8 border-white bg-mint-300 shadow-card" />
          <div className="absolute -right-3 top-32 rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink shadow-lift">Our own trained team</div>
          <div className="absolute -bottom-6 -left-4 flex max-w-xs items-start gap-3 rounded-card bg-white p-4 shadow-lift sm:-left-10">
            <ShieldCheck className="mt-0.5 h-6 w-6 shrink-0 text-mint-500" aria-hidden />
            <p className="text-sm"><strong className="block text-ink">Every request is reviewed</strong><span className="text-ink-soft">We check availability and confirm before anyone is sent.</span></p>
          </div>
        </div>
      </Container>
    </section>
  )
}

/* ---------- Categories ---------- */
export function Categories() {
  return (
    <Section>
      <SectionHeading center title="Healthcare services for every need" text="Pick a category to see services and transparent prices." />
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {serviceCategories.map(({ slug, name, icon: Icon, blurb }) => (
          <Link key={slug} to={`/services?category=${slug}`} className={`${card} group text-center`}>
            <span className="mx-auto grid h-20 w-16 place-items-end rounded-b-2xl rounded-t-full bg-brand-50 pb-4 text-brand-600 transition duration-300 group-hover:bg-brand-600 group-hover:text-white">
              <Icon className="h-7 w-7" aria-hidden />
            </span>
            <h3 className="mt-5 text-lg">{name}</h3>
            <p className="mt-1 text-sm text-ink-soft">{blurb}</p>
          </Link>
        ))}
      </div>
    </Section>
  )
}

/* ---------- Why choose ---------- */
const why = [
  { icon: UserRoundCheck, t: 'Our own trained team', d: 'Care comes from professionals who work for Home to Home, not outside agents.' },
  { icon: ClipboardCheck, t: 'Request, then confirmation', d: 'We check availability first, so a confirmed visit is a real commitment.' },
  { icon: Wallet, t: 'Clear prices', d: 'See the price and any discount before you send a request.' },
  { icon: HomeIcon, t: 'Care where you are', d: 'Comfortable for children, older family members and anyone recovering.' },
  { icon: LayoutDashboard, t: 'Track everything', d: 'Follow each booking from pending to completed in your dashboard.' },
  { icon: MessageCircle, t: 'Easy to reach', d: 'Call or message us on WhatsApp whenever you have a question.' },
]
export function WhyChoose() {
  return (
    <Section className="bg-surface-tint">
      <div className="grid gap-12 lg:grid-cols-3">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading title="Why choose Home to Home?" text="Healthcare that is simple to ask for and clear about what happens next." />
          <Button to="/about" variant="secondary" className="mt-7">About us <ArrowRight className="h-4 w-4" aria-hidden /></Button>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-2">
          {why.map(({ icon: Icon, t, d }, i) => (
            <div key={t} className={card}>
              <span className={`grid h-12 w-12 place-items-center rounded-full ${i % 2 ? 'bg-mint-100 text-mint-600' : 'bg-brand-50 text-brand-600'}`}>
                <Icon className="h-6 w-6" aria-hidden />
              </span>
              <h3 className="mt-4 text-lg">{t}</h3>
              <p className="mt-1 text-sm text-ink-soft">{d}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}

/* ---------- How it works (a real sequence, so numbered) ---------- */
const steps = [
  { icon: Search, t: 'Choose a service', d: 'Browse categories and see the price up front.' },
  { icon: CalendarCheck, t: 'Send your request', d: 'Add your preferred date, time and home address.' },
  { icon: ClipboardCheck, t: 'We confirm', d: 'Our team checks availability and assigns a professional.' },
  { icon: UserRoundCheck, t: 'Care at your door', d: 'Your professional visits at the confirmed time.' },
]
export function HowItWorks() {
  return (
    <Section>
      <SectionHeading center title="How it works" text="From request to doorstep in four simple steps." />
      <ol className="relative mt-14 grid gap-10 md:grid-cols-4">
        <div aria-hidden className="absolute left-[12.5%] right-[12.5%] top-8 hidden border-t-2 border-dashed border-brand-200 md:block" />
        {steps.map(({ icon: Icon, t, d }, i) => (
          <li key={t} className="relative text-center">
            <span className="relative mx-auto grid h-16 w-16 place-items-center rounded-full bg-white text-brand-600 shadow-card ring-4 ring-brand-100">
              <Icon className="h-7 w-7" aria-hidden />
              <span className="absolute -right-1 -top-1 grid h-6 w-6 place-items-center rounded-full bg-brand-600 text-xs font-bold text-white">{i + 1}</span>
            </span>
            <h3 className="mt-5 text-lg">{t}</h3>
            <p className="mx-auto mt-1 max-w-[16rem] text-sm text-ink-soft">{d}</p>
          </li>
        ))}
      </ol>
    </Section>
  )
}

/* ---------- Medical professionals ---------- */
const roles = ['Doctors', 'Nurses', 'Physiotherapists', 'Sample collection technicians', 'Patient attendants']
export function Team() {
  return (
    <Section className="relative overflow-hidden bg-brand-900 text-white">
      <div aria-hidden className="absolute -bottom-10 -right-10 h-96 w-64 rounded-t-full border-2 border-white/10" />
      <div aria-hidden className="absolute -bottom-10 right-24 h-72 w-48 rounded-t-full bg-white/5" />
      <div className="relative grid items-center gap-10 lg:grid-cols-2">
        <div>
          <h2 className="text-white">Our medical professionals</h2>
          <p className="mt-3 max-w-lg text-brand-100">Every professional who visits you is part of the Home to Home team, assigned by our administrators after checking the service and availability.</p>
          <Button to="/careers" variant="soft" className="mt-7">Join our team</Button>
        </div>
        {professionals.length === 0 ? (
          <ul className="flex flex-wrap gap-3">
            {roles.map((r) => <li key={r} className="rounded-full border border-white/25 bg-white/10 px-5 py-2.5 text-sm font-semibold backdrop-blur">{r}</li>)}
          </ul>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2">
            {professionals.map((p) => <div key={p.id} className="rounded-card bg-white/10 p-4"><p className="font-semibold">{p.name}</p><p className="text-sm text-brand-100">{p.specialization}</p></div>)}
          </div>
        )}
      </div>
    </Section>
  )
}

/* ---------- Featured services ---------- */
const catIcon = (name) => serviceCategories.find((c) => c.name === name)?.icon || HomeIcon
export function FeaturedServices() {
  return (
    <Section>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionHeading title="Featured healthcare services" text="A few of the services you can request today." />
        <Button to="/services" variant="secondary">View all services</Button>
      </div>
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {featuredServices.map((s) => {
          const Icon = catIcon(s.category)
          return (
            <div key={s.slug} className={`${card} group flex flex-col`}>
              <div className="flex items-center gap-3">
                <span className="grid h-14 w-11 place-items-end rounded-b-xl rounded-t-full bg-mint-100 pb-2.5 text-mint-600"><Icon className="h-5 w-5" aria-hidden /></span>
                <span className="badge bg-brand-50 text-brand-700">{s.category}</span>
              </div>
              <h3 className="mt-4 text-lg">{s.name}</h3>
              <p className="mt-1 flex-1 text-sm text-ink-soft">{s.text}</p>
              <Button to={`/book?service=${s.slug}`} size="sm" className="mt-5 self-start">Book This <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" aria-hidden /></Button>
            </div>
          )
        })}
      </div>
    </Section>
  )
}

/* ---------- Camps ---------- */
export function Camps() {
  return (
    <Section className="bg-surface-tint">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionHeading title="Health camps and events" text="Community checkups and awareness events organised by our team." />
        <Button to="/camps" variant="secondary">All camps</Button>
      </div>
      {camps.length === 0 ? (
        <div className="mt-10 flex items-center gap-5 rounded-card border border-dashed border-brand-300 bg-white p-6 sm:p-8">
          <span className="grid h-16 w-14 shrink-0 place-items-end rounded-b-2xl rounded-t-full bg-brand-50 pb-3 text-brand-600"><Tent className="h-6 w-6" aria-hidden /></span>
          <p className="text-ink-soft">No camps are scheduled right now. Check back soon, or message us to hear about the next one.</p>
        </div>
      ) : (
        <div className="mt-10 grid gap-4 md:grid-cols-3">{camps.map((c) => <div key={c.id} className={card}><h3>{c.title}</h3></div>)}</div>
      )}
    </Section>
  )
}

/* ---------- Seasonal ---------- */
const sIcon = { rain: CloudRain, sun: Sun, snow: Snowflake }
const sTone = { rain: 'bg-brand-50', sun: 'bg-alert-50', snow: 'bg-mist' }
const sIconTone = { rain: 'text-brand-600', sun: 'text-alert-500', snow: 'text-brand-500' }
export function Seasonal() {
  return (
    <Section>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionHeading title="Seasonal health campaigns" text="Prevention tips for the time of year, and the services that help." />
        <Button to="/seasonal-health" variant="secondary">Seasonal health</Button>
      </div>
      <div className="mt-12 grid gap-4 md:grid-cols-3">
        {seasonal.map(({ icon, title, text }) => {
          const Icon = sIcon[icon]
          return (
            <Link key={title} to="/seasonal-health" className={`${sTone[icon]} group rounded-card p-7 transition duration-300 hover:-translate-y-1 hover:shadow-lift`}>
              <span className="grid h-14 w-14 place-items-center rounded-full bg-white shadow-card"><Icon className={`h-7 w-7 ${sIconTone[icon]}`} aria-hidden /></span>
              <h3 className="mt-5 text-lg">{title}</h3>
              <p className="mt-1 text-sm text-ink-soft">{text}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-700">Read tips <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" aria-hidden /></span>
            </Link>
          )
        })}
      </div>
    </Section>
  )
}

/* ---------- Testimonials: renders only when real reviews exist ---------- */
export function Testimonials() {
  if (testimonials.length === 0) return null
  return (
    <Section className="bg-surface-tint">
      <SectionHeading center title="What our customers say" />
      <div className="mt-12 grid gap-4 md:grid-cols-3">
        {testimonials.map((t) => (
          <figure key={t.id} className={card}>
            <Quote className="h-7 w-7 text-brand-300" aria-hidden />
            <blockquote className="mt-3 text-ink-soft">{t.text}</blockquote>
            <figcaption className="mt-4 font-semibold text-ink">{t.name}</figcaption>
          </figure>
        ))}
      </div>
    </Section>
  )
}

/* ---------- FAQ ---------- */
export function HomeFaq() {
  return (
    <Section className="bg-surface-tint">
      <div className="mx-auto max-w-3xl">
        <SectionHeading center title="Frequently asked questions" />
        <div className="mt-10"><Accordion items={faqs} /></div>
        <p className="mt-6 text-center text-sm"><Link to="/faq" className="font-semibold text-brand-700 hover:underline">See all questions</Link></p>
      </div>
    </Section>
  )
}

/* ---------- Contact ---------- */
export function ContactSection() {
  const items = [
    { icon: Phone, label: 'Call us', value: site.phone, href: telLink },
    { icon: MessageCircle, label: 'WhatsApp', value: 'Chat with our team', href: whatsappLink(), external: true },
    { icon: Mail, label: 'Email', value: site.email, href: `mailto:${site.email}` },
  ]
  return (
    <Section>
      <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-600 to-brand-900 p-8 text-white sm:p-14">
        <div aria-hidden className="absolute -right-8 -top-10 h-72 w-48 rounded-b-full border-2 border-white/10" />
        <div aria-hidden className="absolute right-24 -top-10 h-56 w-36 rounded-b-full bg-white/5" />
        <div className="relative">
          <h2 className="text-white">Need help choosing a service?</h2>
          <p className="mt-3 max-w-xl text-brand-100">Talk to our team. We will help you pick the right service and send a request.</p>
          <div className="mt-9 grid gap-3 md:grid-cols-3">
            {items.map(({ icon: Icon, label, value, href, external }) => (
              <a key={label} href={href} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})} className="flex items-center gap-4 rounded-card border border-white/15 bg-white/10 p-4 backdrop-blur transition hover:bg-white/20">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white/15"><Icon className="h-5 w-5" aria-hidden /></span>
                <span><span className="block text-sm text-brand-100">{label}</span><span className="font-semibold">{value}</span></span>
              </a>
            ))}
          </div>
          <Button to="/contact" variant="soft" className="mt-7">Send us a message</Button>
        </div>
      </div>
    </Section>
  )
}