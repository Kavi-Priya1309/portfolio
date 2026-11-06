import Link from 'next/link';

export const metadata = {
  title: 'Selected Work — Kavi Priya Mohan',
  description:
    'Selected software engineering projects and UI/UX case studies by Kavi Priya Mohan, including MedTrack, DocMentor, BloodConnect, and Neo-Banking.',
  alternates: {
    canonical: '/work',
  },
  openGraph: {
    title: 'Selected Work — Kavi Priya Mohan',
    description:
      'Featured projects in full-stack web engineering, AI document retrieval, and UI/UX systems design.',
    url: '/work',
  },
};

export default function WorkPage() {
  return (
    <main className="work-section section-pad" style={{ paddingTop: '160px', minHeight: '90vh' }}>
      <div className="section-label">
        <span>03</span>
        <span className="label-line" />
        <span>Selected work · Academic &amp; independent projects</span>
      </div>

      <h1 className="display reveal" style={{ margin: '50px 0 55px' }}>
        Projects with<br />
        <em>purpose.</em>
      </h1>

      <div className="project-grid">
        {/* 01 MedTrack */}
        <Link className="project-card project-large reveal" href="/work/medtrack">
          <div className="project-visual medtrack" style={{ height: '460px' }}>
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
            <h3>Health, made understandable.</h3>
            <span className="arrow">↗</span>
          </div>
        </Link>

        {/* 02 DocMentor */}
        <Link className="project-card reveal" href="/work/docmentor">
          <div className="project-visual docmentor">
            <span className="visual-tag">AI / document retrieval</span>
            <div className="document-stack" aria-hidden="true">
              <span>Q</span>
              <span>≡</span>
              <span>⌕</span>
            </div>
          </div>
          <div className="project-info">
            <span>02 / DocMentor</span>
            <h3>Answers hiding in plain sight.</h3>
            <span className="arrow">↗</span>
          </div>
        </Link>

        {/* 03 EduConnect */}
        <Link className="project-card reveal" href="/work/educonnect">
          <div className="project-visual neobank">
            <span className="visual-tag">Full-stack platform</span>
            <div
              className="bank-card"
              style={{ background: 'linear-gradient(135deg,#364853,#6b8ea4)' }}
            >
              <span>educonnect</span>
              <b>Learn together</b>
              <small>React · NestJS · MongoDB</small>
            </div>
          </div>
          <div className="project-info">
            <span>03 / EduConnect</span>
            <h3>Academic collaboration, connected.</h3>
            <span className="arrow">↗</span>
          </div>
        </Link>

        {/* 04 BloodConnect */}
        <Link className="project-card reveal" href="/work/bloodconnect">
          <div className="project-visual blood">
            <span className="visual-tag">Full-stack / web</span>
            <div className="blood-mark">✚</div>
            <div className="blood-copy">
              Every<br />drop<br />counts.
            </div>
          </div>
          <div className="project-info">
            <span>04 / BloodConnect</span>
            <h3>Technology with a pulse.</h3>
            <span className="arrow">↗</span>
          </div>
        </Link>

        {/* 05 Neo-Banking */}
        <Link className="project-card reveal" href="/work/neobank">
          <div className="project-visual neobank" style={{ height: '330px' }}>
            <span className="visual-tag">UI / UX team project</span>
            <div className="bank-card">
              <span>atelier</span>
              <b>€ 12,480.00</b>
              <small>•••• 2084</small>
            </div>
            <div className="coin">✦</div>
          </div>
          <div className="project-info">
            <span>05 / Neo-Banking</span>
            <h3>A calmer way to manage money.</h3>
            <span className="arrow">↗</span>
          </div>
        </Link>

        {/* 06 E-Commerce */}
        <Link className="project-card reveal" href="/work/ecommerce">
          <div className="project-visual cute-things" style={{ height: '330px' }}>
            <span className="visual-tag">Frontend application</span>
            <div className="shopping-bag" aria-hidden="true">
              ♡
            </div>
          </div>
          <div className="project-info">
            <span>06 / E-Commerce Web App</span>
            <h3>Shopping workflows, made clear.</h3>
            <span className="arrow">↗</span>
          </div>
        </Link>
      </div>
    </main>
  );
}

