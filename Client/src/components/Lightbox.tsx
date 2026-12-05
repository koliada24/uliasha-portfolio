import { useEffect, useRef } from 'react'
import { ChevronLeftIcon, ChevronRightIcon, CloseIcon } from './Icons'
import './Lightbox.css'

export type LightboxImage = {
  src: string
  alt: string
}

type LightboxProps = {
  images: readonly LightboxImage[]
  index: number
  onIndexChange: (index: number) => void
  onClose: () => void
}

/** Full-screen image viewer, like the Wix gallery's "expand" mode. */
function Lightbox({ images, index, onIndexChange, onClose }: LightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const count = images.length
  const image = images[index]

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    const opener = document.activeElement as HTMLElement | null
    dialog.showModal()
    return () => {
      dialog.close()
      opener?.focus({ preventScroll: true })
    }
  }, [])

  const goPrev = () => onIndexChange((index - 1 + count) % count)
  const goNext = () => onIndexChange((index + 1) % count)

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'ArrowLeft') goPrev()
    if (event.key === 'ArrowRight') goNext()
  }

  return (
    <dialog
      ref={dialogRef}
      className="lightbox"
      aria-label="Image viewer"
      onCancel={(event) => {
        // Escape key: let React state drive closing (unmount closes the dialog)
        event.preventDefault()
        onClose()
      }}
      onKeyDown={handleKeyDown}
      onClick={(event) => {
        // Clicking the dark area around the image closes the viewer
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <button type="button" className="lightbox__close" aria-label="Close" onClick={onClose}>
        <CloseIcon />
      </button>

      {count > 1 && (
        <button
          type="button"
          className="lightbox__nav lightbox__nav--prev"
          aria-label="Previous image"
          onClick={goPrev}
        >
          <ChevronLeftIcon />
        </button>
      )}

      <img key={image.src} className="lightbox__image" src={image.src} alt={image.alt} />

      {count > 1 && (
        <button
          type="button"
          className="lightbox__nav lightbox__nav--next"
          aria-label="Next image"
          onClick={goNext}
        >
          <ChevronRightIcon />
        </button>
      )}

      <p className="lightbox__counter" aria-live="polite">
        {index + 1} / {count}
      </p>
    </dialog>
  )
}

export default Lightbox
