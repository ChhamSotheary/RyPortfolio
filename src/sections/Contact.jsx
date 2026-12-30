import { useState } from 'react'
import SectionHeading from '../components/SectionHeading'

const contactMethods = [
  { label: 'Email', value: 'chhamsotheary99@gmail.com', href: 'mailto:chhamsotheary99@gmail.com', icon: 'Mail' },
  { label: 'Telegram', value: 't.me/sothearychham20', href: 'https://t.me/sothearychham20', icon: 'Send' },
  { label: 'LinkedIn', value: 'chham-sotheary', href: 'https://www.linkedin.com/in/chham-sotheary-187341405/', icon: 'Linkedin' },
  { label: 'GitHub', value: 'ChhamSotheary', href: 'https://github.com/ChhamSotheary', icon: 'Github' },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Name is required'
    if (!form.email.trim()) e.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Invalid email format'
    if (!form.message.trim()) e.message = 'Message is required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const submit = (ev) => {
    ev.preventDefault()
    if (!validate()) return
    setStatus('loading')
    setTimeout(() => setStatus('success'), 800)
  }

  return (
    <section id="contact" className="section">
      <div className="container">
        <SectionHeading title="Let's Connect" description="Have a project idea, question, or opportunity? Feel free to reach out." />
        <div className="contact-grid">
          <div className="contact-methods">
            {contactMethods.map((m) => (
              <a key={m.label} className="card contact-method reveal" href={m.href} target="_blank" rel="noreferrer">
                <strong>{m.label}</strong>
                <span>{m.value}</span>
              </a>
            ))}
          </div>
          <form className="card contact-form reveal" onSubmit={submit}>
            <div className="field">
              <label>Name</label>
              <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              {errors.name && <small className="err">{errors.name}</small>}
            </div>
            <div className="field">
              <label>Email</label>
              <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
              {errors.email && <small className="err">{errors.email}</small>}
            </div>
            <div className="field">
              <label>Message</label>
              <textarea rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
              {errors.message && <small className="err">{errors.message}</small>}
            </div>
            <button className="btn btn-primary" type="submit" disabled={status === 'loading'}>
              {status === 'loading' ? 'Sending...' : 'Send Message'}
            </button>
            {status === 'success' && <p className="success">Message validated. Connect an email service to actually send.</p>}
          </form>
        </div>
      </div>
    </section>
  )
}
