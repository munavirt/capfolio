import { useEffect, useRef } from 'react'
import { ArrowDown } from 'lucide-react'
import Wordmark from './Wordmark.jsx'
import HeroPerson from './HeroPerson.jsx'

/** Words split into mask-wrapped lines so GSAP can reveal them. */
function Line({ children, className = '' }) {
  return (
    <span className={`mask ${className}`}>
      <span className="mask__in">{children}</span>
    </span>
  )
}

export default function Hero({ layout }) {
  return (
    <div className="hero" id="top">
      {/* hanging lamp + light cone */}
      <div className="hero__lamp" aria-hidden>
        <div className="hero__cone" />
        <div className="hero__cord" />
        <svg className="hero__shade" viewBox="0 0 80 50">
          <path d="M8 46 C8 24 22 12 33 8 L33 2 L47 2 L47 8 C58 12 72 24 72 46 Z" fill="#1d4a30" />
          <ellipse cx="40" cy="46" rx="32" ry="4" fill="#ffffff" />
          <ellipse cx="40" cy="45" rx="14" ry="3" fill="#ffffff" />
        </svg>
      </div>

      <div className="hero__top">
        <div className="hero__eyebrow">
          <span className="rule rule--l" />
          <span className="hero__eyebrow-text">FinSchool &amp; Trading Academy</span>
          <span className="rule rule--r" />
        </div>
        <h1 className="hero__headline">
          <Line>Financial education and practical learning</Line>{' '}
          <Line>for the real markets.</Line>
        </h1>
      </div>

      <div className="hero__art" data-layout={layout}>
        <div className="wm">
          <div className="wm__clip">
            <Wordmark layout={layout} />
          </div>
        </div>

        <HeroPerson variant="walker" file="hero-walking-learner" width={552} height={1000} depth={1.0} />
        <HeroPerson variant="laptop" file="hero-laptop-learner" width={1000} height={708} depth={0.7} />
        <HeroPerson variant="top" file="hero-seated-learner" width={587} height={1000} depth={1.3} shadow={false} />
        <HeroPerson variant="looker" file="hero-standing-learner" width={297} height={1000} depth={0.5} />
        <HeroPerson variant="reader" file="hero-reading-learner" width={774} height={1000} depth={0.9} />

        <svg className="trend" viewBox="0 0 240 100" aria-hidden>
          <path
            className="trend__line"
            d="M4 94 C30 60 60 18 100 12 C128 8 130 44 112 62 C130 66 168 56 198 36"
            fill="none"
            stroke="#b4d27a"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            className="trend__head"
            d="M184 32 L200 35 L192 49"
            fill="none"
            stroke="#b4d27a"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <g className="trend__bars" fill="#c3dc8d">
            <rect x="206" y="36" width="7" height="9" rx="1" />
            <rect x="217" y="26" width="7" height="19" rx="1" />
            <rect x="228" y="12" width="7" height="33" rx="1" />
          </g>
        </svg>
      </div>

      <a className="hero__cue" href="#philosophy" data-cue>
        <span className="hero__cue-ring"><ArrowDown size={16} strokeWidth={1.4} /></span>
        <span className="hero__cue-text">Explore Programmes</span>
      </a>
    </div>
  )
}
