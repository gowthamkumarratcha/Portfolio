import { useState } from 'react';
import { FaLinkedin, FaGithub, FaEnvelope, FaPhone } from 'react-icons/fa';
import { SiCodechef } from 'react-icons/si';
import './Contact.css';

const FORMSPREE_URL = 'https://formspree.io/f/mppdadvv';
const CURRENT_YEAR = new Date().getFullYear();

function validate(fields) {
  const errs = {};
  if (!fields.name.trim()) errs.name = 'Name is required.';
  if (!fields.email.trim()) {
    errs.email = 'Email is required.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
    errs.email = 'Please enter a valid email address.';
  }
  if (!fields.message.trim()) errs.message = 'Message is required.';
  return errs;
}

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null); // 'success' | 'error' | null

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: undefined }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const errs = validate(form);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setLoading(true);
    setStatus(null);
    try {
      const res = await fetch(FORMSPREE_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: form.name, email: form.email, message: form.message }),
      });
      if (res.ok) {
        setStatus('success');
        setForm({ name: '', email: '', message: '' });
        setErrors({});
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    } finally {
      setLoading(false);
    }
  }

  return (
    <section id="contact" className="contact section">
      <div className="contact-container">
        <div className="section-kicker">LET’S TALK</div>
        <h2 className="section-title">Contact</h2>
        <p className="contact-intro">Have an opportunity, project idea or a question? I’d be glad to hear from you.</p>

        {/* Social links */}
        <div className="contact-socials">
          <a
            href="https://www.linkedin.com/in/gowtham-kumar-ratcha-863771285/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            <FaLinkedin size={20} />
            LinkedIn
          </a>
          <a
            href="https://github.com/gowthamkumarratcha"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            <FaGithub size={20} />
            GitHub
          </a>
          <a
            href="https://www.codechef.com/users/klu_2200032112"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            <SiCodechef size={20} />
            CodeChef
          </a>
        </div>

        {/* Contact info */}
        <div className="contact-info">
          <a href="mailto:ratchagowthamkumar@gmail.com" className="contact-info-item">
            <FaEnvelope />
            ratchagowthamkumar@gmail.com
          </a>
          <a href="tel:+919290169013" className="contact-info-item">
            <FaPhone />
            +91 9290169013
          </a>
        </div>

        {/* Contact form */}
        <form className="contact-form" onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label htmlFor="contact-name">Name</label>
            <input
              id="contact-name"
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Your name"
              required
            />
            {errors.name && <span className="form-error">{errors.name}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="contact-email">Email</label>
            <input
              id="contact-email"
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="your@email.com"
              required
            />
            {errors.email && <span className="form-error">{errors.email}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="contact-message">Message</label>
            <textarea
              id="contact-message"
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Your message..."
              required
            />
            {errors.message && <span className="form-error">{errors.message}</span>}
          </div>

          {status && (
            <div className={`form-status ${status}`}>
              {status === 'success'
                ? "Message sent! I'll get back to you soon."
                : 'Something went wrong. Please try again or email me directly.'}
            </div>
          )}

          <button
            type="submit"
            className="btn-primary btn-send"
            disabled={loading}
          >
            {loading ? 'Sending…' : 'Send Message'}
          </button>
        </form>

        {/* Footer */}
        <footer className="contact-footer">
          © {CURRENT_YEAR} Ratcha Gowtham Kumar. Built with React &amp; Vite.
        </footer>
      </div>
    </section>
  );
}
