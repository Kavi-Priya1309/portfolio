'use client';

import Link from 'next/link';
import { FileDown, Printer, ArrowUpRight, Mail } from 'lucide-react';
import CrystalGlassButton from '@/components/ui/CrystalGlassButton';
import {
  profileIdentity,
  verifiedSkillGroups,
  verifiedCoreStrengths,
  verifiedAreasOfInterest,
} from '@/lib/portfolioData';
import { projectsList } from '@/lib/projectsData';

export default function ResumePage() {
  const handlePrint = () => {
    if (typeof window !== 'undefined') {
      window.print();
    }
  };

  return (
    <main id="top" tabIndex={-1} className="dreamy-subpage section-pad">
      <div className="container">
        <div className="dreamy-subpage__header">
          <div>
            <div className="section-label">
              <span>04</span>
              <span className="label-line" />
              <span>Resume · {profileIdentity.name}</span>
            </div>
            <h1 className="dreamy-subpage__title">
              Full stack developer
              <br />
              <em>with a designer&apos;s eye.</em>
            </h1>
          </div>

          <div className="dreamy-resume__actions">
            <CrystalGlassButton
              href={profileIdentity.resumePdf}
              external
              id="resumeDownloadBtn"
              aria-label="Download or view Kavi Priya Mohan Resume PDF in a new tab"
            >
              <FileDown size={16} className="crystal-icon" aria-hidden="true" />
              <span className="crystal-text">Download / View Resume PDF</span>
              <ArrowUpRight size={15} className="crystal-arrow" aria-hidden="true" />
            </CrystalGlassButton>

            <button
              type="button"
              className="dreamy-resume__print-btn"
              onClick={handlePrint}
              aria-label="Print web resume"
            >
              <Printer size={15} aria-hidden="true" />
              <span>Print Web Resume</span>
            </button>
          </div>
        </div>

        <section className="dreamy-resume__summary" aria-label="Professional Summary">
          <div className="dreamy-resume__summary-top">
            <strong>
              {profileIdentity.name} · {profileIdentity.location}
            </strong>
            <div className="dreamy-resume__links">
              <a href={`mailto:${profileIdentity.email}`}>
                <Mail size={13} aria-hidden="true" />
                <span>{profileIdentity.email}</span>
              </a>
              <a href={profileIdentity.github} target="_blank" rel="noopener noreferrer">
                <span>GitHub</span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
              <a href={profileIdentity.linkedin} target="_blank" rel="noopener noreferrer">
                <span>LinkedIn</span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            </div>
          </div>

          <p>
            MCA graduate with practical experience in full-stack web development and UI/UX design
            through industry internship work and academic projects. Skilled in JavaScript, React.js,
            Next.js, Node.js, Express.js, NestJS, PostgreSQL, MongoDB, RESTful APIs, authentication,
            Figma, and Python-based AI semantic retrieval systems.
          </p>
        </section>

        <section className="dreamy-resume__section" aria-label="Technical Toolkit">
          <h2 className="dreamy-resume__heading" style={{ borderBottom: 'none', marginBottom: '16px' }}>
            Technical Toolkit
          </h2>
          <div className="dreamy-resume__skills-grid">
            {verifiedSkillGroups.map((group, idx) => {
              const isTrailingSpan =
                verifiedSkillGroups.length % 3 === 1 && idx === verifiedSkillGroups.length - 1;
              return (
                <div
                  key={group.id}
                  className={`dreamy-resume__skill-box ${
                    isTrailingSpan ? 'dreamy-resume__skill-box--wide' : ''
                  }`}
                >
                  <h3>
                    {group.number} · {group.category}
                  </h3>
                  <div className="dreamy-pill-wrap">
                    {group.skills.map((skill) => (
                      <span key={skill} className="dreamy-tech-chip">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="dreamy-resume__section" aria-label="Selected Projects">
          <div className="dreamy-resume__section-head">
            <h2 className="dreamy-resume__heading" style={{ borderBottom: 'none', marginBottom: 0 }}>
              Selected Projects
            </h2>
            <Link href="/work" className="dreamy-resume__section-link">
              <span>Explore Case Studies</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </div>
          <div className="dreamy-resume__projects-grid">
            {projectsList.map((project) => (
              <Link
                key={project.slug}
                href={`/work/${project.slug}`}
                className="dreamy-resume__project-card"
              >
                <div className="dreamy-resume__project-top">
                  <span className="dreamy-resume__kicker">
                    {project.number} · {project.category}
                  </span>
                  <ArrowUpRight size={15} className="dreamy-resume__project-arrow" aria-hidden="true" />
                </div>
                <h3>{project.shortName}</h3>
                <p>{project.type}</p>
                <div className="dreamy-pill-wrap">
                  {project.tags.slice(0, 4).map((tag) => (
                    <span key={tag} className="dreamy-tech-chip">
                      {tag}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section
          className="dreamy-resume__section dreamy-resume__columns"
          aria-label="Core Strengths and Areas of Interest"
        >
          <div className="dreamy-resume__panel">
            <h2 className="dreamy-resume__heading">Core Strengths</h2>
            <div className="dreamy-pill-wrap">
              {verifiedCoreStrengths.map((item) => (
                <span key={item} className="dreamy-tech-chip">
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="dreamy-resume__panel">
            <h2 className="dreamy-resume__heading">Areas of Interest</h2>
            <div className="dreamy-pill-wrap">
              {verifiedAreasOfInterest.map((item) => (
                <span key={item} className="dreamy-tech-chip">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
