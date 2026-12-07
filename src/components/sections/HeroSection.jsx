import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import RoleRotator from '@/components/animations/RoleRotator';
import HeroCharacter from '@/components/animations/HeroCharacter';
import CrystalGlassButton from '@/components/ui/CrystalGlassButton';
import { profileIdentity } from '@/lib/portfolioData';

export default function HeroSection() {
  return (
    <section className="dreamy-hero section-pad" aria-label="Introduction">
      <div className="dreamy-hero__container container">
        <div className="dreamy-hero__copy">
          <p className="dreamy-hero__eyebrow" data-hero-enter>
            <span className="sr-only">
              I&apos;m a Full Stack Developer, Frontend Developer, Backend Developer, UI/UX Designer,
              Web Developer, and Application Developer
            </span>
            <span className="eyebrow__prefix" aria-hidden="true">I&apos;M A</span>
            <RoleRotator />
          </p>

          <h1 className="dreamy-hero__title" data-hero-enter>
            Building digital<br />
            <em>experiences</em> with<br />
            creativity &amp; code.
          </h1>

          <p className="dreamy-hero__intro" data-hero-enter>
            I&apos;m <strong>{profileIdentity.name}</strong>, an MCA graduate and full stack
            developer crafting responsive, thoughtful digital products where visual warmth meets
            reliable architecture.
          </p>

          <div className="dreamy-hero__actions" data-hero-enter>
            <CrystalGlassButton href="#work" className="dreamy-hero__primary-btn">
              <span className="crystal-text">View My Work</span>
              <ArrowUpRight size={16} className="crystal-arrow" aria-hidden="true" />
            </CrystalGlassButton>

            <Link href="#contact" className="dreamy-ghost-btn">
              <span>Let&apos;s Connect</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <HeroCharacter />
      </div>
    </section>
  );
}
