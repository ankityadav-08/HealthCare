// DUMMY CONTENT for building/reviewing the UI. Replace with Supabase (admin-managed) in step 2/4.
export const blogPosts = [
  {
    slug: 'monsoon-health-tips',
    title: '5 simple ways to stay healthy this monsoon',
    category: 'Seasonal health',
    readTime: '4 min read',
    excerpt: 'Small daily habits that lower the risk of seasonal infections.',
    body: [
      'The monsoon brings relief from the heat, but also more stomach infections, colds and mosquito-borne illness.',
      'Drink boiled or filtered water, eat freshly cooked food, and wash your hands before meals. Avoid letting water collect around your home, since standing water attracts mosquitoes.',
      'If a fever lasts more than two or three days, or you feel very unwell, please see a doctor. This article is general information and not a diagnosis.',
    ],
  },
  {
    slug: 'when-to-choose-home-nursing',
    title: 'When is home nursing a good choice?',
    category: 'Home nursing',
    readTime: '3 min read',
    excerpt: 'Dressings, injections and recovery care can often be done safely at home.',
    body: [
      'Home nursing suits people who need regular, routine care but do not need to stay in a hospital, such as dressing changes, prescribed injections or care after surgery.',
      'A nurse visiting at home saves travel, especially for older family members or anyone with limited mobility.',
      'Always follow the treatment your doctor has prescribed. A nurse carries out that plan and does not replace medical advice.',
    ],
  },
  {
    slug: 'preparing-for-a-home-blood-test',
    title: 'How to prepare for a home blood test',
    category: 'Lab tests',
    readTime: '3 min read',
    excerpt: 'A few simple steps help your sample collection go smoothly.',
    body: [
      'Check with your doctor or the lab whether the test needs fasting, and follow their instructions.',
      'Keep your prescription or test request ready, and wear a top with sleeves that roll up easily.',
      'Our technician will collect the sample at your home and send it to the lab for processing.',
    ],
  },
]

export const campList = [
  { id: 1, title: 'General Health Checkup Camp', status: 'upcoming', date: 'Sample date: to be announced', time: '9:00 AM – 1:00 PM', location: 'Community hall (sample location)', details: 'Basic screening and a short consultation with a doctor.' },
  { id: 2, title: 'Senior Citizens Wellness Camp', status: 'upcoming', date: 'Sample date: to be announced', time: '10:00 AM – 2:00 PM', location: 'Community centre (sample location)', details: 'Checkups and guidance for older adults.' },
  { id: 3, title: 'Blood Sample Collection Drive', status: 'previous', date: 'Sample: previous month', time: '8:00 AM – 12:00 PM', location: 'Residential society (sample location)', details: 'Home-style sample collection for a group of residents.' },
]

export const seasons = [
  { icon: 'rain', title: 'Monsoon', intro: 'More infections spread during the rains.',
    tips: ['Drink boiled or filtered water', 'Eat freshly cooked food', 'Do not let water stand around your home', 'See a doctor if fever lasts more than 2–3 days'],
    services: [{ label: 'Doctor Consultation', to: '/services?category=doctor' }, { label: 'Home Blood Collection', to: '/services?category=lab-tests' }] },
  { icon: 'sun', title: 'Summer', intro: 'Heat and dehydration need extra care, especially for children and older adults.',
    tips: ['Drink water regularly through the day', 'Avoid going out in the afternoon heat', 'Wear light, loose clothing', 'Watch for signs of heat exhaustion'],
    services: [{ label: 'Nursing Visits', to: '/services?category=home-nursing' }, { label: 'Doctor Consultation', to: '/services?category=doctor' }] },
  { icon: 'snow', title: 'Winter', intro: 'Cold weather can worsen breathing problems and joint pain.',
    tips: ['Keep warm and avoid sudden cold exposure', 'Ask your doctor about seasonal vaccinations', 'Stay gently active indoors', 'Keep your regular medicines on schedule'],
    services: [{ label: 'Physiotherapy', to: '/services?category=home-nursing' }, { label: 'Nursing Visits', to: '/services?category=home-nursing' }] },
]

export const jobs = [
  { id: 1, title: 'Registered Nurse (Home Care)', type: 'Full-time', location: 'Home visits', experience: '1+ years', summary: 'Provide injections, dressings and nursing care at patients\u2019 homes.' },
  { id: 2, title: 'Physiotherapist', type: 'Full-time', location: 'Home visits', experience: '1+ years', summary: 'Deliver guided recovery and mobility sessions at home.' },
  { id: 3, title: 'Visiting General Physician', type: 'Part-time', location: 'Home visits', experience: '3+ years', summary: 'Consult patients at home as part of our doctor service.' },
  { id: 4, title: 'Sample Collection Technician', type: 'Full-time', location: 'Home visits', experience: '6+ months', summary: 'Collect blood samples safely and deliver them to the lab.' },
]

export const moreFaqs = [
  { q: 'Can I book for a family member?', a: 'Yes. Enter their name, phone number and home address when you send the request.' },
  { q: 'What should I keep ready for the visit?', a: 'Your prescription or doctor\u2019s notes, a list of current medicines, and any earlier reports related to the service.' },
  { q: 'Do you serve my area?', a: 'Enter your address when you book and we will confirm whether we can serve it.' },
]

export const hours = [
  { d: 'Monday – Saturday', t: '8:00 AM – 8:00 PM' },
  { d: 'Sunday', t: '9:00 AM – 2:00 PM' },
]