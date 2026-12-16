// Programme content, kept separate from presentation.
// Image files live in /public/images/programmes — overwrite them to swap photography.
export const PROGRAMMES_INTRO = {
  eyebrow: 'Learning Programmes',
  before: 'A structured learning journey',
  line2: 'for every stage of your ',
  accent: 'trading career.',
  description:
    'From building a strong foundation to real market exposure, choose the programme that fits your goals.',
}

export const PROGRAMMES = [
  {
    id: 'beginner',
    number: '01',
    title: ['Beginner', 'Programme'],
    description: 'Build a strong foundation in finance, markets and investing.',
    image: '/images/programmes/beginner-programme-learning.jpg',
    alt: 'A student taking notes while studying at a laptop in a bright classroom',
    href: '#programmes',
  },
  {
    id: 'market-learners',
    number: '02',
    title: ['Market', 'Learners'],
    description:
      'Develop practical market knowledge, understand market behaviour and explore trading strategies.',
    image: '/images/programmes/market-learners-mentor-chart.jpg',
    alt: 'A mentor explaining a candlestick chart to a student at a monitor',
    href: '#programmes',
  },
  {
    id: 'live-trading',
    number: '03',
    title: ['Live', 'Trading Hub'],
    description:
      'Apply your learning through guided live market sessions and practical market exposure.',
    image: '/images/programmes/live-trading-hub-group-session.jpg',
    alt: 'A small group of learners and a mentor discussing a market screen',
    href: '#programmes',
  },
]
