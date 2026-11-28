import { Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout.jsx'
import Home from './pages/Home.jsx'
import Placeholder from './pages/Placeholder.jsx'
import { About, Camps, Blog, BlogPost, SeasonalHealth, Faq, Careers, Contact } from './pages/PublicPages.jsx'

const P = (title, step) => <Placeholder title={title} phase={step} />

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="services" element={P('Our Home Healthcare Services', 'step 2')} />
        <Route path="services/:id" element={P('Service Details', 'step 2')} />
        <Route path="camps" element={<Camps />} />
        <Route path="blog" element={<Blog />} />
        <Route path="blog/:slug" element={<BlogPost />} />
        <Route path="seasonal-health" element={<SeasonalHealth />} />
        <Route path="faq" element={<Faq />} />
        <Route path="careers" element={<Careers />} />
        <Route path="contact" element={<Contact />} />
        <Route path="login" element={P('Log in', 'step 3')} />
        <Route path="register" element={P('Create account', 'step 3')} />
        <Route path="book" element={P('Book Appointment', 'step 3')} />
        <Route path="dashboard" element={P('My Dashboard', 'step 3')} />
        <Route path="appointments" element={P('My Appointments', 'step 3')} />
        <Route path="*" element={P('Page not found', 'n/a')} />
      </Route>
    </Routes>
  )
}