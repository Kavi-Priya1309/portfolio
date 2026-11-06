'use client';

export default function ResumePage() {
  const handlePrint = () => {
    if (typeof window !== 'undefined') {
      window.print();
    }
  };

  return (
    <>
      <style jsx global>{`
        @media print {
          .site-header,
          .dark-rays,
          .page-wash,
          .theme-toggle,
          .menu-toggle,
          .resume-contact a,
          .site-footer,
          .resume-cta-wrap {
            display: none !important;
          }
          body {
            background: #fff !important;
            color: #000 !important;
          }
          .resume-page {
            padding-top: 20px !important;
          }
          .resume-entry {
            border: 1px solid #ddd !important;
            box-shadow: none !important;
          }
        }
      `}</style>

      <main className="section-pad resume-page" style={{ paddingTop: '160px', minHeight: '90vh' }}>
        <div className="section-label">
          <span>Resume</span>
          <span className="label-line" />
          <span>Kavi Priya Mohan</span>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            flexWrap: 'wrap',
            gap: '20px',
            margin: '45px 0 25px',
          }}
        >
          <h1 className="display reveal" style={{ margin: 0 }}>
            Full stack developer<br />
            <em>with a designer’s eye.</em>
          </h1>

          <div className="resume-cta-wrap reveal">
            <a
              href="/assets/docs/Kavi_Priya_Mohan_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="button-crystal-glass"
              id="resumeDownloadBtn"
              role="button"
              aria-label="Open Kavi Priya Mohan Resume PDF in new tab"
            >
              <span className="crystal-sheen" aria-hidden="true" />
              <span className="crystal-glint crystal-glint--tl" aria-hidden="true">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0L14.2 9.8L24 12L14.2 14.2L12 24L9.8 14.2L0 12L9.8 9.8Z" />
                </svg>
              </span>
              <span className="crystal-glint crystal-glint--br" aria-hidden="true">
                <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0L14.2 9.8L24 12L14.2 14.2L12 24L9.8 14.2L0 12L9.8 9.8Z" />
                </svg>
              </span>
              <span className="crystal-text">View My Career Snapshot</span>
              <span className="crystal-arrow" aria-hidden="true">
                ↗
              </span>
            </a>

            <button
              type="button"
              className="resume-print-link"
              onClick={handlePrint}
              title="Print HTML web version"
              aria-label="Open print dialog for web resume"
            />
          </div>
        </div>

        <p className="resume-summary reveal">
          MCA graduate with practical experience in full-stack web development and UI/UX design through
          industry internships and academic projects. Skilled in React.js, JavaScript, HTML5, CSS3,
          Node.js, databases, REST APIs, authentication, Figma and Python-based AI applications.
        </p>

        <div className="resume-grid">
          <section className="reveal">
            <h2 className="resume-heading">Internship</h2>
            <div className="resume-entry">
              <span className="card-kicker">Full Stack Developer Intern</span>
              <h3>MedTrack Healthcare Application</h3>
              <p>
                Developed responsive interfaces, integrated REST APIs, supported authentication and
                database operations, and contributed to OCR-based medical report workflows, testing
                and debugging.
              </p>
            </div>

            <div className="resume-entry">
              <span className="card-kicker">UI/UX Design Intern</span>
              <h3>Zaalima Development</h3>
              <p>
                Worked on user interface design, interactive prototypes, user-centered layouts and
                visual consistency for digital product experiences using Figma and modern design
                principles.
              </p>
            </div>
          </section>

          <section className="reveal">
            <h2 className="resume-heading">Education</h2>
            <div className="resume-entry">
              <span className="card-kicker">Completed · Post Graduation</span>
              <h3>Master of Computer Applications</h3>
              <p>
                <strong>Puducherry Technological University</strong>
                <br />
                Specialized in advanced web engineering, cloud-native backend systems, and database
                architecture.
              </p>
            </div>

            <div className="resume-entry">
              <span className="card-kicker">2021–2024 · CGPA 7.2</span>
              <h3>Bachelor of Computer Applications</h3>
              <p>
                <strong>Indira Gandhi College of Arts and Science</strong>
                <br />
                Core computer science fundamentals, data structures, algorithms, and application
                programming.
              </p>
            </div>
          </section>
        </div>

        <section className="resume-skills reveal">
          <h2 className="resume-heading" style={{ border: 'none', marginBottom: '14px', padding: 0 }}>
            Technical toolkit
          </h2>
          <p>
            <strong>Frontend:</strong> React.js · Next.js · HTML5 · CSS3 · JavaScript (ES6+) · Tailwind CSS
            <br />
            <strong>Backend:</strong> Node.js · Express.js · NestJS · FastAPI · REST APIs · Authentication (JWT)
            <br />
            <strong>Databases:</strong> MongoDB · PostgreSQL · MySQL · Mongoose · Prisma ORM
            <br />
            <strong>Programming:</strong> Python · Java · C · C++ · PHP
            <br />
            <strong>AI &amp; Search:</strong> RAG · FAISS Vector Retrieval · LLM Integration
            <br />
            <strong>Design &amp; DevOps:</strong> Figma · FigJam · Git · GitHub · Docker · Postman · VS Code
          </p>
        </section>

        <div className="resume-contact reveal">
          <a
            href="https://github.com/Kavi-Priya1309"
            target="_blank"
            rel="noopener noreferrer"
            className="button-crystal-glass button-crystal-glass--contact"
            role="button"
            aria-label="Visit Kavi Priya Mohan GitHub Profile (opens in new tab)"
          >
            <span className="crystal-sheen" aria-hidden="true" />
            <span className="crystal-glint crystal-glint--tl" aria-hidden="true">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0L14.2 9.8L24 12L14.2 14.2L12 24L9.8 14.2L0 12L9.8 9.8Z" />
              </svg>
            </span>
            <span className="crystal-glint crystal-glint--br" aria-hidden="true">
              <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0L14.2 9.8L24 12L14.2 14.2L12 24L9.8 14.2L0 12L9.8 9.8Z" />
              </svg>
            </span>
            <svg
              className="crystal-icon"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
            </svg>
            <span className="crystal-text">GitHub Profile</span>
            <span className="crystal-arrow" aria-hidden="true">
              ↗
            </span>
          </a>

          <a
            href="https://www.linkedin.com/in/kavi-priya-mohan-258953281/"
            target="_blank"
            rel="noopener noreferrer"
            className="button-crystal-glass button-crystal-glass--contact button-crystal-glass--linkedin"
            role="button"
            aria-label="Visit Kavi Priya Mohan LinkedIn Profile (opens in new tab)"
          >
            <span className="crystal-sheen" aria-hidden="true" />
            <span className="crystal-glint crystal-glint--tl" aria-hidden="true">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0L14.2 9.8L24 12L14.2 14.2L12 24L9.8 14.2L0 12L9.8 9.8Z" />
              </svg>
            </span>
            <span className="crystal-glint crystal-glint--br" aria-hidden="true">
              <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0L14.2 9.8L24 12L14.2 14.2L12 24L9.8 14.2L0 12L9.8 9.8Z" />
              </svg>
            </span>
            <svg
              className="crystal-icon"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
            </svg>
            <span className="crystal-text">LinkedIn Profile</span>
            <span className="crystal-arrow" aria-hidden="true">
              ↗
            </span>
          </a>
        </div>
      </main>
    </>
  );
}

