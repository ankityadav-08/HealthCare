import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Target, Eye, HeartHandshake, Clock, MapPin, Calendar, Briefcase, Phone, Mail, MessageCircle, CloudRain, Sun, Snowflake } from 'lucide-react'
import Container from '../components/ui/Container.jsx'
import Button from '../components/ui/Button.jsx'
import Accordion from '../components/ui/Accordion.jsx'
import PageHeader from '../components/ui/PageHeader.jsx'
import { site, telLink, whatsappLink } from '../config/site.js'
import { faqs } from '../data/seed.js'
import { blogPosts, campList, seasons, jobs, moreFaqs, hours } from '../data/dummy.js'

const card = 'rounded-card border border-surface-line bg-white p-6'
const Body = ({ children }) => <Container className="py-12 sm:py-16">{children}</Container>

/* ---------- About ---------- */
export function About() {
  const blocks = [
    { icon: Target, t: 'Our mission', d: 'To make quality healthcare easy to reach by bringing trained professionals to people\u2019s homes.' },
    { icon: Eye, t: 'Our vision', d: 'A community where good care does not depend on how far you live from a clinic.' },
    { icon: HeartHandshake, t: 'Our approach', d: 'We review every request, confirm availability, then send one of our own team members.' },
  ]
  const values = ['Respect for every patient', 'Honesty about prices and process', 'Safety and hygiene first', 'Reliable, on-time care']
  return (
    <>
      <PageHeader title="About Home to Home" text="A home healthcare company with its own team of doctors, nurses and care professionals." />
      <Body>
        <div className="grid gap-4 md:grid-cols-3">
          {blocks.map(({ icon: Icon, t, d }) => (
            <div key={t} className={card}><Icon className="h-7 w-7 text-brand-600" aria-hidden /><h3 className="mt-3">{t}</h3><p className="mt-1 text-ink-soft">{d}</p></div>
          ))}
        </div>
        <h2 className="mt-14">Our values</h2>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {values.map((v) => <li key={v} className="rounded-card bg-surface-tint px-5 py-4 font-semibold text-ink">{v}</li>)}
        </ul>
        <p className="mt-10 max-w-2xl text-sm text-ink-soft">Home to Home is not an emergency service and does not provide medical diagnosis through this website.</p>
      </Body>
    </>
  )
}

/* ---------- Camps ---------- */
function CampGroup({ title, status }) {
  return (
    <>
      <h2 className="mt-10 first:mt-0">{title}</h2>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {campList.filter((c) => c.status === status).map((c) => (
          <div key={c.id} className={card}>
            <h3>{c.title}</h3>
            <p className="mt-1 text-sm text-ink-soft">{c.details}</p>
            <ul className="mt-4 space-y-2 text-sm text-ink-soft">
              <li className="flex items-center gap-2"><Calendar className="h-4 w-4 text-brand-600" aria-hidden />{c.date}</li>
              <li className="flex items-center gap-2"><Clock className="h-4 w-4 text-brand-600" aria-hidden />{c.time}</li>
              <li className="flex items-center gap-2"><MapPin className="h-4 w-4 text-brand-600" aria-hidden />{c.location}</li>
            </ul>
            {status === 'upcoming' && (
              <Button size="sm" className="mt-5" href={whatsappLink(`Hello, I would like to register for the "${c.title}".`)} target="_blank" rel="noreferrer">Register on WhatsApp</Button>
            )}
          </div>
        ))}
      </div>
    </>
  )
}
export function Camps() {
  return (
    <>
      <PageHeader title="Health Camps" text="Community checkups and awareness events organised by our team." />
      <Body><CampGroup title="Upcoming camps" status="upcoming" /><CampGroup title="Previous camps" status="previous" /></Body>
    </>
  )
}

/* ---------- Blog ---------- */
export function Blog() {
  return (
    <>
      <PageHeader title="Health Blog" text="Health tips and awareness articles from our care team." />
      <Body>
        <div className="grid gap-4 md:grid-cols-3">
          {blogPosts.map((p) => (
            <Link key={p.slug} to={`/blog/${p.slug}`} className={`${card} transition hover:-translate-y-0.5 hover:shadow-card`}>
              <span className="badge bg-brand-50 text-brand-700">{p.category}</span>
              <h3 className="mt-3 text-lg">{p.title}</h3>
              <p className="mt-2 text-sm text-ink-soft">{p.excerpt}</p>
              <p className="mt-4 text-xs font-semibold text-ink-faint">{p.readTime}</p>
            </Link>
          ))}
        </div>
      </Body>
    </>
  )
}

export function BlogPost() {
  const { slug } = useParams()
  const post = blogPosts.find((p) => p.slug === slug)
  if (!post) return <Body><h1 className="text-4xl">Article not found</h1><Button to="/blog" variant="secondary" className="mt-6">Back to blog</Button></Body>
  return (
    <>
      <PageHeader title={post.title} text={`${post.category} · ${post.readTime}`} />
      <Container className="max-w-3xl py-12">
        {post.body.map((para, i) => <p key={i} className="mb-5 text-lg text-ink-soft">{para}</p>)}
        <Button to="/blog" variant="secondary">Back to blog</Button>
      </Container>
    </>
  )
}

/* ---------- Seasonal health ---------- */
const sIcon = { rain: CloudRain, sun: Sun, snow: Snowflake }
export function SeasonalHealth() {
  return (
    <>
      <PageHeader title="Seasonal Health" text="Simple prevention tips for each season, and the services that can help." />
      <Body>
        <div className="grid gap-4 lg:grid-cols-3">
          {seasons.map((s) => {
            const Icon = sIcon[s.icon]
            return (
              <div key={s.title} className={card}>
                <Icon className="h-8 w-8 text-brand-500" aria-hidden />
                <h3 className="mt-3">{s.title}</h3>
                <p className="mt-1 text-sm text-ink-soft">{s.intro}</p>
                <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm text-ink-soft">{s.tips.map((t) => <li key={t}>{t}</li>)}</ul>
                <p className="mt-5 text-sm font-semibold text-ink">Related services</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {s.services.map((x) => <Link key={x.label} to={x.to} className="badge bg-mint-100 text-mint-700 hover:bg-mint-200">{x.label}</Link>)}
                </div>
              </div>
            )
          })}
        </div>
        <p className="mt-8 text-sm text-ink-soft">This is general information, not medical advice. If you feel unwell, consult a doctor.</p>
      </Body>
    </>
  )
}

/* ---------- FAQ ---------- */
export function Faq() {
  return (
    <>
      <PageHeader title="Frequently Asked Questions" text="Quick answers about booking, visits and cancellations." />
      <Container className="max-w-3xl py-12"><Accordion items={[...faqs, ...moreFaqs]} /></Container>
    </>
  )
}

/* ---------- Careers ---------- */
export function Careers() {
  return (
    <>
      <PageHeader title="Careers" text="Join our team of doctors, nurses and healthcare professionals." />
      <Body>
        <div className="grid gap-4 md:grid-cols-2">
          {jobs.map((j) => (
            <div key={j.id} className={card}>
              <h3>{j.title}</h3>
              <p className="mt-1 text-sm text-ink-soft">{j.summary}</p>
              <ul className="mt-4 flex flex-wrap gap-2 text-xs font-semibold">
                <li className="badge bg-brand-50 text-brand-700"><Briefcase className="mr-1 h-3.5 w-3.5" aria-hidden />{j.type}</li>
                <li className="badge bg-surface-tint text-ink-soft">{j.location}</li>
                <li className="badge bg-surface-tint text-ink-soft">{j.experience}</li>
              </ul>
              <Button size="sm" className="mt-5" href={`mailto:${site.email}?subject=${encodeURIComponent('Application: ' + j.title)}`}>Apply by email</Button>
            </div>
          ))}
        </div>
      </Body>
    </>
  )
}

/* ---------- Contact (form opens WhatsApp, so it works before Supabase) ---------- */
export function Contact() {
  const [f, setF] = useState({ name: '', phone: '', message: '' })
  const [err, setErr] = useState({})
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const submit = (e) => {
    e.preventDefault()
    const er = {}
    if (f.name.trim().length < 2) er.name = 'Enter your name.'
    if (!/^[+\d][\d\s-]{7,14}$/.test(f.phone.trim())) er.phone = 'Enter a valid phone number.'
    if (f.message.trim().length < 5) er.message = 'Write a short message.'
    setErr(er)
    if (Object.keys(er).length) return
    window.open(whatsappLink(`Hello, I am ${f.name.trim()} (${f.phone.trim()}). ${f.message.trim()}`), '_blank', 'noreferrer')
  }
  const info = [
    { icon: Phone, l: 'Phone', v: site.phone, href: telLink },
    { icon: MessageCircle, l: 'WhatsApp', v: 'Chat with our team', href: whatsappLink(), ext: true },
    { icon: Mail, l: 'Email', v: site.email, href: `mailto:${site.email}` },
    { icon: MapPin, l: 'Address', v: site.address },
  ]
  return (
    <>
      <PageHeader title="Contact Us" text="Questions about a service or a booking? We are happy to help." />
      <Body>
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="space-y-3">
            {info.map(({ icon: Icon, l, v, href, ext }) => {
              const inner = <><Icon className="h-6 w-6 shrink-0 text-brand-600" aria-hidden /><span><span className="block text-sm text-ink-faint">{l}</span><span className="font-semibold text-ink">{v}</span></span></>
              return href
                ? <a key={l} href={href} {...(ext ? { target: '_blank', rel: 'noreferrer' } : {})} className={`${card} flex items-center gap-4 hover:shadow-card`}>{inner}</a>
                : <div key={l} className={`${card} flex items-center gap-4`}>{inner}</div>
            })}
            <div className={card}>
              <p className="font-semibold text-ink">Business hours</p>
              <ul className="mt-2 space-y-1 text-sm text-ink-soft">{hours.map((h) => <li key={h.d} className="flex justify-between gap-4"><span>{h.d}</span><span>{h.t}</span></li>)}</ul>
            </div>
          </div>

          <form onSubmit={submit} noValidate className={`${card} space-y-4`}>
            <div><label className="field-label" htmlFor="c-name">Your name</label><input id="c-name" className="field" value={f.name} onChange={set('name')} />{err.name && <p className="field-error">{err.name}</p>}</div>
            <div><label className="field-label" htmlFor="c-phone">Phone number</label><input id="c-phone" className="field" value={f.phone} onChange={set('phone')} />{err.phone && <p className="field-error">{err.phone}</p>}</div>
            <div><label className="field-label" htmlFor="c-msg">Message</label><textarea id="c-msg" rows={4} className="field" value={f.message} onChange={set('message')} />{err.message && <p className="field-error">{err.message}</p>}</div>
            <Button type="submit" className="w-full">Send on WhatsApp</Button>
            <p className="text-xs text-ink-faint">This opens WhatsApp with your message ready to send. A saved contact form comes with the Supabase step.</p>
          </form>
        </div>
      </Body>
    </>
  )
}