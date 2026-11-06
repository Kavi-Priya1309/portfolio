export default function EducationSection() {
  return (
    <section id="education" className="education-section section-pad">
      <div className="section-label">
        <span>02</span>
        <span className="label-line" />
        <span>Academic journey</span>
      </div>
      <div className="education-heading">
        <h2 className="display reveal">
          Knowledge built on<br />
          <em>solid foundations.</em>
        </h2>
        <span className="education-note" />
      </div>
      <div className="education-grid">
        <article className="education-card reveal">
          <div className="education-card__badge">Completed · Post Graduation</div>
          <h3>Master of Computer Applications</h3>
          <p className="education-card__institution">Puducherry Technological University (PTU)</p>
          <div className="education-card__score">
            <span>STATUS</span> <b>Degree Completed</b>
          </div>
          <p className="education-card__desc">
            Specialized in advanced web engineering, cloud-native backend systems,
            distributed database architecture, and AI-assisted workflows.
          </p>
        </article>
        <article className="education-card reveal">
          <div className="education-card__badge">2021 — 2024 · Under Graduation</div>
          <h3>Bachelor of Computer Applications</h3>
          <p className="education-card__institution">Indira Gandhi College of Arts and Science</p>
          <div className="education-card__score">
            <span>CGPA</span> <b>7.2</b> / 10
          </div>
          <p className="education-card__desc">
            Core computer science fundamentals, data structures, algorithms, relational
            database modeling, and software engineering methodologies.
          </p>
        </article>
      </div>
    </section>
  );
}

