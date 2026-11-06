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
    <main className="about-main section-pad">
      <div className="section-label">
        <span>01</span>
        <span className="label-line" />
        <span>About Kavi Priya Mohan</span>
      </div>

      <div className="about-editorial">
        <div className="about-copy">
          <h1 className="display reveal">
            Curious by nature,<br />
            <em>careful by craft.</em>
          </h1>
          <div className="about-summary">
            <p className="about-lede reveal">
              I’m Kavi Priya Mohan, an MCA graduate, <strong>Full Stack Developer</strong> and{' '}
              <strong>UI/UX Designer</strong> passionate about turning ideas into{' '}
              <em>meaningful digital experiences.</em>
            </p>
            <p className="reveal">
              I enjoy combining creative design with technical problem-solving to build responsive
              websites, intuitive interfaces and practical applications. My interests span frontend
              development, backend engineering, database management and user-centered design.
            </p>
            <p className="reveal">
              Through projects like MedTrack, DocMentor and Neo-Banking, I’ve explored different
              areas of software development, from building functional applications to designing
              engaging user experiences.
            </p>
            <p className="reveal">
              I’m always curious to learn new technologies, experiment with ideas and improve the way
              people interact with digital products.
            </p>
          </div>
          <p className="about-tagline reveal">
            Designing thoughtful experiences.<br />
            <em>Building meaningful things with code.</em>
          </p>
        </div>

        <div
          className="about-visual reveal"
          role="img"
          aria-label="Creative developer interface with digital design tools"
        >
          <span className="about-orbit about-orbit-one" />
          <span className="about-orbit about-orbit-two" />
          <div className="about-figure">
            <div className="about-figure__tablet">
              <b>&lt;/&gt;</b>
              <i />
              <i />
            </div>
          </div>
          <span className="about-chip about-chip-one">UI / UX</span>
          <span className="about-chip about-chip-two">01 — create</span>
        </div>
      </div>
    </main>
  );
}

