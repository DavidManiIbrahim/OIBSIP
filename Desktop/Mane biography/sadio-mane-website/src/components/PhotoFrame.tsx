import { Camera } from 'lucide-react'
import { useState } from 'react'

type PhotoFrameProps = {
  src?: string
  alt: string
  caption?: string
  className?: string
  imgClassName?: string
}

/**
 * Displays a photograph from /public/images. If the file is missing or fails to load,
 * a styled placeholder is shown instead of a broken-image icon.
 */
export default function PhotoFrame({ src, alt, caption, className = '', imgClassName = '' }: PhotoFrameProps) {
  const [failed, setFailed] = useState(false)
  const showImage = Boolean(src) && !failed

  return (
    <figure className={`group relative overflow-hidden bg-panel ${className}`}>
      {showImage ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover transition duration-[1400ms] ease-out group-hover:scale-105 ${imgClassName}`}
        />
      ) : (
        <div
          role="img"
          aria-label={`${alt} (photograph to be added)`}
          className="flex h-full min-h-56 w-full flex-col items-center justify-center gap-3 bg-[radial-gradient(ellipse_at_30%_20%,rgba(212,175,95,0.22),transparent_60%),linear-gradient(160deg,#1a1d23,#07080a)] text-center"
        >
          <Camera className="h-7 w-7 text-gold/70" aria-hidden="true" />
          <span className="px-6 text-[0.65rem] uppercase tracking-[0.3em] text-mist">Photograph to be added</span>
        </div>
      )}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" aria-hidden="true" />
      {caption && (
        <figcaption className="absolute inset-x-0 bottom-0 p-4 text-xs uppercase tracking-[0.2em] text-bone/80">
          {caption}
        </figcaption>
      )}
    </figure>
  )
}
