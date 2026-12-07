import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import ProjectVisual from '@/components/ui/ProjectVisual';
import { projectsDatabase, projectsList } from '@/lib/projectsData';

export default function WorkSection() {
  const medtrack = projectsDatabase.medtrack;
  const neobank = projectsDatabase.neobank;
  const bloodconnect = projectsDatabase.bloodconnect;
  const secondaryCatalog = projectsList.slice(3);

  return (
    <section id="work" className="dreamy-work section-pad" data-gsap-section>
      <div className="container">
        <div className="dreamy-section-head dreamy-section-head--split" data-gsap-stagger>
          <div>
            <div className="section-label">
              <span>04</span>
              <span className="label-line" />
              <span>Selected work</span>
            </div>
            <h2 className="dreamy-display">
              A few things I&apos;ve <em>made with care.</em>
            </h2>
          </div>

          <Link className="dreamy-text-cta" href="/work">
            <span>Explore all {projectsList.length} projects</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>

        <div className="dreamy-work__bento">
          {/* Flagship Featured Card: 01 MedTrack (Mobile Project Stack) */}
          <Link
            className="dreamy-work__hero-card"
            href={`/work/${medtrack.slug}`}
            data-gsap-stagger
          >
            <div className="dreamy-work__hero-body">
              <div className="dreamy-work__meta-row">
                <span className="dreamy-work__num">{medtrack.number} / {medtrack.shortName}</span>
                <span className="dreamy-work__cat">{medtrack.type}</span>
              </div>

              <h3 className="dreamy-work__hero-title">{medtrack.headline}</h3>
              <p className="dreamy-work__hero-desc">{medtrack.desc}</p>

              <div className="dreamy-pill-wrap">
                {medtrack.tags.map((tag) => (
                  <span key={tag} className="dreamy-tech-chip">
                    {tag}
                  </span>
                ))}
              </div>

              <span className="dreamy-work__card-link">
                <span>View case study</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </span>
            </div>

            <ProjectVisual
              coverImage={medtrack.coverImage}
              coverAlt={medtrack.coverAlt}
              title={medtrack.title}
              visualClass={medtrack.visualClass}
              tagLabel="Mobile Product"
              className="dreamy-work__hero-visual"
              sizes="(max-width: 1024px) 100vw, 560px"
              priority
            />
          </Link>

          {/* Paired Secondary Bento Cards */}
          <div className="dreamy-work__pair">
            <Link
              className="dreamy-work__card"
              href={`/work/${neobank.slug}`}
              data-gsap-stagger
            >
              <ProjectVisual
                coverImage={neobank.coverImage}
                coverAlt={neobank.coverAlt}
                title={neobank.title}
                visualClass={neobank.visualClass}
                tagLabel={neobank.category}
                className="dreamy-work__visual"
                sizes="(max-width: 768px) 100vw, 560px"
              />

              <div className="dreamy-work__card-body">
                <div className="dreamy-work__meta-row">
                  <span className="dreamy-work__num">
                    {neobank.number} / {neobank.shortName}
                  </span>
                  <ArrowUpRight size={17} className="dreamy-work__arrow" aria-hidden="true" />
                </div>
                <h3>{neobank.headline}</h3>
                <p>{neobank.desc}</p>
                <div className="dreamy-pill-wrap">
                  {neobank.tags.slice(0, 4).map((tag) => (
                    <span key={tag} className="dreamy-tech-chip">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </Link>

            <Link
              className="dreamy-work__card"
              href={`/work/${bloodconnect.slug}`}
              data-gsap-stagger
            >
              <ProjectVisual
                coverImage={bloodconnect.coverImage}
                coverAlt={bloodconnect.coverAlt}
                title={bloodconnect.title}
                visualClass={bloodconnect.visualClass}
                tagLabel={bloodconnect.category}
                className="dreamy-work__visual"
                sizes="(max-width: 768px) 100vw, 560px"
              />

              <div className="dreamy-work__card-body">
                <div className="dreamy-work__meta-row">
                  <span className="dreamy-work__num">
                    {bloodconnect.number} / {bloodconnect.shortName}
                  </span>
                  <ArrowUpRight size={17} className="dreamy-work__arrow" aria-hidden="true" />
                </div>
                <h3>{bloodconnect.headline}</h3>
                <p>{bloodconnect.desc}</p>
                <div className="dreamy-pill-wrap">
                  {bloodconnect.tags.map((tag) => (
                    <span key={tag} className="dreamy-tech-chip">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          </div>

          {/* Remaining 3 Verified Projects Strip */}
          <div className="dreamy-work__more-strip" data-gsap-stagger>
            <span className="dreamy-work__more-label">More Case Studies</span>
            <div className="dreamy-work__more-links">
              {secondaryCatalog.map((proj) => (
                <Link
                  key={proj.slug}
                  href={`/work/${proj.slug}`}
                  className="dreamy-work__mini-pill"
                >
                  <div className="dreamy-work__mini-thumb">
                    <Image
                      src={proj.coverImage}
                      alt={proj.coverAlt}
                      width={128}
                      height={72}
                      className="dreamy-work__mini-img"
                    />
                  </div>
                  <small>{proj.number}</small>
                  <strong>{proj.shortName}</strong>
                  <span>{proj.category}</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
