// Programme content, kept separate from presentation.
// Photographs live in /public/images/programmes (AVIF + JPEG, 800w and 1280w).
// They are AI-generated ILLUSTRATIVE images, not photos of real CapFolio students or staff.
const photo = (base) => ({
  avif: `/images/programmes/${base}-800.avif 800w, /images/programmes/${base}-1280.avif 1280w`,
  jpg: `/images/programmes/${base}-800.jpg 800w, /images/programmes/${base}-1280.jpg 1280w`,
  src: `/images/programmes/${base}-1280.jpg`,
  width: 1280,
  height: 720,
})
export const PROGRAMMES_INTRO = {
  eyebrow: 'Learning Programmes',
  before: 'A structured learning journey',
  line2: 'for every stage of your ',
  accent: 'trading career.',
  description:
    'From building a strong foundation to real market exposure, choose the programme that fits your goals.',
  availability: 'Available online & in person',
}

export const PROGRAMMES = [
  {
    id: 'beginner',
    number: '01',
    title: ['Beginner', 'Programme'],
    description: 'Build a foundation in personal finance, investing and the fundamentals of financial markets.',
    image: photo('beginner-programme-learning'),
    alt: 'A learner writing notes beside an open laptop in a bright classroom, with other learners studying behind her',
  },
  {
    id: 'market-learners',
    number: '02',
    title: ['Market', 'Learners'],
    description:
      'Develop your understanding of market behaviour, analysis and trading concepts through guided learning.',
    image: photo('market-learners-mentor-chart'),
    alt: 'A mentor pointing to a candlestick chart on a monitor while a seated learner takes notes',
  },
  {
    id: 'live-trading',
    number: '03',
    title: ['Live', 'Trading Hub'],
    description:
      'Explore guided live market sessions and develop a stronger understanding of market activity through practical exposure.',
    image: photo('live-trading-hub-group-session'),
    alt: 'A mentor and a small group of learners in discussion around a table, with a market chart on the wall screen',
  },
]
