'use client';

import { useState, useRef } from 'react';
import CrystalGlassButton from '@/components/ui/CrystalGlassButton';

export default function ContactForm() {
  const stageRef = useRef(null);
  const formRef = useRef(null);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    company_hp: '', // Honeypot field for bot trapping
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);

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
    if (errorMessage) setErrorMessage(null);
  };

  /**
   * Shatters the contact form card into crystal pieces that fly outward,
   * revealing the small theme-based "Thank you for connecting" card.
   */
  const shatterCard = () => {
    const stage = stageRef.current;
    const form = formRef.current;
    if (!stage || !form) return;

    // Check if user prefers reduced motion
    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!reducedMotion) {
      // 12 distinct polygon shards that tile across the entire rectangular card
      const shardSpecs = [
        // Top row
        { clip: 'polygon(0% 0%, 36% 0%, 28% 28%, 0% 24%)', x: -100, y: -90, rot: -22, delay: 0 },
        { clip: 'polygon(36% 0%, 72% 0%, 65% 26%, 28% 28%)', x: -10, y: -120, rot: 14, delay: 30 },
        { clip: 'polygon(72% 0%, 100% 0%, 100% 28%, 65% 26%)', x: 105, y: -95, rot: 24, delay: 15 },
        // Upper-mid row
        { clip: 'polygon(0% 24%, 28% 28%, 32% 52%, 0% 50%)', x: -120, y: -15, rot: -18, delay: 40 },
        { clip: 'polygon(28% 28%, 65% 26%, 50% 50%)', x: -15, y: -30, rot: -12, delay: 10 },
        { clip: 'polygon(65% 26%, 100% 28%, 100% 50%, 68% 48%)', x: 120, y: -10, rot: 20, delay: 45 },
        // Lower-mid row
        { clip: 'polygon(0% 50%, 32% 52%, 26% 75%, 0% 72%)', x: -105, y: 35, rot: -15, delay: 50 },
        { clip: 'polygon(28% 28%, 50% 50%, 68% 48%, 32% 52%)', x: 15, y: 25, rot: 16, delay: 20 },
        { clip: 'polygon(50% 50%, 68% 48%, 100% 50%, 72% 75%)', x: 65, y: 20, rot: -14, delay: 35 },
        // Bottom row
        { clip: 'polygon(0% 72%, 26% 75%, 32% 100%, 0% 100%)', x: -90, y: 105, rot: -24, delay: 35 },
        { clip: 'polygon(26% 75%, 72% 75%, 68% 100%, 32% 100%)', x: 10, y: 130, rot: 12, delay: 60 },
        { clip: 'polygon(72% 75%, 100% 75%, 100% 100%, 68% 100%)', x: 95, y: 110, rot: 22, delay: 25 },
      ];

      // Clean up any old shards
      stage.querySelectorAll('.contact-shard').forEach((s) => s.remove());

      shardSpecs.forEach((spec) => {
        const shardDiv = document.createElement('div');
        shardDiv.className = 'contact-shard';
        shardDiv.style.clipPath = spec.clip;
        shardDiv.style.webkitClipPath = spec.clip;
        shardDiv.style.setProperty('--shard-x', `${spec.x}px`);
        shardDiv.style.setProperty('--shard-y', `${spec.y}px`);
        shardDiv.style.setProperty('--shard-rotate', `${spec.rot}deg`);
        shardDiv.style.setProperty('--shard-delay', `${spec.delay}ms`);
        shardDiv.style.setProperty('--impact-x', '50%');
        shardDiv.style.setProperty('--impact-y', '85%');

        // Clone form into shard with exact geometry so it looks like the real card breaking
        const clone = form.cloneNode(true);
        clone.style.pointerEvents = 'none';
        clone.style.width = `${form.offsetWidth}px`;
        clone.style.height = `${form.offsetHeight}px`;
        clone.style.position = 'absolute';
        clone.style.top = '0';
        clone.style.left = '0';
        clone.style.margin = '0';
        clone.style.boxSizing = 'border-box';
        clone.style.visibility = 'visible';
        clone.querySelectorAll('[id]').forEach((el) => el.removeAttribute('id'));

        // Copy input values into clone so shards visually show what the user typed
        const origInputs = form.querySelectorAll('input, textarea');
        const cloneInputs = clone.querySelectorAll('input, textarea');
        origInputs.forEach((inp, idx) => {
          if (cloneInputs[idx]) {
            cloneInputs[idx].value = inp.value;
          }
        });

        shardDiv.appendChild(clone);
        stage.appendChild(shardDiv);
      });

      // Remove shards after animation finishes (720ms + 60ms delay)
      setTimeout(() => {
        stage.querySelectorAll('.contact-shard').forEach((s) => s.remove());
      }, 850);
    }

    // Activate is-sent state: hides original form and reveals .contact-success card
    setIsSent(true);

    // After 3 to 5 seconds (4s), restore the "Let's talk" form card
    setTimeout(() => {
      setIsSent(false);
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: '',
        company_hp: '',
      });
      setErrors({});
      setLoading(false);
      setErrorMessage(null);
    }, 4000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading || isSent) return;
    if (!validate()) return;

    setLoading(true);
    setErrorMessage(null);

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
        // Trigger card shatter animation & show small theme-based success card
        shatterCard();
      } else if (response.status === 400 && data.errors) {
        setErrors(data.errors);
        setErrorMessage(data.message || 'Please review the highlighted fields.');
        setLoading(false);
      } else if (response.status === 429) {
        setErrorMessage(data.message || 'Too many submissions. Please wait a few minutes.');
        setLoading(false);
      } else {
        setErrorMessage(data.message || 'Something went wrong. Please try again later.');
        setLoading(false);
      }
    } catch (networkError) {
      setErrorMessage(
        'Network connection error. Please check your internet connection and try again.'
      );
      setLoading(false);
    }
  };

  return (
    <div
      ref={stageRef}
      className={`contact-form-stage ${isSent ? 'is-sent' : ''}`}
    >
      {/* Small Theme-Based Success Card */}
      <div
        className="contact-success"
        role="status"
        aria-live="polite"
      >
        <div className="contact-success-icon" aria-hidden="true">
          ✦
        </div>
        <strong>Thank you for connecting!</strong>
        <span>
          Your message has been sent successfully. I’ll get back to you soon.
        </span>
      </div>

      {/* The "Let's talk" Contact Form Card */}
      <form
        ref={formRef}
        className="contact-form"
        onSubmit={handleSubmit}
        noValidate
      >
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
              disabled={loading || isSent}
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
              disabled={loading || isSent}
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
            disabled={loading || isSent}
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
            disabled={loading || isSent}
          />
          {errors.message && (
            <span className="field-error is-visible" aria-live="polite">
              {errors.message}
            </span>
          )}
        </label>

        {errorMessage && (
          <div
            className="contact-form-error"
            role="alert"
            style={{
              display: 'block',
              background: 'rgba(235, 87, 87, 0.14)',
              borderColor: 'rgba(235, 87, 87, 0.45)',
              color: '#ff9494',
            }}
          >
            {errorMessage}
          </div>
        )}

        <CrystalGlassButton
          type="submit"
          className={`button-crystal-glass--submit ${loading ? 'is-loading' : ''}`}
          id="contactSubmitBtn"
          disabled={loading || isSent}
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
