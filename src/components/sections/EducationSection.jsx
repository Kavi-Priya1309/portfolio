import EducationCards from '@/components/ui/EducationCards';

export default function EducationSection() {
  return (
    <section id="education" className="dreamy-education section-pad" data-gsap-section>
      <div className="container">
        <div className="dreamy-section-head dreamy-section-head--split" data-gsap-stagger>
          <div>
            <div className="section-label">
              <span>03</span>
              <span className="label-line" />
              <span>Academic journey</span>
            </div>
            <h2 className="dreamy-display">
              Knowledge built on <em>solid foundations.</em>
            </h2>
          </div>
          <p className="dreamy-section-note">ACADEMIC CREDENTIALS / 2021 — 2026</p>
        </div>

        <EducationCards stagger />
      </div>
    </section>
  );
}
