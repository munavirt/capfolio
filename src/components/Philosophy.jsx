import PhilosophyArtwork from './philosophy/PhilosophyArtwork.jsx'

function Line({ children }) {
  return (
    <span className="mask">
      <span className="mask__in">{children}</span>
    </span>
  )
}

export default function Philosophy({ layout }) {
  return (
    <div className="philo" id="philosophy">
      <PhilosophyArtwork layout={layout} />
      <div className="philo__copy">
        <p className="philo__eyebrow">
          <span className="rule" />
          <span className="philo__eyebrow-text">Our Philosophy</span>
        </p>
        <h2 className="philo__title">
          <Line>The market</Line>
          <Line>rewards</Line>
          <Line><em>preparation,</em></Line>
          <Line>not prediction.</Line>
        </h2>
        <p className="philo__body">
          We believe financial education begins with understanding, discipline and responsible
          decisions. Learn to approach the markets with clarity, manage risk and protect capital
          before chasing returns.
        </p>
      </div>
    </div>
  )
}
