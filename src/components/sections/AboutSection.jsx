import Link from 'next/link';
import { ArrowUpRight, Layers, Cpu, Palette, Sparkles } from 'lucide-react';

export default function AboutSection() {
  return (
    <section id="about" className="dreamy-about section-pad" data-gsap-section>
      <div className="container">
        <div className="dreamy-section-head dreamy-section-head--split" data-gsap-stagger>
          <div className="section-label">
            <span>01</span>
            <span className="label-line" />
            <span>A little about me</span>
          </div>
          <p className="dreamy-section-note">DESIGNING EXPERIENCE / ENGINEERING SYSTEMS</p>
        </div>

        <div className="dreamy-about__editorial">
          <div className="dreamy-about__lead-col">
            <h2 className="dreamy-display" data-gsap-stagger>
              Good work lives at the <em>intersection</em> of feeling and function.
            </h2>

            <blockquote className="dreamy-about__quote" data-gsap-stagger>
              <span className="dreamy-about__quote-mark" aria-hidden="true">
                <Sparkles size={13} />
                <span>Studio Perspective</span>
              </span>
              <p>
                Curious by nature, <em>careful by craft</em> — balancing visual calm with clean,
                dependable software engineering.
              </p>
            </blockquote>

            <div className="dreamy-about__cta-row" data-gsap-stagger>
              <Link className="dreamy-text-cta" href="/about">
                <span>Read my full story</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="dreamy-about__story-col">
            <div className="dreamy-about__prose" data-gsap-stagger>
              <p>
                I&apos;m <strong>Kavi Priya Mohan</strong>, an MCA graduate with practical
                experience in full-stack web development and UI/UX design through industry
                internship work and academic software systems.
              </p>
              <p>
                I work across React.js, Next.js, Node.js, relational and NoSQL databases, REST
                APIs, authentication, and Figma—paired with a growing focus on RAG and semantic
                search workflows.
              </p>
            </div>

            <div className="dreamy-about__pillars" data-gsap-stagger>
              <div className="dreamy-pillar">
                <span className="dreamy-pillar__icon" aria-hidden="true">
                  <Palette size={17} />
                </span>
                <div>
                  <strong>UI/UX Craft</strong>
                  <span>Figma prototypes, component systems &amp; dual-theme polish</span>
                </div>
              </div>
              <div className="dreamy-pillar">
                <span className="dreamy-pillar__icon" aria-hidden="true">
                  <Layers size={17} />
                </span>
                <div>
                  <strong>Full-Stack Systems</strong>
                  <span>React, Next.js, Node.js, NestJS, PostgreSQL &amp; MongoDB</span>
                </div>
              </div>
              <div className="dreamy-pillar">
                <span className="dreamy-pillar__icon" aria-hidden="true">
                  <Cpu size={17} />
                </span>
                <div>
                  <strong>AI &amp; Search</strong>
                  <span>Python, FastAPI, FAISS vector retrieval &amp; RAG pipelines</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
