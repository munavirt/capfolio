import Header from './components/Header.jsx'
import Experience from './components/Experience.jsx'
import Programmes from './components/Programmes.jsx'
import Atlas from './components/Atlas.jsx'
import LearningExperience from './components/LearningExperience.jsx'
import LifetimePrivileges from './components/LifetimePrivileges.jsx'
import HeaderSolid from './components/HeaderSolid.jsx'
import Transitions, { BridgeB } from './components/Transitions.jsx'

export default function App() {
  return (
    <>
      <Header />
      <Experience />
      <div className="seamB">
        <Programmes />
        <Atlas />
        <BridgeB />
      </div>
      <LearningExperience />
      <LifetimePrivileges />
      <HeaderSolid />
      <Transitions />
    </>
  )
}
