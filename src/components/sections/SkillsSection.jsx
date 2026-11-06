import SkillsRing from '@/components/animations/SkillsRing';

export default function SkillsSection() {
  return (
    <section id="skills" className="skills-section section-pad">
      <div className="section-label">
        <span>04</span>
        <span className="label-line" />
        <span>Tools I love</span>
      </div>
      <div className="skills-heading">
        <h2 className="display reveal">
          The right tools<br />
          for the <em>right feeling.</em>
        </h2>
        <span className="skills-note">MY TECH STACK / 06 CATEGORIES</span>
      </div>
      <SkillsRing />
    </section>
  );
}

