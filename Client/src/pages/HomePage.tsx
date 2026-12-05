import heroImg from '../assets/images/home-hero.jpg'
import './HomePage.css'

function HomePage() {
  return (
    <main className="home">
      <title>Home | Uls Flowers</title>
      <section className="home__hero">
        <img className="home__image" src={heroImg} alt="Close-up of green elderflower buds" />
        <div className="home__text fade-in">
          <h1 className="display-title">ULS</h1>
          <p className="home__subtitle">FLOWERS</p>
        </div>
      </section>
    </main>
  )
}

export default HomePage
