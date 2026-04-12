// // components/Contact/ContactForm.jsx
// // ─── Single Responsibility: PURE form UI — zero business logic here ───────────
// // All logic lives in useContactForm hook (SRP, DIP).

// import React from 'react';
// import Button           from '../common/Button';
// import { useContactForm } from '../../hooks/useContactForm';
// import { CONTACT }       from '../../constants/data';

// export default function ContactForm() {
//   const { fields, status, handleChange, handleSubmit } = useContactForm();

//   const isLoading = status.type === 'loading';

//   return (
//     <form className="contact-form fade-up" onSubmit={handleSubmit} noValidate>

//       {/* Row: Name + Email */}
//       <div className="form-row">
//         <div className="form-group">
//           <label htmlFor="from_name">Name</label>
//           <input
//             id="from_name"
//             name="from_name"
//             type="text"
//             placeholder="Enter your name"
//             value={fields.from_name}
//             onChange={handleChange}
//           />
//         </div>
//         <div className="form-group">
//           <label htmlFor="from_email">Email</label>
//           <input
//             id="from_email"
//             name="from_email"
//             type="email"
//             placeholder="Enter your email"
//             value={fields.from_email}
//             onChange={handleChange}
//           />
//         </div>
//       </div>

//       {/* Subject */}
//       <div className="form-group">
//         <label htmlFor="subject">Subject</label>
//         <select
//           id="subject"
//           name="subject"
//           value={fields.subject}
//           onChange={handleChange}
//         >
//           <option value="" disabled>Select a topic...</option>
//           {CONTACT.subjectOptions.map((opt) => (
//             <option key={opt} value={opt}>{opt}</option>
//           ))}
//         </select>
//       </div>

//       {/* Message */}
//       <div className="form-group">
//         <label htmlFor="message">Message</label>
//         <textarea
//           id="message"
//           name="message"
//           rows={6}
//           placeholder="Tell me about your idea or opportunity..."
//           value={fields.message}
//           onChange={handleChange}
//         />
//       </div>

//       {/* Submit row */}
//       <div className="form-submit">
//         <Button variant="send" disabled={isLoading} type="submit">
//           {isLoading ? 'Sending…' : 'Send Message →'}
//         </Button>
//         {/* <span className="form-note">I usually reply within 24 hours.</span> */}
//       </div>

//       {/* Status message */}
//       {status.type !== 'idle' && status.type !== 'loading' && (
//         <p className={`form-status ${status.type}`}>{status.message}</p>
//       )}
//     </form>
//   );
// }


// src/components/Contact/ContactForm.jsx
import React, { useState } from 'react';
import emailjs from '@emailjs/browser';
import Button from '../common/Button';
import { CONTACT } from '../../constants/data';

export default function ContactForm() {
  const [fields, setFields] = useState({
    from_name: '',
    from_email: '',
    subject: '',
    message: '',
  });

  const [status, setStatus] = useState({ type: 'idle', message: '' });

  const handleChange = (e) => {
    setFields({ ...fields, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: 'loading' });

    // Basic validation
    if (!fields.from_name || !fields.from_email || !fields.subject || !fields.message) {
      setStatus({ type: 'error', message: 'Please fill in all fields.' });
      return;
    }

    try {
      await emailjs.send(
        'service_17',           // ← Replace with your EmailJS Service ID
        'template_ph186jf',          // ← Replace with your EmailJS Template ID
        {
          from_name: fields.from_name,
          from_email: fields.from_email,
          subject: fields.subject,
          message: fields.message,
        },
        'rUm1rp_QuBWlvxkmt'            // ← Replace with your EmailJS Public Key
      );

      setStatus({
        type: 'success',
        message: '✓ Message sent successfully! I will reply soon.',
      });

      // Clear form
      setFields({ from_name: '', from_email: '', subject: '', message: '' });
    } catch (error) {
      console.error('EmailJS error:', error);
      setStatus({
        type: 'error',
        message: 'Failed to send message. Please try again or email me directly.',
      });
    }
  };

  return (
    <form className="contact-form fade-up" onSubmit={handleSubmit} noValidate>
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
            required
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
            required
          />
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="subject">Subject</label>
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
          rows={6}
          placeholder="Tell me about your idea or opportunity..."
          value={fields.message}
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-submit">
        <Button variant="send" disabled={status.type === 'loading'} type="submit">
          {status.type === 'loading' ? 'Sending…' : 'Send Message →'}
        </Button>
      </div>

      {status.type !== 'idle' && status.type !== 'loading' && (
        <p className={`form-status ${status.type}`}>{status.message}</p>
      )}
    </form>
  );
}