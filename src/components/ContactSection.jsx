import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import Icon from './Icons.jsx'
import Reveal from './Reveal.jsx'
import { contact, images } from '../data/site.js'
import { listings } from '../data/listings.js'

const empty = { name: '', phone: '', email: '', message: '' }

// Opens the visitor's email app with the enquiry already written.
function openEmailApp(form) {
  const subject = `Viewing request from ${form.name}`
  const details = [
    `Name: ${form.name}`,
    form.phone && `Phone: ${form.phone}`,
    form.email && `Email: ${form.email}`,
  ]
    .filter(Boolean)
    .join('\n')
  const body = `${form.message}\n\n${details}`
  const a = document.createElement('a')
  a.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  a.click()
}

export default function ContactSection() {
  const [params] = useSearchParams()
  const [form, setForm] = useState(empty)
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  useEffect(() => {
    const home = listings.find((l) => l.id === params.get('home'))
    if (home) {
      setForm((f) => ({ ...f, message: `I'd like to visit ${home.title} in ${home.location}.` }))
    }
  }, [params])

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const submit = async (e) => {
    e.preventDefault()
    if (e.target.botcheck?.checked) return // spam bots tick the hidden box

    const { serviceId, templateId, publicKey } = contact.emailjs
    if (!serviceId || !templateId || !publicKey) {
      openEmailApp(form)
      return
    }

    setStatus('sending')
    try {
      // EmailJS REST API. Matches the "Contact Us" template:
      // Subject "Contact Us: {{title}}", body {{name}} / {{time}} / {{message}}, Reply To {{email}}.
      // The template has no phone field, so phone and email are added to the message text.
      const details = [`Email: ${form.email}`, form.phone && `Phone: ${form.phone}`].filter(Boolean).join('\n')
      const res = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          service_id: serviceId,
          template_id: templateId,
          user_id: publicKey,
          template_params: {
            title: `Findland Realty – viewing request from ${form.name}`,
            name: form.name,
            email: form.email,
            time: new Date().toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' }),
            message: `${form.message}\n\n${details}`,
          },
        }),
      })
      if (!res.ok) throw new Error(await res.text())
      setStatus('sent')
      setForm(empty)
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="section contact">
      <div className="container">
        <Reveal className="contact__panel">
          <img className="contact__bg" src={images.contact.src} alt={images.contact.alt} loading="lazy" />

          <form className="contact__card" onSubmit={submit}>
            <h2>Come see a home <em>with us.</em></h2>
            <p className="contact__sub">Tell us what you're looking for. We reply within a day.</p>

            <div className="contact__fields">
              <label className="line-field">
                <span className="sr-only">Your name</span>
                <input name="name" placeholder="Your name" value={form.name} onChange={update} required autoComplete="name" />
              </label>
              <label className="line-field">
                <span className="sr-only">Email</span>
                <input name="email" placeholder="Email" value={form.email} onChange={update} type="email" required autoComplete="email" />
              </label>
              <label className="line-field">
                <span className="sr-only">Phone number</span>
                <input name="phone" placeholder="Phone number" value={form.phone} onChange={update} type="tel" autoComplete="tel" />
              </label>
              <label className="line-field">
                <span className="sr-only">How can we help?</span>
                <textarea name="message" placeholder="How can we help?" rows="1" value={form.message} onChange={update} required />
              </label>
              <input type="checkbox" name="botcheck" className="sr-only" tabIndex={-1} aria-hidden="true" />
            </div>

            <button className="send-btn" type="submit" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending…' : 'Send message'}
              <span className="send-btn__icon" aria-hidden="true"><Icon name="arrow" size={18} /></span>
            </button>

            <p className="contact__status" role="status" aria-live="polite">
              {status === 'sent' && 'Thank you. Your message is on its way, and we will reply within a day.'}
              {status === 'error' && (
                <>
                  Sorry, that didn't send. Please email us at{' '}
                  <a href={`mailto:${contact.email}`}>{contact.email}</a>.
                </>
              )}
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
