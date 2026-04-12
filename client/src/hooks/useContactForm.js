// hooks/useContactForm.js
// ─── Single Responsibility: form state + validation + submission ───────────────
// Keeps ContactForm.jsx as pure UI — no logic inside components.

import { useState } from 'react';
import { submitContact } from '../services/contactService';

const INITIAL_STATE = {
  from_name:  '',
  from_email: '',
  subject:    '',
  message:    '',
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Validates the form fields.
 * @param {object} fields
 * @returns {string|null} error message or null if valid
 */
function validate({ from_name, from_email, subject, message }) {
  if (!from_name.trim())  return 'Please enter your name.';
  if (!from_email.trim()) return 'Please enter your email.';
  if (!EMAIL_REGEX.test(from_email)) return 'Please enter a valid email address.';
  if (!subject)           return 'Please select a subject.';
  if (!message.trim())    return 'Please write a message.';
  return null;
}

/**
 * @returns {{
 *   fields: object,
 *   status: { type: 'idle'|'loading'|'success'|'error', message: string },
 *   handleChange: function,
 *   handleSubmit: function
 * }}
 */
export function useContactForm() {
  const [fields, setFields] = useState(INITIAL_STATE);
  const [status, setStatus] = useState({ type: 'idle', message: '' });

  function handleChange(e) {
    const { name, value } = e.target;
    setFields((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const error = validate(fields);
    if (error) {
      setStatus({ type: 'error', message: error });
      return;
    }

    setStatus({ type: 'loading', message: '' });

    try {
      await submitContact(fields);
      setStatus({ type: 'success', message: "✓ Message sent! I'll get back to you soon." });
      setFields(INITIAL_STATE);
    } catch (err) {
      setStatus({
        type: 'error',
        message: 'Oops! Something went wrong. Please email me directly.',
      });
    }
  }

  return { fields, status, handleChange, handleSubmit };
}