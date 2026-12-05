import { useState, type FormEvent } from 'react'
import './ContactPage.css'

const CONTACT_EMAIL = 'nichiporovka@gmail.com'
const CONTACT_PHONE = '+380 97-781-0202'

/**
 * The original form posts to Wix's backend. Without a backend, submitting
 * opens the visitor's mail app with the message pre-filled.
 */
function buildMailto(data: FormData) {
  const get = (key: string) => String(data.get(key) ?? '').trim()
  const name = `${get('firstName')} ${get('lastName')}`.trim()
  const lines = [`Name: ${name}`, `Email: ${get('email')}`]
  if (get('phone')) lines.push(`Phone: ${get('phone')}`)
  lines.push('', get('message'))
  const body = lines.join('\n')

  const params = new URLSearchParams({ subject: `Message from ${name}`, body })
  return `mailto:${CONTACT_EMAIL}?${params.toString().replace(/\+/g, '%20')}`
}

function ContactPage() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    window.location.href = buildMailto(new FormData(event.currentTarget))
    setSubmitted(true)
  }

  return (
    <main className="contact">
      <title>Contact | Uls Flowers</title>
      <div className="contact__info fade-in">
        <h1 className="display-title">Contact</h1>

        <p className="contact__text contact__text--brand">
          ULS FLOWERS
          <br />
          by Uliana Okhremchuk
        </p>

        <div className="contact__text contact__text--details">
          <p>
            Email: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          </p>
          <p>
            Phone: <a href={`tel:${CONTACT_PHONE.replace(/[^+\d]/g, '')}`}>{CONTACT_PHONE}</a>
          </p>
        </div>
      </div>

      <div className="contact__form-col">
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="contact-form__field">
            <label htmlFor="firstName">First Name *</label>
            <input id="firstName" name="firstName" type="text" autoComplete="given-name" required />
          </div>
          <div className="contact-form__field">
            <label htmlFor="lastName">Last Name *</label>
            <input id="lastName" name="lastName" type="text" autoComplete="family-name" required />
          </div>
          <div className="contact-form__field">
            <label htmlFor="email">Email *</label>
            <input id="email" name="email" type="email" autoComplete="email" required />
          </div>
          <div className="contact-form__field">
            <label htmlFor="phone">Phone</label>
            <input id="phone" name="phone" type="tel" autoComplete="tel" />
          </div>
          <div className="contact-form__field contact-form__field--wide">
            <label htmlFor="message">Leave us a message...</label>
            <textarea id="message" name="message" rows={3} />
          </div>

          <div className="contact-form__actions">
            {submitted && (
              <p className="contact-form__note" role="status">
                Thanks! Your mail app should open with your message.
              </p>
            )}
            <button type="submit" className="contact-form__submit">
              Submit
            </button>
          </div>
        </form>
      </div>
    </main>
  )
}

export default ContactPage
