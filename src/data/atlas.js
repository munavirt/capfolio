// Section 04 — What You'll Learn: content, separate from presentation.
// Photographs live in /public/images/learning-atlas (AVIF + JPEG). They are AI-generated
// ILLUSTRATIVE images, not photographs of real CapFolio students, staff or sessions.
//
// A subject with `image: null` shows its illustrative line-art plate (`plate`) instead.
// To add a photograph later: drop `<name>-900/-1600` .avif + .jpg files into the folder
// and set `image: photo('<name>', 1600, 1200)` — no component changes needed.

import personalFinance from '../assets/personal-finance.webp'

const photo = (base, width, height) => {
  const small = width > 1200 ? 900 : 800
  return {
    avif: `/images/learning-atlas/${base}-${small}.avif ${small}w, /images/learning-atlas/${base}-${width}.avif ${width}w`,
    jpg: `/images/learning-atlas/${base}-${small}.jpg ${small}w, /images/learning-atlas/${base}-${width}.jpg ${width}w`,
    src: `/images/learning-atlas/${base}-${width}.jpg`,
    width,
    height,
  }
}

export const ATLAS_INTRO = {
  eyebrow: "What You'll Learn",
  lines: ['Build your', 'understanding of'],
  accent: 'the markets.',
  description:
    'Explore the essential knowledge areas that form the foundation of informed financial decisions and market participation.',
}

export const SUBJECTS = [
  {
    id: 'personal-finance',
    number: '01',
    title: 'Personal Finance',
    description: 'Money management, financial planning and investing fundamentals.',
    image: { src: personalFinance, width: 1343, height: 1171 },
    alt: 'A mentor pointing at a laptop screen while a learner listens thoughtfully at a shared desk',
  },
  {
    id: 'indian-stock-market',
    number: '02',
    title: 'Indian Stock Market',
    description: 'Market structure, exchanges and how stocks are traded.',
    image: photo('indian-stock-market-analyst', 1600, 1200),
    alt: 'A learner studying stock price charts on a large monitor in a bright office',
  },
  {
    id: 'equity-derivatives',
    number: '03',
    title: 'Equity & Derivatives',
    description: 'Equity instruments, derivatives and their underlying concepts.',
    image: null,
    plate: 'derivatives',
    alt: 'Illustration: a stock price line beside the angled pay-off lines used to explain derivative contracts',
  },
  {
    id: 'global-forex',
    number: '04',
    title: 'Global Forex',
    description: 'Currency markets and the factors that influence exchange rates.',
    image: null,
    plate: 'forex',
    alt: 'Illustration: exchange-rate lines for several currencies moving across a world grid',
  },
  {
    id: 'risk-management',
    number: '05',
    title: 'Risk Management',
    description: 'Position sizing, trading plans and capital protection.',
    image: null,
    plate: 'risk',
    alt: 'Illustration: capital divided into position sizes, with a dashed protective limit beneath a price line',
  },
]
