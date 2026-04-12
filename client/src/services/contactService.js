// services/contactService.js
// ─── Dependency Inversion Principle ───────────────────────────────────────────
// Components depend on THIS abstraction, not on fetch/axios directly.
// To swap the transport layer (axios, fetch, GraphQL), change only this file.

import config from '../constants/config';

/**
 * Submits contact form data to the Express backend.
 * @param {{ from_name: string, from_email: string, subject: string, message: string }} payload
 * @returns {Promise<{ success: boolean, message: string }>}
 * @throws {Error} on non-2xx response or network failure
 */
export async function submitContact(payload) {
  const url = `${config.api.baseUrl}${config.api.contactEndpoint}`;

  const response = await fetch(url, {
    method:  'POST',
    headers: { 'Content-Type': 'application/json' },
    body:    JSON.stringify(payload),
  });

  if (!response.ok) {
    const data = await response.json().catch(() => ({}));
    throw new Error(data.message || `Server error ${response.status}`);
  }

  return response.json();
}