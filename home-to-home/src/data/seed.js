// TEMPORARY placeholder content so the UI can be built and reviewed.
// Step 2 replaces every export here with Supabase queries managed from the admin panel.
// Testimonials and professionals are intentionally empty: no invented people or reviews.
import { HeartPulse, Pill, FlaskConical, Stethoscope, Building2 } from 'lucide-react'

export const serviceCategories = [
  { slug: 'home-nursing', name: 'Home Nursing', icon: HeartPulse, blurb: 'Injections, dressings, IV care and nursing visits.' },
  { slug: 'pharmacy', name: 'Pharmacy', icon: Pill, blurb: 'Prescribed medicines delivered to your door.' },
  { slug: 'lab-tests', name: 'Lab Tests', icon: FlaskConical, blurb: 'Blood sample collection at home.' },
  { slug: 'doctor', name: 'Doctor', icon: Stethoscope, blurb: 'Doctor consultations and home visits.' },
  { slug: 'hospital', name: 'Hospital', icon: Building2, blurb: 'Support for hospital-related care needs.' },
]

export const featuredServices = [
  { slug: 'iv-cannulation', name: 'IV Cannulation', category: 'Home Nursing', text: 'Trained nurse places the cannula safely at home.' },
  { slug: 'injection-service', name: 'Injection Service', category: 'Home Nursing', text: 'Prescribed injections given by a qualified nurse.' },
  { slug: 'wound-dressing', name: 'Wound Dressing', category: 'Home Nursing', text: 'Clean, careful dressing changes without a clinic trip.' },
  { slug: 'home-blood-collection', name: 'Home Blood Collection', category: 'Lab Tests', text: 'Sample collected at home and sent to the lab.' },
  { slug: 'doctor-consultation', name: 'Doctor Consultation', category: 'Doctor', text: 'Consult a doctor from the comfort of your home.' },
  { slug: 'physiotherapy', name: 'Physiotherapy', category: 'Home Nursing', text: 'Guided sessions for recovery and mobility.' },
]

export const seasonal = [
  { icon: 'rain', title: 'Monsoon care', text: 'Safe water, clean food and early attention to fever and infections.' },
  { icon: 'sun', title: 'Summer care', text: 'Hydration, heat protection and care for children and the elderly.' },
  { icon: 'snow', title: 'Winter care', text: 'Warmth, vaccinations and support for breathing and joint comfort.' },
]

export const faqs = [
  { q: 'How do I book a service?', a: 'Choose a service, fill in your date, time and address, and submit the request. You will get a booking number straight away.' },
  { q: 'Is my appointment confirmed immediately?', a: 'No. Every booking is a request. Our team checks availability and confirms it, and you can follow the status in your dashboard.' },
  { q: 'Who will visit my home?', a: 'Our own team of trained medical professionals. We assign someone suitable for your service when we confirm.' },
  { q: 'Can I cancel or change a booking?', a: 'You can send a cancellation request from My Appointments. Our team will confirm it.' },
  { q: 'Do you provide emergency care?', a: 'No. Home to Home is not an emergency service. In an emergency, call your local emergency number or go to the nearest hospital.' },
]

export const testimonials = []   // filled from Supabase (admin-managed)
export const professionals = []  // filled from Supabase (admin-managed)
export const camps = []          // filled from Supabase (admin-managed)
