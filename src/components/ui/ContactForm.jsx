'use client';

import { useState, useRef, useEffect } from 'react';
import CrystalGlassButton from '@/components/ui/CrystalGlassButton';

export default function ContactForm() {
  const stageRef = useRef(null);
  const formRef = useRef(null);
  const shatterTimerRef = useRef(null);
  const shardCleanupTimerRef = useRef(null);
  const resetTimerRef = useRef(null);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    company_hp: '', // Honeypot field for bot trapping
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [isShattering, setIsShattering] = useState(false);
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

  useEffect(() => {
    // Pre-warm MongoDB connection pool quietly so submit is instantaneous
    if (typeof window !== 'undefined') {
      fetch('/api/health').catch(() => { });
    }
    return () => {
      if (shatterTimerRef.current) clearTimeout(shatterTimerRef.current);
      if (shardCleanupTimerRef.current) clearTimeout(shardCleanupTimerRef.current);
      if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
    };
  }, []);

  const handleResetForm = () => {
    setIsShattering(false);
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
    window.requestAnimationFrame(() => {
      const nameInput = formRef.current?.querySelector('#contact-name');
      if (nameInput) nameInput.focus();
    });
  };

  /**
   * Shatters the contact form card into pieces that fly outward and reveals the
   * calm themed confirmation card in the exact same position until dismissed.
   */
  const shatterCard = () => {
    const stage = stageRef.current;
    const form = formRef.current;
    if (!stage || !form) return;

    if (shatterTimerRef.current) clearTimeout(shatterTimerRef.current);
    if (shardCleanupTimerRef.current) clearTimeout(shardCleanupTimerRef.current);
    if (resetTimerRef.current) clearTimeout(resetTimerRef.current);

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!reducedMotion) {
      // 12 distinct polygon shards tiling across the message card
      const shardSpecs = [
        { clip: 'polygon(0% 0%, 36% 0%, 28% 28%, 0% 24%)', x: -95, y: -85, rot: -20, delay: 0 },
        { clip: 'polygon(36% 0%, 72% 0%, 65% 26%, 28% 28%)', x: -10, y: -115, rot: 12, delay: 20 },
        { clip: 'polygon(72% 0%, 100% 0%, 100% 28%, 65% 26%)', x: 95, y: -88, rot: 22, delay: 10 },
        { clip: 'polygon(0% 24%, 28% 28%, 32% 52%, 0% 50%)', x: -112, y: -14, rot: -16, delay: 30 },
        { clip: 'polygon(28% 28%, 65% 26%, 50% 50%)', x: -12, y: -28, rot: -10, delay: 10 },
        { clip: 'polygon(65% 26%, 100% 28%, 100% 50%, 68% 48%)', x: 112, y: -10, rot: 18, delay: 35 },
        { clip: 'polygon(0% 50%, 32% 52%, 26% 75%, 0% 72%)', x: -98, y: 32, rot: -14, delay: 40 },
        { clip: 'polygon(28% 28%, 50% 50%, 68% 48%, 32% 52%)', x: 14, y: 24, rot: 15, delay: 15 },
        { clip: 'polygon(50% 50%, 68% 48%, 100% 50%, 72% 75%)', x: 60, y: 18, rot: -13, delay: 25 },
        { clip: 'polygon(0% 72%, 26% 75%, 32% 100%, 0% 100%)', x: -85, y: 98, rot: -22, delay: 25 },
        { clip: 'polygon(26% 75%, 72% 75%, 68% 100%, 32% 100%)', x: 10, y: 120, rot: 10, delay: 45 },
        { clip: 'polygon(72% 75%, 100% 75%, 100% 100%, 68% 100%)', x: 88, y: 102, rot: 20, delay: 20 },
      ];

      stage.querySelectorAll('.contact-shard').forEach((s) => s.remove());

      shardSpecs.forEach((spec) => {
        const shardDiv = document.createElement('div');
        shardDiv.className = 'contact-shard';
        shardDiv.setAttribute('aria-hidden', 'true');
        shardDiv.inert = true;
        shardDiv.style.clipPath = spec.clip;
        shardDiv.style.webkitClipPath = spec.clip;
        shardDiv.style.setProperty('--shard-x', `${spec.x}px`);
        shardDiv.style.setProperty('--shard-y', `${spec.y}px`);
        shardDiv.style.setProperty('--shard-rotate', `${spec.rot}deg`);
        shardDiv.style.setProperty('--shard-delay', `${spec.delay}ms`);
        shardDiv.style.setProperty('--impact-x', '50%');
        shardDiv.style.setProperty('--impact-y', '72%');

        const clone = form.cloneNode(true);
        clone.setAttribute('aria-hidden', 'true');
        clone.inert = true;
        clone.style.pointerEvents = 'none';
        clone.style.width = `${form.offsetWidth}px`;
        clone.style.height = `${form.offsetHeight}px`;
        clone.style.position = 'absolute';
        clone.style.top = '0';
        clone.style.left = '0';
        clone.style.margin = '0';
        clone.style.boxSizing = 'border-box';
        clone.style.visibility = 'visible';
        clone.style.opacity = '1';
        clone.style.transform = 'none';
        clone.querySelectorAll('[id]').forEach((el) => el.removeAttribute('id'));
        clone.querySelectorAll('[name]').forEach((el) => el.removeAttribute('name'));
        clone.querySelectorAll('a, button, input, textarea, select').forEach((el) => {
          el.setAttribute('tabindex', '-1');
          el.setAttribute('aria-hidden', 'true');
          if ('disabled' in el) el.disabled = true;
        });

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

      setIsShattering(true);

      // Reveal the thanks card in-place right after the card breaks apart
      shatterTimerRef.current = setTimeout(() => {
        setIsShattering(false);
        setIsSent(true);
        setLoading(false);
      }, 520);

      shardCleanupTimerRef.current = setTimeout(() => {
        stage.querySelectorAll('.contact-shard').forEach((s) => s.remove());
      }, 920);
    } else {
      setIsSent(true);
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading || isShattering || isSent) return;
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
      className={`contact-form-stage ${isShattering ? 'is-shattering' : ''} ${isSent ? 'is-sent' : ''}`}
    >
      {/* Small Theme-Based Success Card */}
      <div
        className="contact-success"
        role="status"
        aria-live="polite"
        aria-hidden={!isSent}
      >
        <div className="contact-success-icon" aria-hidden="true">
          ✦
        </div>
        <strong>Thank you for connecting!</strong>
        <span>
          {isSent
            ? 'Your message has been sent successfully. I’ll get back to you soon.'
            : ''}
        </span>
        <button
          type="button"
          className="contact-reset-btn"
          onClick={handleResetForm}
          tabIndex={isSent ? 0 : -1}
          disabled={!isSent}
        >
          Send another message
        </button>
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
            aria-hidden="true"
            autoComplete="off"
            value={formData.company_hp}
            onChange={handleChange}
          />
        </div>

        <div className="contact-form-row">
          <label htmlFor="contact-name">
            Full name
            <input
              id="contact-name"
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              autoComplete="name"
              required
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? 'error-name' : undefined}
              placeholder="Your name"
              className={errors.name ? 'is-invalid' : ''}
              disabled={loading || isSent}
            />
            {errors.name && (
              <span id="error-name" className="field-error is-visible" role="alert">
                {errors.name}
              </span>
            )}
          </label>

          <label htmlFor="contact-email">
            Email address
            <input
              id="contact-email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              autoComplete="email"
              required
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'error-email' : undefined}
              placeholder="your.email@example.com"
              className={errors.email ? 'is-invalid' : ''}
              disabled={loading || isSent}
            />
            {errors.email && (
              <span id="error-email" className="field-error is-visible" role="alert">
                {errors.email}
              </span>
            )}
          </label>
        </div>

        <label htmlFor="contact-subject">
          Subject
          <input
            id="contact-subject"
            type="text"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            required
            aria-invalid={Boolean(errors.subject)}
            aria-describedby={errors.subject ? 'error-subject' : undefined}
            placeholder="Project enquiry, role, or hello"
            className={errors.subject ? 'is-invalid' : ''}
            disabled={loading || isSent}
          />
          {errors.subject && (
            <span id="error-subject" className="field-error is-visible" role="alert">
              {errors.subject}
            </span>
          )}
        </label>

        <label htmlFor="contact-message">
          Message
          <textarea
            id="contact-message"
            name="message"
            rows="3"
            value={formData.message}
            onChange={handleChange}
            required
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? 'error-message' : undefined}
            placeholder="Tell me about your idea or opportunity..."
            className={errors.message ? 'is-invalid' : ''}
            disabled={loading || isSent}
          />
          {errors.message && (
            <span id="error-message" className="field-error is-visible" role="alert">
              {errors.message}
            </span>
          )}
        </label>

        {errorMessage && (
          <div className="contact-form-error" role="alert">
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
