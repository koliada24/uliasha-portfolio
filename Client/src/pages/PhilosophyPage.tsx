import philosophyImg from '../assets/images/philosophy.jpg'
import developmentImg from '../assets/images/development.jpg'
import './PhilosophyPage.css'

function PhilosophyPage() {
  return (
    <main className="philosophy">
      <title>My Philosophy | Uls Flowers</title>
      <section className="philosophy__section philosophy__section--artistic">
        <h1 className="philosophy__title">My Artistic Philosophy</h1>

        <div className="philosophy__row philosophy__row--artistic">
          <div className="philosophy__text philosophy__text--justify">
            <p>
              For me, <strong>art is a language, but one that not everyone understands</strong>.
            </p>
            <p>
              I find <strong>inspiration</strong> in my own{' '}
              <strong>metaphors, thoughts, sensations and emotions.</strong>
            </p>
            <p>
              Through different <strong>materials, flowers</strong> and <strong>colours</strong>, I
              can{' '}
              <strong>
                express things that are difficult to put into words, but can be communicated
                through form, colour and creativity
              </strong>
              .
            </p>
            <p>
              I enjoy creating <strong>conceptual floral works</strong>, where every detail and
              every colour has its own <strong>meaning, message</strong> and <strong>story</strong>.
            </p>
            <p>
              I pay <strong>special attention</strong> to every <strong>detail,</strong>{' '}
              <strong>colour combination</strong> and the{' '}
              <strong>placement of each element.</strong>
            </p>
          </div>

          <img
            className="philosophy__image philosophy__image--artistic"
            src={philosophyImg}
            width={330}
            height={428}
            alt="Uliana sitting cross-legged on a tiled floor against an ochre wall, covering her face with one hand"
          />
        </div>
      </section>

      <section className="philosophy__section philosophy__section--development">
        <h2 className="philosophy__title">My Professional Development</h2>

        <div className="philosophy__row philosophy__row--development">
          <img
            className="philosophy__image philosophy__image--development"
            src={developmentImg}
            width={365}
            height={371}
            alt="Portrait of Uliana in profile against a deep red curtain"
          />

          <div className="philosophy__text philosophy__text--normal">
            <p>
              <strong>I believe that we are given a whole lifetime to learn</strong>.
            </p>
            <p>
              I always try to{' '}
              <strong>develop my professional skills in different ways</strong> and{' '}
              <strong>remain open to new learning opportunities and further training</strong>.
            </p>
            <p>
              I have{' '}
              <strong>completed internships in different places and countries</strong> to
              experience <strong>different working methods and floral styles</strong>. I also
              value <strong>honest feedback</strong> from my <strong>colleagues</strong>. It helps
              me look at my work from another perspective, understand the{' '}
              <strong>emotions</strong> and <strong>feelings</strong> it creates, and evaluate its{' '}
              <strong>technical quality</strong>. This allows me to keep learning, improving and
              moving forward.
            </p>
            <p>
              I also develop my artistic vision and broaden my perspective by visiting exhibitions
              and museums. These experiences often give me new ideas and inspiration for my art
              work.
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}

export default PhilosophyPage
