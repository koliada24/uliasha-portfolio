import { useState } from 'react'
import { Link, Navigate, useParams } from 'react-router'
import { GALLERIES, type Gallery } from '../data/galleries'
import { useMediaQuery } from '../hooks/useMediaQuery'
import Lightbox, { type LightboxImage } from '../components/Lightbox'
import { ArrowLeftIcon, ArrowRightIcon } from '../components/Icons'
import './GalleryPage.css'

const IMAGE_URLS = import.meta.glob<string>('../assets/gallery/*/*.jpg', {
  eager: true,
  import: 'default',
})

type Tile = {
  index: number
  src: string
  alt: string
  ratio: string
}

function buildTiles(gallery: Gallery): Tile[] {
  return gallery.items.map(([width, height], i) => {
    const number = String(i + 1).padStart(2, '0')
    return {
      index: i,
      src: IMAGE_URLS[`../assets/gallery/${gallery.slug}/${number}.jpg`],
      alt: `${gallery.title}, photo ${i + 1} of ${gallery.items.length}`,
      ratio: `${width} / ${height}`,
    }
  })
}

function GalleryPage() {
  const { slug } = useParams()
  const position = GALLERIES.findIndex((gallery) => gallery.slug === slug)

  if (position === -1) return <Navigate to="/portfolio" replace />

  // `key` resets the open-image state when moving between projects
  return <GalleryView key={slug} position={position} />
}

function GalleryView({ position }: { position: number }) {
  const gallery = GALLERIES[position]
  const previous = GALLERIES[position - 1]
  const next = GALLERIES[position + 1]

  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const twoColumns = useMediaQuery('(min-width: 761px)')

  const tiles = buildTiles(gallery)
  const lightboxImages: LightboxImage[] = tiles.map(({ src, alt }) => ({ src, alt }))

  // Desktop: the same two-column masonry placement as the original gallery.
  const columns = twoColumns
    ? [0, 1].map((column) => tiles.filter((tile) => gallery.items[tile.index][2] === column))
    : [tiles]

  return (
    <main className="gallery">
      <title>{`${gallery.title} | Uls Flowers`}</title>
      <h1 className="display-title gallery__title">{gallery.title}</h1>

      <div className="gallery__grid">
        {columns.map((column, columnIndex) => (
          <div className="gallery__column" key={columnIndex}>
            {column.map((tile) => (
              <button
                type="button"
                key={tile.index}
                className="gallery__tile"
                style={{ aspectRatio: tile.ratio }}
                onClick={() => setOpenIndex(tile.index)}
                aria-label={`Open ${tile.alt}`}
              >
                <img src={tile.src} alt={tile.alt} loading="lazy" decoding="async" />
              </button>
            ))}
          </div>
        ))}
      </div>

      <nav className="gallery__projects" aria-label="Projects">
        {previous && (
          <Link className="gallery__project-link" to={`/portfolio/${previous.slug}`}>
            <ArrowLeftIcon className="gallery__project-icon" />
            Previous Project
          </Link>
        )}
        {next && (
          <Link
            className="gallery__project-link gallery__project-link--next"
            to={`/portfolio/${next.slug}`}
          >
            Next Project
            <ArrowRightIcon className="gallery__project-icon" />
          </Link>
        )}
      </nav>

      {openIndex !== null && (
        <Lightbox
          images={lightboxImages}
          index={openIndex}
          onIndexChange={setOpenIndex}
          onClose={() => setOpenIndex(null)}
        />
      )}
    </main>
  )
}

export default GalleryPage
