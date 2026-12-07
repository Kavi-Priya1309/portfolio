import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, ArrowUpRight, Code2 } from 'lucide-react';
import ProjectVisual from '@/components/ui/ProjectVisual';
import CrystalGlassButton from '@/components/ui/CrystalGlassButton';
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

  const currentIdx = projectsList.findIndex((p) => p.slug === project.slug);
  const prevProject =
    projectsList[(currentIdx - 1 + projectsList.length) % projectsList.length];
  const nextProject = projectsList[(currentIdx + 1) % projectsList.length];

  return (
    <main id="top" tabIndex={-1} className="dreamy-subpage section-pad">
      <div className="container">
        <Link href="/work" className="dreamy-breadcrumb">
          <ArrowLeft size={14} aria-hidden="true" />
          <span>Back to selected work</span>
        </Link>

        <header className="dreamy-case__hero">
          <div className="section-label">
            <span>{project.number}</span>
            <span className="label-line" />
            <span>{project.category}</span>
          </div>

          <h1 className="dreamy-subpage__title">{project.title}</h1>
          <p className="dreamy-case__subtitle">{project.headline}</p>
          <p className="dreamy-subpage__lede">{project.desc}</p>
        </header>

        <div className="dreamy-case__meta-grid">
          <div className="dreamy-case__meta-card">
            <small>Role</small>
            <strong>{project.role}</strong>
          </div>
          <div className="dreamy-case__meta-card">
            <small>Domain</small>
            <strong>{project.domain}</strong>
          </div>
          <div className="dreamy-case__meta-card">
            <small>Scope</small>
            <strong>{project.timeline}</strong>
          </div>
          <div className="dreamy-case__meta-card">
            <small>Code Repository</small>
            <strong>
              <a href={project.github} target="_blank" rel="noopener noreferrer">
                <span>GitHub Profile</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </strong>
          </div>
        </div>

        <ProjectVisual
          coverImage={project.coverImage}
          coverAlt={project.coverAlt}
          title={project.title}
          visualClass={project.visualClass}
          tagLabel={project.type}
          className="dreamy-case__stage"
          sizes="(max-width: 768px) 100vw, 1140px"
          priority
          expandable
        />

        <div className="dreamy-case__body-grid">
          <article className="dreamy-case__arch-card">
            <h2>
              Technical highlights &amp; <em>architecture.</em>
            </h2>
            <p>{project.arch}</p>

            {project.slug === 'medtrack' && (
              <p className="dreamy-case__note">
                <strong>Project vs. Internship Scope:</strong> This case study presents the mobile
                product stack (Flutter, Node.js, Express.js, PostgreSQL, Prisma, OCR). Full-stack
                web internship work (React.js, Node.js, Express.js, PostgreSQL) is detailed
                separately under Experience &amp; Resume.
              </p>
            )}

            {project.slug === 'bloodconnect' && (
              <p className="dreamy-case__note">
                <strong>Stack &amp; Link Note:</strong> Technology stack aligns provisionally with
                the project resume record (Next.js, React.js, Node.js, MongoDB, Mongoose, JWT).
                Repository link currently points to Kavi&apos;s verified GitHub profile.
              </p>
            )}
          </article>

          <aside className="dreamy-case__stack-card">
            <h2>
              <Code2 size={18} style={{ verticalAlign: 'text-bottom', marginRight: '8px' }} aria-hidden="true" />
              Technologies &amp; <em>tools.</em>
            </h2>
            <div className="dreamy-pill-wrap">
              {project.tags.map((tag) => (
                <span key={tag} className="dreamy-tech-chip">
                  {tag}
                </span>
              ))}
            </div>

            <div className="dreamy-case__stack-cta">
              <CrystalGlassButton href="/contact">
                <span className="crystal-text">Discuss This Project</span>
                <ArrowUpRight size={15} className="crystal-arrow" aria-hidden="true" />
              </CrystalGlassButton>
            </div>
          </aside>
        </div>

        <nav className="dreamy-case__pager" aria-label="Project navigation">
          <Link href={`/work/${prevProject.slug}`} className="dreamy-case__pager-card">
            <small>
              <ArrowLeft size={13} aria-hidden="true" />
              <span>Previous · {prevProject.number}</span>
            </small>
            <strong>{prevProject.title}</strong>
          </Link>

          <Link
            href={`/work/${nextProject.slug}`}
            className="dreamy-case__pager-card dreamy-case__pager-card--next"
          >
            <small>
              <span>Next · {nextProject.number}</span>
              <ArrowRight size={13} aria-hidden="true" />
            </small>
            <strong>{nextProject.title}</strong>
          </Link>
        </nav>
      </div>
    </main>
  );
}
