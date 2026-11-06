import Link from 'next/link';

export default function WorkSection() {
  return (
    <section id="work" className="work-section section-pad">
      <div className="section-heading">
        <div className="section-label">
          <span>03</span>
          <span className="label-line" />
          <span>Selected work</span>
        </div>
        <Link className="text-link" href="/work">
          View all work <span>↗</span>
        </Link>
      </div>

      <h2 className="display reveal">
        A few things I’ve<br />
        <em>made with care.</em>
      </h2>

      <div className="project-grid">
        <Link className="project-card project-large reveal" href="/work/medtrack">
          <div className="project-visual medtrack">
            <span className="visual-tag">Healthcare / product</span>
            <div className="phone-mock">
              <div className="phone-top" />
              <strong>
                Good morning,<br />Alex
              </strong>
              <div className="metric-row">
                <i />
                <i />
                <i />
              </div>
              <div className="chart" />
            </div>
            <div className="floating-note">
              +12.4% <small>health score</small>
            </div>
          </div>
          <div className="project-info">
            <span>01 / MedTrack</span>
            <h3>Healthcare with clarity.</h3>
            <p>
              A patient-first healthcare application designed to manage diagnostic medical reports,
              extract key test parameters using OCR, and visually map health history metrics over
              time.
            </p>
            <span className="arrow">↗</span>
          </div>
        </Link>

        <Link className="project-card reveal" href="/work/neobank">
          <div className="project-visual neobank">
            <span className="visual-tag">UI / UX concept</span>
            <div className="bank-card">
              <span>atelier</span>
              <b>€ 12,480.00</b>
              <small>•••• 2084</small>
            </div>
            <div className="coin">✦</div>
          </div>
          <div className="project-info">
            <span>02 / Neo-banking</span>
            <h3>
              A calmer way<br />to manage money.
            </h3>
            <span className="arrow">↗</span>
          </div>
        </Link>

        <Link className="project-card reveal" href="/work/bloodconnect">
          <div className="project-visual blood">
            <span className="visual-tag">Full-stack / web</span>
            <div className="blood-mark">✚</div>
            <div className="blood-copy">
              Every<br />drop<br />counts.
            </div>
          </div>
          <div className="project-info">
            <span>03 / BloodConnect</span>
            <h3>
              Technology<br />with a pulse.
            </h3>
            <span className="arrow">↗</span>
          </div>
        </Link>
      </div>
    </section>
  );
}

