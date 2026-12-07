import SkillsShowcase from '@/components/animations/SkillsShowcase';
import { verifiedSkillGroups } from '@/lib/portfolioData';

export default function SkillsSection() {
  const categoryCount = String(verifiedSkillGroups.length).padStart(2, '0');

  return (
    <section id="skills" className="dreamy-skills section-pad" data-gsap-section>
      <div className="container">
        <div className="dreamy-section-head dreamy-section-head--split" data-gsap-stagger>
          <div>
            <div className="section-label">
              <span>05</span>
              <span className="label-line" />
              <span>Tools &amp; stack</span>
            </div>
            <h2 className="dreamy-display">
              The right tools for the <em>right feeling.</em>
            </h2>
          </div>
          <p className="dreamy-section-note">VERIFIED TECH STACK / {categoryCount} CATEGORIES</p>
        </div>

        <div data-gsap-stagger>
          <SkillsShowcase />
        </div>
      </div>
    </section>
  );
}
