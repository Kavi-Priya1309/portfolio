import Link from 'next/link';
import { notFound } from 'next/navigation';
import { projectsDatabase, projectsList } from '@/lib/projectsData';

export function generateStaticParams() {
  return projectsList.map((project) => ({
    slug: project.slug,
  }));
}

export function generateMetadata({ params }) {
  const project = projectsDatabase[params.slug];
  if (!project) {
    return {
      title: 'Project Not Found — Kavi Priya Mohan',
      robots: { index: false, follow: false },
    };
  }
  return {
    title: `${project.title} — Kavi Priya Mohan`,
    description: project.desc,
    alternates: {
      canonical: `/work/${project.slug}`,
    },
    openGraph: {
      title: `${project.title} — Case Study`,
      description: project.desc,
      url: `/work/${project.slug}`,
      type: 'article',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${project.title} — Case Study`,
      description: project.desc,
    },
  };
}

export default function ProjectCaseStudyPage({ params }) {
  const project = projectsDatabase[params.slug];
  if (!project) notFound();

  const renderVisual = () => {
    switch (project.visualType) {
      case 'phone':
        return (
          <>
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
          </>
        );
      case 'docs':
        return (
          <div className="document-stack" aria-hidden="true">
            <span>Q</span>
            <span>≡</span>
            <span>⌕</span>
          </div>
        );
      case 'blood':
        return (
          <>
            <div className="blood-mark">✚</div>
            <div className="blood-copy">
              Every<br />drop<br />counts.
            </div>
          </>
        );
      case 'card':
        return (
          <>
            <div className="bank-card">
              <span>atelier</span>
              <b>€ 12,480.00</b>
              <small>•••• 2084</small>
            </div>
            <div className="coin">✦</div>
          </>
        );
      case 'edu':
        return (
          <div
            className="bank-card"
            style={{ background: 'linear-gradient(135deg,#364853,#6b8ea4)' }}
          >
            <span>educonnect</span>
            <b>Learn together</b>
            <small>Academic Hub</small>
          </div>
        );
      case 'bag':
        return (
          <div className="shopping-bag" aria-hidden="true">
            ♡
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <main className="project-detail-main section-pad" style={{ paddingTop: '150px' }}>
      <Link href="/work" className="text-link reveal" style={{ display: 'inline-block', marginBottom: '24px' }}>
        ← Back to selected work
      </Link>

      <div className="section-label reveal">
        <span>{project.number}</span>
        <span className="label-line" />
        <span>{project.category}</span>
      </div>

      <h1 className="display reveal" style={{ margin: '20px 0', fontSize: 'clamp(2.4rem, 5vw, 4.5rem)' }}>
        {project.title}
      </h1>

      <p className="hero-intro reveal" style={{ maxWidth: '780px', fontSize: '1.25rem', margin: '0 0 40px' }}>
        {project.desc}
      </p>

      <div className="case-meta-grid reveal">
        <div className="case-meta-item">
          <small>Role</small>
          <strong>{project.role}</strong>
        </div>
        <div className="case-meta-item">
          <small>Domain</small>
          <strong>{project.domain}</strong>
        </div>
        <div className="case-meta-item">
          <small>Timeline</small>
          <strong>{project.timeline}</strong>
        </div>
        <div className="case-meta-item">
          <small>Code Repository</small>
          <strong>
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="text-link"
            >
              GitHub Profile ↗
            </a>
          </strong>
        </div>
      </div>

      <div
        className={`project-visual reveal ${project.visualClass}`}
        style={{ marginTop: '40px', height: '380px', maxWidth: '900px' }}
      >
        <span className="visual-tag">Product preview</span>
        {renderVisual()}
      </div>

      <div className="case-details-section reveal">
        <h2 className="display" style={{ fontSize: 'clamp(1.8rem,3.5vw,3rem)' }}>
          Technical highlights &amp; <em>architecture.</em>
        </h2>
        <p>{project.arch}</p>

        <div className="tech-stack-wrap">
          <span className="eyebrow" style={{ color: '#a46bb8' }}>
            Technologies &amp; Tools Used
          </span>
          <div className="tech-pill-group">
            {project.tags.map((tag) => (
              <span key={tag} className="tech-pill">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="case-nav">
        <Link href="/work" className="button button-dark">
          ← Back to selected work
        </Link>
        <Link href="/contact" className="text-link">
          Discuss this project <span>↗</span>
        </Link>
      </div>
    </main>
  );
}

