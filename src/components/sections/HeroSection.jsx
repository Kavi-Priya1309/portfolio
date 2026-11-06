import Link from 'next/link';
import RoleRotator from '@/components/animations/RoleRotator';
import HeroCharacter from '@/components/animations/HeroCharacter';

export default function HeroSection() {
  return (
    <section className="hero section-pad">
      <div className="hero-copy reveal">
        <p
          className="eyebrow"
          aria-label="I'm a Full Stack Developer, Frontend Developer, Backend Developer, UI/UX Designer, Web Developer, and Application Developer"
        >
          <span className="status-dot" aria-hidden="true" />
          <span className="eyebrow__prefix">I’M A</span>
          <RoleRotator />
        </p>

        <h1>
          Building digital<br />
          <em>experiences</em> with<br />
          creativity &amp; code.
        </h1>

        <p className="hero-intro">
          I’m Kavi Priya Mohan, an MCA graduate and full stack developer creating responsive, useful
          digital products.
        </p>

        <div className="hero-actions">
          <Link className="button button-dark" href="#work">
            Explore my work <span>↗</span>
          </Link>
          <Link className="text-link" href="#contact">
            Start a conversation <span>↗</span>
          </Link>
        </div>
      </div>

      <HeroCharacter />
    </section>
  );
}

