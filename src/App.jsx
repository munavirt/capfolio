import Header from './components/Header.jsx'
import Experience from './components/Experience.jsx'
import Programmes from './components/Programmes.jsx'
import Atlas from './components/Atlas.jsx'
import LearningFormats from './components/LearningFormats.jsx'
import ContinuedSupport from './components/ContinuedSupport.jsx'
import Testimonials from './components/Testimonials.jsx'
import WorkshopsContact from './components/WorkshopsContact.jsx'
import Footer from './components/Footer.jsx'
import HeaderSolid from './components/HeaderSolid.jsx'
import Transitions, { BridgeB } from './components/Transitions.jsx'

export default function App() {
  return (
    <>
      <a className="skip" href="#programmes">Skip to content</a>
      <Header />
      <main>
        {/* 01 Hero + 02 Our Philosophy (one pinned stage on desktop) */}
        <Experience />
        <div className="seamB">
          {/* 03 Learning Programmes → 04 What You'll Learn */}
          <Programmes />
          <Atlas />
          <BridgeB />
        </div>
        {/* 05 Learning Formats */}
        <LearningFormats />
        {/* 06 Continued Learning Support (#experience) */}
        <ContinuedSupport />
        {/* Student Voices: renders only once genuine testimonials are added */}
        <Testimonials />
        {/* 07 Workshops & Contact */}
        <WorkshopsContact />
      </main>
      <Footer />
      <HeaderSolid />
      <Transitions />
    </>
  )
}
