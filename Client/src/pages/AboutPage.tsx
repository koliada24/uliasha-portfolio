import aboutImg from '../assets/images/about.jpg'
import './AboutPage.css'

function AboutPage() {
  return (
    <main className="about">
      <title>About | Uls Flowers</title>
      <div className="about__text-col">
        <h1 className="display-title">Biography</h1>

        <div className="about__text">
          <p>
            My name is <strong>Uliana Okhremchuk.</strong> I am a florist and a very creative
            person. <strong>I experience the world through my hands.</strong>
          </p>
          <p>
            From an early age, I found creativity and inspiration in flowers. Every shape, every
            curve, color, and texture is unique and one of a kind.{' '}
            <strong>For me, flowers are not just a material, but a complete form of art.</strong>
          </p>
          <p>
            I was born in <strong>Kyiv, Ukraine</strong>. Due to the war, I have been living in
            the <strong>Netherlands</strong>, in the city of <strong>Alkmaar</strong>, for four
            years.
          </p>
          <p>
            In Ukraine, I completed nine years of study at the{' '}
            <strong>Kyiv Children’s Academy of Arts</strong>, where I gained an artistic
            foundation. After moving to the Netherlands, I studied in a language class for two
            years.
          </p>
          <p>
            Currently, I am in my second year of studies at{' '}
            <strong>Vonk College in Alkmaar</strong>, specializing in{' '}
            <strong>Bloem, Groen en Styling</strong>, and I am doing an internship at{' '}
            <strong>Bloembinderij Wim van Assem.</strong>
          </p>
          <p>
            In this portfolio, I present my <strong>floral</strong> works and drawings that reflect
            my artistic signature and creative approach.
          </p>
        </div>
      </div>

      <div className="about__image-col">
        <img
          className="about__image"
          src={aboutImg}
          width={337}
          height={504}
          alt="Uliana walking past a blue wooden door, carrying a large bouquet of colourful flowers"
        />
      </div>
    </main>
  )
}

export default AboutPage
