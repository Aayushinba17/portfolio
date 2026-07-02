// components/Contact/ContactForm.jsx
import React, { useState } from 'react';
import emailjs from '@emailjs/browser';
import { CONTACT } from '../../constants/data';

export default function ContactForm() {
  const [fields, setFields] = useState({
    from_name:  '',
    from_email: '',
    subject:    '',
    message:    '',
  });

  const [status, setStatus] = useState({ type: 'idle', message: '' });

  const handleChange = (e) => {
    setFields({ ...fields, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: 'loading' });

    if (!fields.from_name || !fields.from_email || !fields.subject || !fields.message) {
      setStatus({ type: 'error', message: 'Please fill in all fields.' });
      return;
    }

    try {
      await emailjs.send(
        'service_17',
        'template_ph186jf',
        {
          from_name:  fields.from_name,
          from_email: fields.from_email,
          subject:    fields.subject,
          message:    fields.message,
        },
        'rUm1rp_QuBWlvxkmt'
      );

      setStatus({
        type:    'success',
        message: '✓ Message sent! I\'ll get back to you soon.',
      });
      setFields({ from_name: '', from_email: '', subject: '', message: '' });
    } catch (error) {
      console.error('EmailJS error:', error);
      setStatus({
        type:    'error',
        message: 'Something went wrong. Please email me directly at aayushinba07@gmail.com',
      });
    }
  };

  return (
    <form className="contact-form fade-up delay-2" onSubmit={handleSubmit} noValidate>
      <h3>Send a Message</h3>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="from_name">Your Name</label>
          <input
            id="from_name"
            name="from_name"
            type="text"
            placeholder="John Doe"
            value={fields.from_name}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="from_email">Your Email</label>
          <input
            id="from_email"
            name="from_email"
            type="email"
            placeholder="john@company.com"
            value={fields.from_email}
            onChange={handleChange}
            required
          />
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="subject">What's this about?</label>
        <select
          id="subject"
          name="subject"
          value={fields.subject}
          onChange={handleChange}
          required
        >
          <option value="" disabled>Select a topic...</option>
          {CONTACT.subjectOptions.map((opt) => (
            <option key={opt} value={opt}>{opt}</option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="message">Message</label>
        <textarea
          id="message"
          name="message"
          rows={5}
          placeholder="Tell me about your project or opportunity..."
          value={fields.message}
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-submit">
        <button className="btn-send" disabled={status.type === 'loading'} type="submit">
          {status.type === 'loading' ? 'Sending…' : 'Send Message →'}
        </button>
        <span className="form-note">Usually replies within 24h</span>
      </div>

      {status.type !== 'idle' && status.type !== 'loading' && (
        <p className={`form-status ${status.type}`}>{status.message}</p>
      )}
    </form>
  );
}