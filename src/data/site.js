// Central site configuration: contact details, enquiry links and navigation.
// Every phone / WhatsApp / email / location reference on the page reads from here.
// VERIFY these details with CapFolio before launch.

export const CONTACT = {
  phoneDisplay: '+91 92922 92232',
  phoneE164: '+919292292232',
  whatsappNumber: '919292292232', // digits only, country code first
  email: 'capfolio.finschool@gmail.com',
  locality: 'Kondotty',
  district: 'Malappuram',
  region: 'Kerala',
  country: 'India',
}

export const LOCATION_SHORT = `${CONTACT.locality}, ${CONTACT.district}, ${CONTACT.region}`
export const LOCATION_FULL = `${LOCATION_SHORT}, ${CONTACT.country}`

export const DEFAULT_ENQUIRY =
  'Hello CapFolio, I would like a free consultation about your trading programmes.'

/** wa.me link, optionally with a pre-filled message. */
export const whatsappLink = (message) =>
  `https://wa.me/${CONTACT.whatsappNumber}${message ? `?text=${encodeURIComponent(message)}` : ''}`

export const PHONE_LINK = `tel:${CONTACT.phoneE164}`
export const EMAIL_LINK = `mailto:${CONTACT.email}`
export const emailLink = (subject) =>
  `${EMAIL_LINK}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`

export const CONSULTATION_LINK = whatsappLink(DEFAULT_ENQUIRY)

/** Pre-filled WhatsApp enquiry naming one programme. */
export const programmeEnquiry = (name) =>
  whatsappLink(`Hello CapFolio, I would like to know more about CapFolio’s ${name} (online or in person).`)

/** The three enquiry actions of the Workshops & Contact section. */
export const ENQUIRIES = [
  {
    id: 'programmes',
    label: 'Enquire About Programmes',
    message:
      'Hello CapFolio, I would like to know about the Beginner Programme, Market Learners and Live Trading Hub, online and in person.',
  },
  {
    id: 'workshops',
    label: 'Enquire About Workshops',
    message: 'Hello CapFolio, could you share details of your upcoming online webinars and in-person workshops?',
  },
  {
    id: 'talk',
    label: 'Talk to CapFolio',
    message: 'Hello CapFolio, I would like to speak with your team about which programme is right for me.',
  },
]

/** Header navigation, desktop and mobile: every section, in page order. */
export const NAV = [
  { label: 'Philosophy', href: '#philosophy' },
  { label: 'Programmes', href: '#programmes' },
  { label: 'Curriculum', href: '#curriculum' },
  { label: 'Learning Formats', href: '#learning-formats' },
  { label: 'Experience', href: '#experience' },
  { label: 'Workshops', href: '#workshops' },
  { label: 'Contact', href: '#contact' },
]

// Official social profiles. Leave empty until CapFolio confirms real URLs —
// they are published only in the page's structured data (see Footer.jsx).
// Example: { label: 'Instagram', href: 'https://instagram.com/…' }
export const SOCIAL = []

export const DISCLAIMER =
  'CapFolio provides trading education and mentorship. Its content is for educational purposes only and does not constitute investment advice or a recommendation to buy or sell financial instruments. Trading and investing involve risk, and no profits or returns are guaranteed.'
