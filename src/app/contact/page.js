import ContactForm from '@/components/ui/ContactForm';

export const metadata = {
  title: 'Contact — Kavi Priya Mohan',
  description:
    'Get in touch with Kavi Priya Mohan — MCA Graduate, Full Stack Developer & UI/UX Designer based in Puducherry, India. Inquire about projects, roles, or collaborations.',
  alternates: {
    canonical: '/contact',
  },
  openGraph: {
    title: 'Contact Kavi Priya Mohan — Full Stack Developer & UI/UX Designer',
    description:
      'Let’s make something good. Reach out for projects, engineering roles, and design collaborations.',
    url: '/contact',
  },
};

export default function ContactPage() {
  return (
    <main className="contact-section section-pad" style={{ paddingTop: '160px', minHeight: '85vh' }}>
      <div className="contact-section-heading">
        <div className="section-label">
          <span>05</span>
          <span className="label-line" />
          <span>Say hello</span>
        </div>
        <h1 className="display">
          Let’s make<br />
          <em>something good.</em>
        </h1>
      </div>

      <div className="contact-layout">
        <div className="contact-copy reveal">
          <h3>
            Let&apos;s create something <em>great</em> together.
          </h3>
          <p>
            For project enquiries, collaborations, internships or full-time opportunities, feel free
            to reach out directly.
          </p>

          <div className="contact-socials">
            <a href="mailto:m.kavipriya1309@gmail.com" aria-label="Email Kavi Priya Mohan">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 7 9 6 9-6" />
              </svg>
              <span>
                <small>EMAIL</small>m.kavipriya1309@gmail.com
              </span>
              <b>↗</b>
            </a>

            <a
              href="https://www.linkedin.com/in/kavi-priya-mohan-258953281/"
              rel="noreferrer"
              target="_blank"
              aria-label="Kavi Priya Mohan on LinkedIn"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M6 9v9M6 6v.01M10 18v-5a3 3 0 0 1 6 0v5m0-5v-1a3 3 0 0 1 6 0v6M10 9v9" />
              </svg>
              <span>
                <small>LINKEDIN</small>Kavi Priya Mohan
              </span>
              <b>↗</b>
            </a>

            <a
              href="https://github.com/Kavi-Priya1309"
              rel="noreferrer"
              target="_blank"
              aria-label="Kavi Priya Mohan on GitHub"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.4-4-1.4-.5-1.3-1.3-1.6-1.3-1.6-1.1-.8.1-.8.1-.8 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.4-5.5-6A4.7 4.7 0 0 1 5.7 4c-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 6 0c2.1-1.5 3.1-1.2 3.1-1.2.6 1.6.2 2.8.1 3.1a4.7 4.7 0 0 1 1.3 3.3c0 4.6-2.8 5.7-5.5 6 .4.3.8 1 .8 2v3c0 .3.2.7.8.6A12 12 0 0 0 12 .3z" />
              </svg>
              <span>
                <small>GITHUB</small>github.com/Kavi-Priya1309
              </span>
              <b>↗</b>
            </a>
          </div>

          <div className="contact-location">
            <span>BASED IN</span>
            <strong>Puducherry, India · Open to remote &amp; on-site roles</strong>
          </div>
        </div>

        <ContactForm />
      </div>
    </main>
  );
}

