import Image from 'next/image';
import ContactForm from '@/components/ui/ContactForm';
import ContactChannels from '@/components/ui/ContactChannels';

export default function ContactSection() {
  return (
    <section id="contact" className="dreamy-contact section-pad" data-gsap-section>
      <div className="container">
        <div className="dreamy-section-head dreamy-section-head--split" data-gsap-stagger>
          <div>
            <div className="section-label">
              <span>06</span>
              <span className="label-line" />
              <span>Say hello</span>
            </div>
            <h2 className="dreamy-display">
              Get in <em>touch.</em>
            </h2>
          </div>
        </div>

        <div className="dreamy-contact__layout">
          <div className="dreamy-contact__left" data-gsap-stagger>
            <div className="dreamy-contact__invite-card">
              <div className="dreamy-contact__avatar">
                <Image
                  src="/assets/images/contact_character_3d.webp"
                  alt="3D illustration of Kavi Priya Mohan ready to connect"
                  width={120}
                  height={120}
                  loading="eager"
                  className="dreamy-contact__avatar-img"
                />
              </div>
              <div>
                <h3>
                  Let&apos;s create something <em>great</em> together.
                </h3>
                <p>
                  Open to full-time developer roles, UI/UX collaborations, and thoughtful product
                  engineering conversations.
                </p>
              </div>
            </div>

            <ContactChannels />
          </div>

          <div className="dreamy-contact__right" data-gsap-stagger>
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
