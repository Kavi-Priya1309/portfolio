'use client';

import { useState, useRef, useEffect } from 'react';
import { Mail, Copy, Check, ArrowUpRight } from 'lucide-react';
import { profileIdentity } from '@/lib/portfolioData';

/** Renders Email (with one-click Copy), LinkedIn, and GitHub contact channel cards. */
export default function ContactChannels() {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(profileIdentity.email);
        setCopied(true);
        if (timerRef.current) window.clearTimeout(timerRef.current);
        timerRef.current = window.setTimeout(() => setCopied(false), 2400);
      }
    } catch (e) {}
  };

  return (
    <div className="dreamy-contact__channels">
      <div className="dreamy-contact__channel-card">
        <a
          href={`mailto:${profileIdentity.email}`}
          className="dreamy-contact__channel-main"
          aria-label="Email Kavi Priya Mohan"
        >
          <span className="dreamy-contact__channel-icon" aria-hidden="true">
            <Mail size={17} />
          </span>
          <span>
            <small>EMAIL</small>
            <strong>{profileIdentity.email}</strong>
          </span>
        </a>
        <button
          type="button"
          onClick={handleCopyEmail}
          className="dreamy-contact__copy-btn"
          aria-label={copied ? 'Email address copied' : 'Copy email address'}
          title="Copy email address"
        >
          {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
          <span>{copied ? 'Copied' : 'Copy'}</span>
        </button>
      </div>

      <a
        href={profileIdentity.linkedin}
        rel="noreferrer"
        target="_blank"
        className="dreamy-contact__channel-card dreamy-contact__channel-link"
        aria-label="Kavi Priya Mohan on LinkedIn"
      >
        <span className="dreamy-contact__channel-icon" aria-hidden="true">
          in
        </span>
        <span>
          <small>LINKEDIN</small>
          <strong>{profileIdentity.name}</strong>
        </span>
        <ArrowUpRight size={16} className="dreamy-contact__arrow" aria-hidden="true" />
      </a>

      <a
        href={profileIdentity.github}
        rel="noreferrer"
        target="_blank"
        className="dreamy-contact__channel-card dreamy-contact__channel-link"
        aria-label="Kavi Priya Mohan on GitHub"
      >
        <span className="dreamy-contact__channel-icon" aria-hidden="true">
          &lt;/&gt;
        </span>
        <span>
          <small>GITHUB</small>
          <strong>github.com/Kavi-Priya1309</strong>
        </span>
        <ArrowUpRight size={16} className="dreamy-contact__arrow" aria-hidden="true" />
      </a>
    </div>
  );
}
