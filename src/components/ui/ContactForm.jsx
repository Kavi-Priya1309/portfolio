'use client';

import { useState } from 'react';
import CrystalGlassButton from '@/components/ui/CrystalGlassButton';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    company_hp: '', // Honeypot field for bot trapping
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [serverNotice, setServerNotice] = useState(null);

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) errs.name = 'Please enter your name.';
    else if (formData.name.trim().length > 100) errs.name = 'Name cannot exceed 100 characters.';

    if (!formData.email.trim()) {
      errs.email = 'Please enter your email address.';
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
      if (!emailRegex.test(formData.email.trim())) {
        errs.email = 'Please enter a valid email address.';
      } else if (formData.email.trim().length > 255) {
        errs.email = 'Email cannot exceed 255 characters.';
      }
    }

    if (!formData.subject.trim()) errs.subject = 'Please enter a subject.';
    else if (formData.subject.trim().length > 200) errs.subject = 'Subject cannot exceed 200 characters.';

    if (!formData.message.trim()) errs.message = 'Please enter your message.';
    else if (formData.message.trim().length > 5000) errs.message = 'Message cannot exceed 5000 characters.';

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (serverNotice) setServerNotice(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;
    if (!validate()) return;

    setLoading(true);
    setServerNotice(null);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json().catch(() => ({}));

      if (response.ok && data.success) {
        setServerNotice({
          type: 'success',
          message: data.message || 'Your message has been sent successfully. Thank you!',
        });
        // Reset form ONLY on successful submission
        setFormData({
          name: '',
          email: '',
          subject: '',
          message: '',
          company_hp: '',
        });
        setErrors({});
      } else if (response.status === 400 && data.errors) {
        setErrors(data.errors);
        setServerNotice({
          type: 'error',
          message: data.message || 'Please review the highlighted fields.',
        });
      } else if (response.status === 429) {
        setServerNotice({
          type: 'error',
          message: data.message || 'Too many submissions. Please wait 10 minutes.',
        });
      } else {
        setServerNotice({
          type: 'error',
          message: data.message || 'Something went wrong. Please try again later.',
        });
      }
    } catch (networkError) {
      setServerNotice({
        type: 'error',
        message: 'Network connection error. Please check your internet connection and try again.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="contact-form-stage">
      <form className="contact-form" onSubmit={handleSubmit} noValidate>
        {/* Invisible honeypot field to block automated spam bots */}
        <div
          style={{
            position: 'absolute',
            left: '-9999px',
            opacity: 0,
            height: 0,
            overflow: 'hidden',
          }}
          aria-hidden="true"
        >
          <label htmlFor="company_hp_input">Leave this field blank</label>
          <input
            id="company_hp_input"
            type="text"
            name="company_hp"
            tabIndex={-1}
            autoComplete="off"
            value={formData.company_hp}
            onChange={handleChange}
          />
        </div>

        <div className="contact-form-row">
          <label>
            Full name
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              autoComplete="name"
              required
              placeholder="Your name"
              className={errors.name ? 'is-invalid' : ''}
              disabled={loading}
            />
            {errors.name && (
              <span className="field-error is-visible" aria-live="polite">
                {errors.name}
              </span>
            )}
          </label>

          <label>
            Email address
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              autoComplete="email"
              required
              placeholder="your.email@example.com"
              className={errors.email ? 'is-invalid' : ''}
              disabled={loading}
            />
            {errors.email && (
              <span className="field-error is-visible" aria-live="polite">
                {errors.email}
              </span>
            )}
          </label>
        </div>

        <label>
          Subject
          <input
            type="text"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            required
            placeholder="Project enquiry, role, or hello"
            className={errors.subject ? 'is-invalid' : ''}
            disabled={loading}
          />
          {errors.subject && (
            <span className="field-error is-visible" aria-live="polite">
              {errors.subject}
            </span>
          )}
        </label>

        <label>
          Message
          <textarea
            name="message"
            rows="6"
            value={formData.message}
            onChange={handleChange}
            required
            placeholder="Tell me about your idea or opportunity..."
            className={errors.message ? 'is-invalid' : ''}
            disabled={loading}
          />
          {errors.message && (
            <span className="field-error is-visible" aria-live="polite">
              {errors.message}
            </span>
          )}
        </label>

        {serverNotice && (
          <div
            className={`contact-form-${serverNotice.type === 'success' ? 'success' : 'error'}`}
            role="alert"
            style={{
              display: 'block',
              background:
                serverNotice.type === 'success'
                  ? 'rgba(185, 155, 234, 0.16)'
                  : 'rgba(235, 87, 87, 0.14)',
              borderColor:
                serverNotice.type === 'success'
                  ? 'rgba(185, 155, 234, 0.45)'
                  : 'rgba(235, 87, 87, 0.45)',
              color: serverNotice.type === 'success' ? 'var(--lav)' : '#ff9494',
            }}
          >
            {serverNotice.type === 'success' && <span style={{ marginRight: '6px' }}>✦</span>}
            {serverNotice.message}
          </div>
        )}

        <CrystalGlassButton
          type="submit"
          className={`button-crystal-glass--submit ${loading ? 'is-loading' : ''}`}
          id="contactSubmitBtn"
          disabled={loading}
        >
          <span className="button-spinner" aria-hidden="true" />
          <span className="button-text">{loading ? 'Sending...' : 'Send message'}</span>
          <span className="crystal-arrow" aria-hidden="true">
            ↗
          </span>
        </CrystalGlassButton>
      </form>
    </div>
  );
}
