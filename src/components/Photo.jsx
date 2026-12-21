/**
 * Responsive photograph: AVIF first, JPEG fallback.
 * `image` is { avif, jpg, src, width, height } (srcset strings + fallback src).
 */
export default function Photo({ image, alt, sizes, loading = 'lazy', className, draggable }) {
  return (
    <picture>
      {image.avif && <source type="image/avif" srcSet={image.avif} sizes={sizes} />}
      <img
        className={className}
        src={image.src}
        srcSet={image.jpg}
        sizes={sizes}
        width={image.width}
        height={image.height}
        alt={alt}
        loading={loading}
        decoding="async"
        draggable={draggable}
      />
    </picture>
  )
}
