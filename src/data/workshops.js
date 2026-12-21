// Section 07 — Workshops & Contact: content, separate from presentation.
// Contact details and the three enquiry actions come from ./site.js.
//
// Do not add dates, venues, speakers, fees, seat numbers or availability until CapFolio
// confirms them. While UPCOMING is empty the section shows NO_DATES instead.

export const WORKSHOPS_INTRO = {
  eyebrow: 'Connect with CapFolio',
  lines: ['Take the next step'],
  accent: ['in your learning journey.'],
  description:
    'Explore upcoming workshops, ask about online and in-person learning, or speak with the CapFolio team about the right programme for you.',
}

/** The two workshop formats: labels only — no invented details. */
export const SESSIONS = [
  { id: 'webinars', kind: 'Online', title: 'Webinars' },
  { id: 'workshops', kind: 'In person', title: 'Workshops' },
]

// Confirmed upcoming sessions only. Shape: { id, date: '2027-01-20', label: '20 January 2027',
// format: 'online' | 'in-person', title: 'Session title' }
export const UPCOMING = []

export const NO_DATES = 'Details of upcoming sessions are available through our team.'
