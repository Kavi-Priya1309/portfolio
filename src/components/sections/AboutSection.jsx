import Link from 'next/link';

export default function AboutSection() {
  return (
    <section id="about" className="intro-section section-pad">
      <div className="section-label">
        <span>01</span>
        <span className="label-line" />
        <span>A little about me</span>
      </div>
      <div className="intro-grid">
        <h2 className="display reveal">
          Good work lives<br />
          at the <em>intersection</em><br />
          of feeling and function.
        </h2>
        <div className="intro-copy reveal">
          <p>
            I’m an MCA graduate with practical experience in full-stack web development and UI/UX design through
            industry internships and academic capstones.
          </p>
          <p>
            I work with React.js, JavaScript, Node.js, databases, REST APIs, authentication and Figma, with a growing
            passion for RAG and semantic search systems.
          </p>
          <Link className="text-link" href="/about">
            More about my journey <span>↗</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

