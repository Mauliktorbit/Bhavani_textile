import { useState } from 'react'
import { Clock, FileText, Mail, MapPin, Phone } from 'lucide-react'
import { CONTACT } from '../../../data/siteData'
import SectionHeading from '../../common/SectionHeading/SectionHeading'
import Button from '../../common/Button/Button'
import { useReveal } from '../../../hooks/useReveal'
import styles from './Contact.module.scss'

const initial = {
  name: '',
  business: '',
  phone: '',
  email: '',
  message: '',
}

export default function Contact() {
  const [form, setForm] = useState(initial)
  const [sent, setSent] = useState(false)
  const leftRef = useReveal({ x: -40, y: 0 })
  const rightRef = useReveal({ x: 40, y: 0 })

  const onChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const onSubmit = (e) => {
    e.preventDefault()
    setSent(true)
    setForm(initial)
    setTimeout(() => setSent(false), 4000)
  }

  return (
    <section className="section" id="contact">
      <div className="container">
        <SectionHeading
          align="center"
          label="Connect"
          title="Contact & Wholesale Enquiry"
          subtitle="Reach our team for catalogues, bulk orders, and dealer partnerships."
        />
        <div className={styles.grid}>
          <div className={styles.info} ref={leftRef}>
            <div className={styles.card}>
              <h3>Visit & Reach Us</h3>
              <ul>
                <li>
                  <MapPin size={18} />
                  <div>
                    <strong>Address</strong>
                    {CONTACT.addressLines.map((line) => (
                      <p key={line} className={styles.line}>
                        {line}
                      </p>
                    ))}
                  </div>
                </li>
                <li>
                  <Phone size={18} />
                  <div>
                    <strong>Phone</strong>
                    <p className={styles.phones}>
                      {CONTACT.phones.map((item, index) => (
                        <span key={item.href}>
                          {index > 0 && ', '}
                          <a href={item.href}>{item.label}</a>
                        </span>
                      ))}
                    </p>
                  </div>
                </li>
                <li>
                  <Mail size={18} />
                  <div>
                    <strong>Email</strong>
                    <p>
                      <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
                    </p>
                  </div>
                </li>
                <li>
                  <Clock size={18} />
                  <div>
                    <strong>Business Hours</strong>
                    <p>{CONTACT.hours}</p>
                  </div>
                </li>
              </ul>

              <div className={styles.gst}>
                <FileText size={18} />
                <div>
                  <strong>GST No.</strong>
                  <p>{CONTACT.gst}</p>
                </div>
              </div>

              <div className={styles.map}>
                <iframe
                  title="Bhavani Textile Location"
                  src={CONTACT.mapEmbed}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>
          </div>

          <div className={styles.formWrap} ref={rightRef}>
            <form className={styles.form} onSubmit={onSubmit}>
              <h3>Send an Enquiry</h3>
              <div className={styles.row}>
                <label>
                  Full Name
                  <input
                    name="name"
                    value={form.name}
                    onChange={onChange}
                    required
                    placeholder="Your name"
                  />
                </label>
                <label>
                  Business Name
                  <input
                    name="business"
                    value={form.business}
                    onChange={onChange}
                    placeholder="Shop / Company"
                  />
                </label>
              </div>
              <div className={styles.row}>
                <label>
                  Phone
                  <input
                    name="phone"
                    value={form.phone}
                    onChange={onChange}
                    required
                    placeholder="9662266558"
                  />
                </label>
                <label>
                  Email
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={onChange}
                    placeholder="you@example.com"
                  />
                </label>
              </div>
              <label>
                Message
                <textarea
                  name="message"
                  value={form.message}
                  onChange={onChange}
                  required
                  rows={5}
                  placeholder="Tell us about fabric type, quantity, or catalogue needs…"
                />
              </label>
              <Button type="submit" size="lg" magnetic={false}>
                Submit Enquiry
              </Button>
              {sent && (
                <p className={styles.success}>
                  Thank you. Our wholesale team will contact you shortly.
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
