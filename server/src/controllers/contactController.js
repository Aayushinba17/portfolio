// // server/src/controllers/contactController.js
// // ─── Single Responsibility: orchestrates one use-case (submit contact) ────────
// // ─── Dependency Inversion:  depends on Contact model & emailService (not impls)

// const Contact            = require('../models/Contact');
// const { sendContactEmail } = require('../services/emailService');

// /**
//  * POST /api/contact
//  *
//  * Flow:
//  *  1. Persist the message to MongoDB (audit trail)
//  *  2. Send notification email to portfolio owner
//  *  3. Respond 201 to client
//  *
//  * Errors are passed to errorHandler via next(err).
//  */
// async function submitContact(req, res, next) {
//   try {
//     const { from_name, from_email, subject, message } = req.body;

//     // 1. Persist to DB
//     // const contact = await Contact.create({ from_name, from_email, subject, message });

//     // 2. Send email (non-blocking — failure logged but doesn't fail the request)
//     sendContactEmail({ from_name, from_email, subject, message }).catch((err) => {
//       console.error('[emailService] Failed to send notification email:', err.message);
//     });

//     // 3. Respond
//     return res.status(201).json({
//       success: true,
//       message: 'Your message has been received. Thank you!',
//       //id:      contact._id,
//     });

//   } catch (err) {
//     next(err); // passes to errorHandler middleware
//   }
// }

// /**
//  * GET /api/contact  (optional — useful for admin review later)
//  * Returns all stored messages, newest first.
//  */
// // async function getContacts(req, res, next) {
// //   try {
// //     const contacts = await Contact.find().sort({ createdAt: -1 });
// //     return res.status(200).json({ success: true, count: contacts.length, data: contacts });
// //   } catch (err) {
// //     next(err);
// //   }
// // }

// module.exports = { submitContact};



const Contact            = require('../models/Contact');
const { sendContactEmail } = require('../services/emailService');


async function submitContact(req, res, next) {
  try {
    const { from_name, from_email, subject, message } = req.body;

    // Send email (non-blocking)
    sendContactEmail({ from_name, from_email, subject, message }).catch((err) => {
      console.error('[emailService] Failed to send notification email:', err.message);
    });

    return res.status(201).json({
      success: true,
      message: 'Your message has been received. Thank you!',
    });
  } catch (err) {
    next(err);
  }
}

module.exports = { submitContact };