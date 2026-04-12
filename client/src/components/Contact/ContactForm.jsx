// components/Contact/ContactForm.jsx
// ─── Single Responsibility: PURE form UI — zero business logic here ───────────
// All logic lives in useContactForm hook (SRP, DIP).

import React from 'react';
import Button           from '../common/Button';
import { useContactForm } from '../../hooks/useContactForm';
import { CONTACT }       from '../../constants/data';

export default function ContactForm() {
  const { fields, status, handleChange, handleSubmit } = useContactForm();

  const isLoading = status.type === 'loading';

  return (
    <form className="contact-form fade-up" onSubmit={handleSubmit} noValidate>

      {/* Row: Name + Email */}
      <div className="form-row">
        <div className="form-group">
          <label htmlFor="from_name">Name</label>
          <input
            id="from_name"
            name="from_name"
            type="text"
            placeholder="Enter your name"
            value={fields.from_name}
            onChange={handleChange}
          />
        </div>
        <div className="form-group">
          <label htmlFor="from_email">Email</label>
          <input
            id="from_email"
            name="from_email"
            type="email"
            placeholder="Enter your email"
            value={fields.from_email}
            onChange={handleChange}
          />
        </div>
      </div>

      {/* Subject */}
      <div className="form-group">
        <label htmlFor="subject">Subject</label>
        <select
          id="subject"
          name="subject"
          value={fields.subject}
          onChange={handleChange}
        >
          <option value="" disabled>Select a topic...</option>
          {CONTACT.subjectOptions.map((opt) => (
            <option key={opt} value={opt}>{opt}</option>
          ))}
        </select>
      </div>

      {/* Message */}
      <div className="form-group">
        <label htmlFor="message">Message</label>
        <textarea
          id="message"
          name="message"
          rows={6}
          placeholder="Tell me about your idea or opportunity..."
          value={fields.message}
          onChange={handleChange}
        />
      </div>

      {/* Submit row */}
      <div className="form-submit">
        <Button variant="send" disabled={isLoading} type="submit">
          {isLoading ? 'Sending…' : 'Send Message →'}
        </Button>
        {/* <span className="form-note">I usually reply within 24 hours.</span> */}
      </div>

      {/* Status message */}
      {status.type !== 'idle' && status.type !== 'loading' && (
        <p className={`form-status ${status.type}`}>{status.message}</p>
      )}
    </form>
  );
}