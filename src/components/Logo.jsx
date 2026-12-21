import logo from '../assets/logo.png'

/**
 * The supplied CapFolio logo (src/assets/logo.png, used unmodified).
 * The file is a 500 × 500 canvas with a wide transparent margin around the artwork; the frame
 * hides only that margin (see .logo in index.css), so `height` in CSS is the artwork's height.
 */
export default function Logo({ className = '' }) {
  return (
    <span className={`logo ${className}`}>
      <img src={logo} width={500} height={500} alt="CapFolio Trading Academy" decoding="async" draggable="false" />
    </span>
  )
}
