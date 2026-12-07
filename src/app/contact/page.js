import Image from 'next/image';
import { ShieldCheck } from 'lucide-react';
import ContactForm from '@/components/ui/ContactForm';
import ContactChannels from '@/components/ui/ContactChannels';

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
    <main id="top" tabIndex={-1} className="dreamy-subpage section-pad">
      <div className="container">
        <div className="dreamy-subpage__header">
          <div>
            <div className="section-label">
              <span>05</span>
              <span className="label-line" />
              <span>Say hello</span>
            </div>
            <h1 className="dreamy-subpage__title">
              Let&apos;s make
              <br />
              <em>something good.</em>
            </h1>
            <p className="dreamy-subpage__lede">
              For project enquiries, collaborations, internships, or full-time software engineering
              opportunities, reach out directly or send a message below.
            </p>
          </div>
        </div>

        <div className="dreamy-contact__layout">
          <div>
            <div className="dreamy-contact__invite-card">
              <div className="dreamy-contact__avatar">
                <Image
                  src="/assets/images/contact_character_3d.webp"
                  alt="3D character illustration of Kavi Priya Mohan ready to connect"
                  width={120}
                  height={120}
                  priority
                  className="dreamy-contact__avatar-img"
                />
              </div>
              <div>
                <h2>
                  Let&apos;s create something <em>great</em> together.
                </h2>
                <p>
                  Thoughtful web applications, clean APIs, and responsive user experiences built
                  with care.
                </p>
              </div>
            </div>

            <ContactChannels />

            <div className="dreamy-contact-page__note">
              <strong>
                <ShieldCheck size={15} style={{ verticalAlign: 'text-bottom', marginRight: '6px' }} aria-hidden="true" />
                Direct &amp; Reliable Delivery
              </strong>
              Messages submitted here are securely stored and dispatched straight to my inbox.
              Direct phone details remain available inside my downloadable resume PDF.
            </div>
          </div>

          <div className="dreamy-contact__right">
            <ContactForm />
          </div>
        </div>
      </div>
    </main>
  );
}
