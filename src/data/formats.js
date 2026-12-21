// Section 05 — Learning Formats: content, separate from presentation.
//
// Both formats apply to all three programmes. Do not add schedules, recorded-lesson access,
// session frequency, durations, facilities or batch sizes until CapFolio confirms them.
//
// Images are AI-generated ILLUSTRATIVE imagery (Canva) already used elsewhere in the project,
// not photographs of real CapFolio students, mentors or sessions.

export const FORMATS_INTRO = {
  eyebrow: 'Learn with CapFolio',
  lines: ['Choose how'],
  accent: ['you learn.'],
  description:
    "Explore CapFolio's trading programmes online or through in-person learning sessions. Choose the format that suits your schedule and learning preferences.",
}

export const FORMATS = [
  {
    id: 'online',
    number: '01',
    title: 'Online Learning',
    description: 'Learn through an online format with access to guided programme content.',
    // photographic cut-out, composed on a studio backdrop
    cutout: {
      webp: '/images/hero/characters/hero-laptop-learner.webp',
      png: '/images/hero/characters/hero-laptop-learner.png',
      width: 1000,
      height: 708,
    },
    alt: 'Illustrative image: a learner seated with a laptop, following programme content online',
  },
  {
    id: 'in-person',
    number: '02',
    title: 'In-Person Learning',
    description: 'Take part in face-to-face learning sessions in a focused learning environment.',
    photo: {
      src: '/images/lifetime-privileges/capfolio-community.webp',
      srcSet:
        '/images/lifetime-privileges/capfolio-community-1200.webp 1200w, /images/lifetime-privileges/capfolio-community.webp 2400w',
      width: 2400,
      height: 1200,
    },
    alt: 'Illustrative image: a mentor in conversation with a small group of adult learners around a shared table',
  },
]

export const FORMATS_NOTE = {
  lead: 'Both formats are offered for',
  programmes: ['Beginner Programme', 'Market Learners', 'Live Trading Hub'],
}
