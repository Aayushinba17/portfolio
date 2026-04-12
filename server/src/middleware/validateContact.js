// server/src/middleware/validateContact.js
// ─── Single Responsibility: validates incoming contact payload ────────────────
// Keeps the controller clean — it only runs after this guard passes.

const ALLOWED_SUBJECTS = [
  'Internship Opportunity',
  'Project Collaboration',
  'Freelance Work',
  'General Inquiry',
  'Other',
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Express middleware — validates req.body for POST /api/contact.
 * Calls next() on success, sends 400 with error array on failure.
 */
function validateContact(req, res, next) {
  const { from_name, from_email, subject, message } = req.body;
  const errors = [];

  if (!from_name?.trim())
    errors.push('Name is required.');

  if (!from_email?.trim())
    errors.push('Email is required.');
  else if (!EMAIL_REGEX.test(from_email))
    errors.push('A valid email address is required.');

  if (!subject)
    errors.push('Subject is required.');
  else if (!ALLOWED_SUBJECTS.includes(subject))
    errors.push(`Subject must be one of: ${ALLOWED_SUBJECTS.join(', ')}.`);

  if (!message?.trim())
    errors.push('Message is required.');
  else if (message.trim().length > 2000)
    errors.push('Message must be under 2000 characters.');

  if (errors.length > 0) {
    return res.status(400).json({ success: false, errors });
  }

  next();
}

module.exports = validateContact;