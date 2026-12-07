import Link from 'next/link';
import {
  Briefcase,
  Palette,
  Layout,
  Server,
  ShieldCheck,
  FileSearch,
  Sparkles,
  Calendar,
  MapPin,
  ArrowUpRight,
} from 'lucide-react';
import { verifiedExperience } from '@/lib/portfolioData';

const pillarIcons = [Layout, Server, ShieldCheck, FileSearch];

export default function ExperienceSection() {
  return (
    <section id="experience" className="dreamy-experience section-pad" data-gsap-section>
      <div className="container">
        <div className="dreamy-section-head dreamy-section-head--split" data-gsap-stagger>
          <div>
            <div className="section-label">
              <span>02</span>
              <span className="label-line" />
              <span>Experience</span>
            </div>
            <h2 className="dreamy-display">
              Real-world craft in <em>production &amp; design.</em>
            </h2>
          </div>
          <p className="dreamy-section-note">
            INDUSTRY INTERNSHIPS / FULL-STACK &amp; UI/UX DESIGN
          </p>
        </div>

        <div className="dreamy-exp__timeline">
          {verifiedExperience.map((experience) => {
            const isDesign = experience.variant === 'design';
            const RoleIcon = isDesign ? Palette : Briefcase;

            return (
              <div
                key={experience.id}
                className={`dreamy-exp__milestone ${
                  isDesign ? 'dreamy-exp__milestone--design' : 'dreamy-exp__milestone--eng'
                }`}
              >
                <div className="dreamy-exp__rail" aria-hidden="true">
                  <span className="dreamy-exp__node">{experience.index}</span>
                </div>

                <div className="dreamy-exp__layout">
                  <article className="dreamy-exp__summary-card" data-gsap-stagger>
                    <div className="dreamy-exp__badge-line">
                      <span className="dreamy-exp__icon" aria-hidden="true">
                        <RoleIcon size={16} />
                      </span>
                      <span className="dreamy-exp__badge">{experience.badge}</span>
                    </div>

                    <h3 className="dreamy-exp__role">{experience.role}</h3>
                    <p className="dreamy-exp__org">{experience.organization}</p>

                    {(experience.period || experience.mode) && (
                      <div className="dreamy-exp__meta">
                        {experience.period && (
                          <span className="dreamy-exp__meta-chip">
                            <Calendar size={13} aria-hidden="true" />
                            <span>{experience.period}</span>
                          </span>
                        )}
                        {experience.mode && (
                          <span className="dreamy-exp__meta-chip">
                            <MapPin size={13} aria-hidden="true" />
                            <span>{experience.mode}</span>
                          </span>
                        )}
                      </div>
                    )}

                    <p className="dreamy-exp__desc">{experience.summary}</p>

                    {experience.caseStudySlug && (
                      <Link
                        href={`/work/${experience.caseStudySlug}`}
                        className="dreamy-exp__case-link"
                        aria-label={`View ${experience.organization} case study`}
                      >
                        <span>View MedTrack Case Study</span>
                        <ArrowUpRight size={15} aria-hidden="true" />
                      </Link>
                    )}

                    <div className="dreamy-exp__stack-block">
                      <span className="dreamy-exp__stack-label">
                        {experience.stackLabel || 'Internship Stack'}
                      </span>
                      <div className="dreamy-pill-wrap">
                        {experience.stack.map((tech) => (
                          <span key={tech} className="dreamy-tech-chip">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </article>

                  {experience.pillars ? (
                    <div className="dreamy-exp__pillars-grid">
                      {experience.pillars.map((pillar, idx) => {
                        const Icon = pillarIcons[idx % pillarIcons.length];
                        return (
                          <article
                            key={pillar.title}
                            className="dreamy-exp__pillar-card"
                            data-gsap-stagger
                          >
                            <div className="dreamy-exp__pillar-top">
                              <span className="dreamy-exp__pillar-num">0{idx + 1}</span>
                              <span className="dreamy-exp__pillar-icon" aria-hidden="true">
                                <Icon size={17} />
                              </span>
                            </div>
                            <h4>{pillar.title}</h4>
                            <p>{pillar.detail}</p>
                          </article>
                        );
                      })}
                    </div>
                  ) : (
                    <article className="dreamy-exp__resp-panel" data-gsap-stagger>
                      <div className="dreamy-exp__resp-head">
                        <h4 className="dreamy-exp__resp-kicker">Design Contributions</h4>
                        <span className="dreamy-exp__pillar-icon" aria-hidden="true">
                          <Sparkles size={16} />
                        </span>
                      </div>
                      <ul className="dreamy-exp__resp-list">
                        {experience.responsibilities.map((item, idx) => (
                          <li key={item} className="dreamy-exp__resp-item">
                            <span className="dreamy-exp__pillar-num">0{idx + 1}</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </article>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
