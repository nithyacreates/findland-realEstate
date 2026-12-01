// ─────────────────────────────────────────────────────────────
//  Findland Realty – site content
//  Everything here is PLACEHOLDER content. Replace it with your
//  real details; the website updates automatically.
// ─────────────────────────────────────────────────────────────

export const contact = {
  phone: '+91 98470 00000',        // shown on the site
  whatsapp: '919847000000',        // digits only, with country code (used for wa.me links)
  email: 'hello@findlandrealty.in',
  // Contact form via EmailJS (https://www.emailjs.com). Paste the three values from your
  // EmailJS account here and the form emails you directly (see README → "Contact form").
  // While any of them is empty, "Send message" opens the visitor's email app addressed to `email`.
  emailjs: {
    serviceId: 'service_1uws67i',   // Email Services → your service → Service ID   (e.g. service_ab12cd3)
    templateId: 'template_p63b6pe',  // Email Templates → your template → Template ID (e.g. template_xy98zw7)
    publicKey: 'aA2tI8ZfaPW3JE6xp',   // Account → General → Public Key
  },
  address: 'Swaraj Round, Thrissur, Kerala 680001',
  hours: 'Mon – Sat, 9:30 am – 6:30 pm',
  mapUrl: 'https://maps.google.com/?q=Swaraj+Round+Thrissur',
}

export const stats = [
  { value: '14', label: 'Years in Thrissur' },
  { value: '320+', label: 'Homes found' },
  { value: '60+', label: 'Villages we know' },
  { value: '98%', label: 'Clients who refer us' },
]

export const services = [
  {
    icon: 'search',
    image: '/images/services/find.jpg',
    title: 'Find your home',
    text: 'Handpicked Kerala homes, matched to the way you want to live.',
  },
  {
    icon: 'sell',
    image: '/images/services/sell.jpg',
    title: 'Sell with care',
    text: 'Honest pricing and quiet marketing to the right buyers.',
  },
  {
    icon: 'papers',
    image: '/images/services/papers.jpg',
    title: 'Paperwork, handled',
    text: 'Title checks, registration and home loans in one place.',
  },
  {
    icon: 'restore',
    image: '/images/services/restore.jpg',
    title: 'Restore and renew',
    text: 'Trusted craftsmen who refresh old homes without losing their soul.',
  },
]

export const reviews = [
  {
    quote: 'They found us a tharavad near Ollur that felt like home the moment we stepped onto the veranda.',
    name: 'Anjali & Vivek Menon',
    place: 'Ollur',
  },
  {
    quote: 'Calm, patient and honest. Every document was checked before we even asked.',
    name: 'Thomas Varghese',
    place: 'Irinjalakuda',
  },
  {
    quote: 'We sold my grandmother’s house to a family who truly loves it. That meant everything.',
    name: 'Dr. Lakshmi Nair',
    place: 'Guruvayur',
  },
]

// Large photos (in /public/images). Replace these files with your own photos any time.
export const images = {
  homeHero: {
    src: '/images/home-hero.jpg',
    alt: 'Two-storey Kerala home with tiled gables and a glowing porch over a wet stone driveway at dusk',
  },
  about: {
    src: '/images/about.jpg',
    alt: 'Kerala home with tiled roofs and a stone courtyard wall among coconut palms',
  },
  listingsHero: {
    src: '/images/listings-hero.jpg',
    alt: 'Traditional Kerala courtyard home with a pillared entrance pavilion at dusk',
  },
  contact: {
    src: '/images/contact.jpg',
    alt: 'White-walled courtyard with a timber screen and a granite path over a lily pond',
  },
}

// Small rounded photos set into the About statement.
export const statementPhotos = [
  { src: '/images/pills/veranda.jpg', alt: 'Lamp-lit veranda' },
  { src: '/images/pills/courtyard.jpg', alt: 'Shaded courtyard' },
  { src: '/images/pills/cottage.jpg', alt: 'Tiled cottage in a garden' },
]
