import HeroSection from '@/components/sections/HeroSection';
import AboutSection from '@/components/sections/AboutSection';
import ExperienceSection from '@/components/sections/ExperienceSection';
import EducationSection from '@/components/sections/EducationSection';
import WorkSection from '@/components/sections/WorkSection';
import SkillsSection from '@/components/sections/SkillsSection';
import ContactSection from '@/components/sections/ContactSection';
import HomeMotion from '@/components/animations/HomeMotion';

export default function HomePage() {
  return (
    <main id="top" tabIndex={-1} className="dreamy-home">
      <HomeMotion />
      <HeroSection />
      <AboutSection />
      <ExperienceSection />
      <EducationSection />
      <WorkSection />
      <SkillsSection />
      <ContactSection />
    </main>
  );
}
