import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X, ChevronDown, HousePlus } from 'lucide-react'
import Container from '../ui/Container.jsx'
import Button from '../ui/Button.jsx'
import { site, navLinks } from '../../config/site.js'

const linkCls = ({ isActive }) =>
  `rounded-control px-2.5 py-2 text-sm font-semibold transition-colors ${
    isActive ? 'bg-brand-50 text-brand-700' : 'text-ink-soft hover:text-brand-700'
  }`

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [svc, setSvc] = useState(false)
  const [mobileSvc, setMobileSvc] = useState(false)
  const loc = useLocation()
  const ddRef = useRef(null)

  useEffect(() => { setOpen(false); setSvc(false) }, [loc.pathname, loc.search])
  useEffect(() => {
    const h = (e) => ddRef.current && !ddRef.current.contains(e.target) && setSvc(false)
    document.addEventListener('mousedown', h)
    return () => document.removeEventListener('mousedown', h)
  }, [])

  return (
    <header className="sticky top-0 z-40 border-b border-surface-line bg-white/95 backdrop-blur">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link to="/" className="flex shrink-0 items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-control bg-brand-600 text-white">
            <HousePlus className="h-5 w-5" aria-hidden />
          </span>
          <span className="font-display text-xl font-semibold text-ink">{site.name}</span>
        </Link>

        <nav className="hidden items-center xl:flex" aria-label="Main">
          {navLinks.map((l) =>
            l.children ? (
              <div key={l.label} ref={ddRef} className="relative" onMouseEnter={() => setSvc(true)} onMouseLeave={() => setSvc(false)}>
                <button
                  className="flex items-center gap-1 rounded-control px-2.5 py-2 text-sm font-semibold text-ink-soft hover:text-brand-700"
                  aria-expanded={svc} aria-haspopup="true" onClick={() => setSvc((v) => !v)}
                >
                  {l.label}
                  <ChevronDown className={`h-4 w-4 transition-transform ${svc ? 'rotate-180' : ''}`} aria-hidden />
                </button>
                {svc && (
                  <div className="absolute left-0 top-full w-60 pt-2">
                    <div className="rounded-card border border-surface-line bg-white p-2 shadow-lift">
                      {l.children.map((c) => (
                        <Link key={c.to} to={c.to} className="block rounded-control px-3 py-2 text-sm font-medium text-ink hover:bg-brand-50 hover:text-brand-700">{c.label}</Link>
                      ))}
                      <Link to="/services" className="mt-1 block rounded-control border-t border-surface-line px-3 py-2 pt-3 text-sm font-semibold text-brand-700 hover:bg-brand-50">View all services</Link>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <NavLink key={l.to} to={l.to} end={l.to === '/'} className={linkCls}>{l.label}</NavLink>
            )
          )}
        </nav>

        <div className="hidden items-center gap-2 xl:flex">
          <Button to="/login" variant="ghost" size="sm">Log in</Button>
          <Button to="/book" size="sm">Book Now</Button>
        </div>

        <button
          className="grid h-10 w-10 place-items-center rounded-control text-ink xl:hidden"
          onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X /> : <Menu />}
        </button>
      </Container>

      {open && (
        <div id="mobile-menu" className="max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-surface-line bg-white xl:hidden">
          <Container className="flex flex-col gap-1 py-4">
            {navLinks.map((l) =>
              l.children ? (
                <div key={l.label}>
                  <button className="flex w-full items-center justify-between rounded-control px-3 py-2 text-sm font-semibold text-ink-soft" aria-expanded={mobileSvc} onClick={() => setMobileSvc((v) => !v)}>
                    {l.label}<ChevronDown className={`h-4 w-4 transition-transform ${mobileSvc ? 'rotate-180' : ''}`} aria-hidden />
                  </button>
                  {mobileSvc && (
                    <div className="ml-3 flex flex-col border-l border-surface-line pl-2">
                      {l.children.map((c) => <Link key={c.to} to={c.to} className="rounded-control px-3 py-2 text-sm text-ink hover:bg-brand-50">{c.label}</Link>)}
                      <Link to="/services" className="rounded-control px-3 py-2 text-sm font-semibold text-brand-700">View all services</Link>
                    </div>
                  )}
                </div>
              ) : (
                <NavLink key={l.to} to={l.to} end={l.to === '/'} className={({ isActive }) => `rounded-control px-3 py-2 text-sm font-semibold ${isActive ? 'bg-brand-50 text-brand-700' : 'text-ink-soft'}`}>{l.label}</NavLink>
              )
            )}
            <div className="mt-3 grid grid-cols-2 gap-2">
              <Button to="/login" variant="secondary">Log in</Button>
              <Button to="/book">Book Now</Button>
            </div>
          </Container>
        </div>
      )}
    </header>
  )
}
