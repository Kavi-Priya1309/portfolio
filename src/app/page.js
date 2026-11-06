import HeroSection from '@/components/sections/HeroSection';
import AboutSection from '@/components/sections/AboutSection';
import EducationSection from '@/components/sections/EducationSection';
import WorkSection from '@/components/sections/WorkSection';
import SkillsSection from '@/components/sections/SkillsSection';
import ContactSection from '@/components/sections/ContactSection';

export default function HomePage() {
  return (
    <main id="top">
      <HeroSection />
      <AboutSection />
      <EducationSection />
      <WorkSection />
      <SkillsSection />
      <ContactSection />
    </main>
  );
}

