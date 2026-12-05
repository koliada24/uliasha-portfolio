import { Link } from 'react-router'
import { GALLERIES } from '../data/galleries'
import weddingImg from '../assets/images/portfolio-wedding.jpg'
import funeralImg from '../assets/images/portfolio-funeral.jpg'
import christmasImg from '../assets/images/portfolio-christmas.jpg'
import floralArtImg from '../assets/images/portfolio-floral-art.jpg'
import artworksImg from '../assets/images/portfolio-artworks.jpg'
import collaborationsImg from '../assets/images/portfolio-collaborations.jpg'
import './PortfolioPage.css'

const COVERS: Record<string, string> = {
  'wedding-floristry': weddingImg,
  'funeral-floristry': funeralImg,
  'christmas-floristry': christmasImg,
  'floral-art': floralArtImg,
  artworks: artworksImg,
  'creative-collaborations': collaborationsImg,
}

function PortfolioPage() {
  return (
    <main className="portfolio">
      <title>Portfolio | Uls Flowers</title>
      <h1 className="portfolio__title">Portfolio</h1>

      <ul className="portfolio__grid">
        {GALLERIES.map((gallery) => (
          <li key={gallery.slug}>
            <Link className="portfolio__card" to={`/portfolio/${gallery.slug}`}>
              <img
                className="portfolio__image"
                src={COVERS[gallery.slug]}
                width={330}
                height={439}
                alt=""
                loading="lazy"
              />
              <span className="portfolio__card-title">{gallery.title}</span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  )
}

export default PortfolioPage
