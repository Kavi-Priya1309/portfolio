import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import CrystalGlassButton from '@/components/ui/CrystalGlassButton';
import EducationCards from '@/components/ui/EducationCards';
import { profileIdentity } from '@/lib/portfolioData';

export const metadata = {
  title: 'About — Kavi Priya Mohan',
  description:
    'About Kavi Priya Mohan — MCA Graduate, Full Stack Developer & UI/UX Designer. Background, design philosophy, technical skills and education.',
  alternates: {
    canonical: '/about',
  },
  openGraph: {
    title: 'About Kavi Priya Mohan — Full Stack Developer & UI/UX Designer',
    description:
      'Curious by nature, careful by craft. Background, philosophy, and technical skills of Kavi Priya Mohan.',
    url: '/about',
  },
};

export default function AboutPage() {
  return (
    <main id="top" tabIndex={-1} className="dreamy-subpage section-pad">
      <div className="container">
        <div className="dreamy-subpage__header">
          <div>
            <div className="section-label">
              <span>01</span>
              <span className="label-line" />
              <span>About {profileIdentity.name}</span>
            </div>
            <h1 className="dreamy-subpage__title">
              Curious by nature,
              <br />
              <em>careful by craft.</em>
            </h1>
            <p className="dreamy-subpage__lede">
              MCA graduate, <strong>Full Stack Developer</strong>, and{' '}
              <strong>UI/UX Designer</strong> passionate about turning thoughtful concepts into{' '}
              <em>meaningful digital experiences.</em>
            </p>
          </div>
        </div>

        <div className="dreamy-about-page__grid">
          <div>
            <div className="dreamy-about-page__prose">
              <p>
                I enjoy combining creative design with technical problem-solving to build responsive
                websites, intuitive interfaces, and practical software applications. My work spans
                frontend development, backend engineering, relational and document databases, and
                user-centered design.
              </p>
              <p>
                Through projects like <strong>MedTrack</strong>, <strong>DocMentor</strong>,{' '}
                <strong>BloodConnect</strong>, <strong>EduConnect</strong>, and{' '}
                <strong>Neo-Banking</strong>, I have explored different areas of software
                engineering—from building RESTful APIs and semantic retrieval pipelines to designing
                high-contrast dual-theme interfaces.
              </p>
              <p>
                I am always curious to learn new technologies, test ideas carefully, and improve how
                people interact with digital products every day.
              </p>
            </div>

            <blockquote className="dreamy-about-page__quote">
              Designing thoughtful experiences.
              <br />
              <em>Building meaningful things with code.</em>
            </blockquote>

            <div className="dreamy-about-page__actions">
              <CrystalGlassButton href="/work">
                <span className="crystal-text">Explore Selected Work</span>
                <ArrowUpRight size={16} className="crystal-arrow" aria-hidden="true" />
              </CrystalGlassButton>

              <Link href="/resume" className="dreamy-ghost-btn">
                <span>View Resume</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>

              <Link href="/contact" className="dreamy-text-cta">
                <span>Start a Conversation</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <aside className="dreamy-about-page__stage" aria-label="Creative studio portrait">
            <Image
              src="/assets/images/about_character_3d.webp"
              alt="3D character illustration of Kavi Priya Mohan designing digital experiences"
              width={360}
              height={360}
              priority
              className="dreamy-about-page__img"
            />
            <div className="dreamy-about-page__stage-chips">
              <span className="dreamy-tech-chip">Full-Stack Web</span>
              <span className="dreamy-tech-chip">UI / UX Design</span>
              <span className="dreamy-tech-chip">RAG &amp; Search</span>
              <span className="dreamy-tech-chip">{profileIdentity.location}</span>
            </div>
          </aside>
        </div>

        <section aria-label="Academic background">
          <div className="dreamy-about-page__edu-head">
            <div className="section-label">
              <span>02</span>
              <span className="label-line" />
              <span>Academic Background</span>
            </div>
            <h2 className="dreamy-display">
              Education &amp; <em>foundations.</em>
            </h2>
          </div>

          <EducationCards />
        </section>
      </div>
    </main>
  );
}
