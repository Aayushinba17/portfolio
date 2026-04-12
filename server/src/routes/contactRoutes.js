// server/src/routes/contactRoutes.js
// ─── Single Responsibility: route → middleware → controller mapping only ───────
// Open/Closed: add new routes here without touching controller or middleware.

const express         = require('express');
const validateContact = require('../middleware/validateContact');
const { submitContact, getContacts } = require('../controllers/contactController');

const router = express.Router();

// POST /api/contact  — validate first, then hand off to controller
router.post('/', validateContact, submitContact);

// GET  /api/contact  — for admin review (protect with auth middleware later)
router.get('/',  getContacts);

module.exports = router;