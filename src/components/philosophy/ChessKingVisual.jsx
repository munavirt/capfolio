/**
 * The chess king stands upright on the Manage card (it is not projected with the card),
 * with a soft contact shadow on the card surface.
 */
export default function ChessKingVisual({ king }) {
  const w = Math.round(king.h * (343 / 900))
  return (
    <div className="pha-king" style={{ left: king.x, top: king.y, width: w, height: king.h }}>
      <span className="pha-king__shadow" aria-hidden />
      <picture>
        <source srcSet="/images/philosophy/chess-king.webp" type="image/webp" />
        <img className="pha-king__img" src="/images/philosophy/chess-king.png" width="343" height="900" alt="" decoding="async" draggable="false" />
      </picture>
    </div>
  )
}
