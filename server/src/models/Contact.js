// server/src/models/Contact.js
// ─── Single Responsibility: defines Contact schema & model only ───────────────

const mongoose = require('mongoose');

const contactSchema = new mongoose.Schema(
  {
    from_name: {
      type:     String,
      required: [true, 'Name is required'],
      trim:     true,
      maxlength: [100, 'Name must be under 100 characters'],
    },
    from_email: {
      type:      String,
      required:  [true, 'Email is required'],
      trim:      true,
      lowercase: true,
      match: [
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        'Please provide a valid email address',
      ],
    },
    subject: {
      type:     String,
      required: [true, 'Subject is required'],
      enum: {
        values:  ['Internship Opportunity', 'Project Collaboration', 'Freelance Work', 'General Inquiry', 'Other'],
        message: '{VALUE} is not a valid subject',
      },
    },
    message: {
      type:      String,
      required:  [true, 'Message is required'],
      trim:      true,
      maxlength: [2000, 'Message must be under 2000 characters'],
    },
    status: {
      type:    String,
      enum:    ['unread', 'read', 'replied'],
      default: 'unread',
    },
  },
  {
    timestamps: true, // adds createdAt + updatedAt automatically
  }
);

module.exports = mongoose.model('Contact', contactSchema);