import React, { useState } from 'react';
import './Contact.css';

const info = [
  { icon: '📧', label: 'Email Us',    value: 'hello@coursepro.com'   },
  { icon: '📞', label: 'Call Us',     value: '+1 (800) 123-4567'     },
  { icon: '📍', label: 'Headquarters', value: '42 Learning Lane, San Francisco, CA' },
  { icon: '🕐', label: 'Office Hours', value: 'Mon – Fri, 9 AM – 6 PM PST' },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.name.trim())    e.name    = 'Name is required.';
    if (!form.email.trim())   e.email   = 'Email is required.';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email.';
    if (!form.message.trim()) e.message = 'Please write a message.';
    return e;
  };

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: '' });
  };

  const handleSubmit = e => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
    } else {
      setSubmitted(true);
    }
  };

  return (
    <main>
      {/* Banner */}
      <div className="page-banner">
        <div className="container">
          <h1>Contact Us</h1>
          <p>We'd love to hear from you. Our team responds within 24 hours.</p>
        </div>
      </div>

      <section className="section">
        <div className="container contact-layout">
          {/* Info column */}
          <div className="contact-info">
            <p className="section-label">Get in Touch</p>
            <h2 className="section-title">We're here to help</h2>
            <p className="contact-info__desc">
              Have a question about a course, need technical support, or want
              to partner with us? Reach out via the form or through one of the
              channels below.
            </p>
            <div className="contact-info__items">
              {info.map(i => (
                <div key={i.label} className="contact-info-item">
                  <div className="contact-info-item__icon">{i.icon}</div>
                  <div>
                    <strong>{i.label}</strong>
                    <span>{i.value}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Form column */}
          <div className="contact-form-wrap">
            {submitted ? (
              <div className="contact-success">
                <div className="contact-success__icon">✅</div>
                <h3>Message Sent!</h3>
                <p>
                  Thank you for reaching out, <strong>{form.name}</strong>. We'll
                  get back to you at {form.email} within one business day.
                </p>
                <button
                  className="btn btn-outline"
                  onClick={() => { setSubmitted(false); setForm({ name: '', email: '', subject: '', message: '' }); }}
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit} noValidate>
                <h3 className="contact-form__heading">Send a Message</h3>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name">Full Name *</label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      className={`form-control${errors.name ? ' error' : ''}`}
                      placeholder="Jane Smith"
                      value={form.name}
                      onChange={handleChange}
                    />
                    {errors.name && <span className="error-msg">{errors.name}</span>}
                  </div>

                  <div className="form-group">
                    <label htmlFor="email">Email Address *</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      className={`form-control${errors.email ? ' error' : ''}`}
                      placeholder="jane@example.com"
                      value={form.email}
                      onChange={handleChange}
                    />
                    {errors.email && <span className="error-msg">{errors.email}</span>}
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="subject">Subject</label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    className="form-control"
                    placeholder="How can we help?"
                    value={form.subject}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="message">Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    className={`form-control${errors.message ? ' error' : ''}`}
                    placeholder="Write your message here…"
                    value={form.message}
                    onChange={handleChange}
                  />
                  {errors.message && <span className="error-msg">{errors.message}</span>}
                </div>

                <button type="submit" className="btn btn-primary contact-form__submit">
                  Send Message →
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
