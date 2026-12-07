import { GraduationCap } from 'lucide-react';
import { verifiedEducation } from '@/lib/portfolioData';

/** Renders verified academic credential cards with accessible CGPA gauges. */
export default function EducationCards({ stagger = false }) {
  const circumference = 2 * Math.PI * 26;

  return (
    <div className="dreamy-edu__grid">
      {verifiedEducation.map((edu) => {
        const dashOffset = circumference * (1 - edu.cgpaPercent / 100);
        return (
          <article
            key={edu.id}
            className="dreamy-edu__card"
            {...(stagger ? { 'data-gsap-stagger': true } : {})}
          >
            <div className="dreamy-edu__card-top">
              <span className="dreamy-edu__badge">
                <GraduationCap size={14} aria-hidden="true" />
                <span>
                  {edu.period} · {edu.level}
                </span>
              </span>

              <div
                className="dreamy-edu__gauge"
                role="img"
                aria-label={`CGPA ${edu.cgpa} out of 10`}
              >
                <svg viewBox="0 0 64 64" width="60" height="60" aria-hidden="true">
                  <circle cx="32" cy="32" r="26" className="dreamy-edu__gauge-track" />
                  <circle
                    cx="32"
                    cy="32"
                    r="26"
                    className="dreamy-edu__gauge-fill"
                    strokeDasharray={circumference}
                    strokeDashoffset={dashOffset}
                  />
                </svg>
                <span className="dreamy-edu__gauge-val" aria-hidden="true">
                  <strong>{edu.cgpa}</strong>
                  <small>/10</small>
                </span>
              </div>
            </div>

            <h3 className="dreamy-edu__degree">{edu.degree}</h3>
            <p className="dreamy-edu__institution">{edu.institution}</p>
            <p className="dreamy-edu__desc">{edu.summary}</p>
          </article>
        );
      })}
    </div>
  );
}
