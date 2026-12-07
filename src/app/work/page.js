import WorkGallery from '@/components/sections/WorkGallery';

export const metadata = {
  title: 'Selected Work — Kavi Priya Mohan',
  description:
    'Selected software engineering projects and UI/UX case studies by Kavi Priya Mohan, including MedTrack, DocMentor, BloodConnect, EduConnect, Neo-Banking, and E-Commerce.',
  alternates: {
    canonical: '/work',
  },
  openGraph: {
    title: 'Selected Work — Kavi Priya Mohan',
    description:
      'Featured projects in full-stack web engineering, AI document retrieval, and UI/UX systems design.',
    url: '/work',
  },
};

export default function WorkPage() {
  return (
    <main id="top" tabIndex={-1} className="dreamy-subpage section-pad">
      <div className="container">
        <div className="dreamy-subpage__header">
          <div>
            <div className="section-label">
              <span>03</span>
              <span className="label-line" />
              <span>Selected work · Academic &amp; independent projects</span>
            </div>
            <h1 className="dreamy-subpage__title">
              Projects with <em>purpose.</em>
            </h1>
            <p className="dreamy-subpage__lede">
              Six verified full-stack applications, AI semantic search pipelines, and UI/UX case
              studies crafted with clarity and care.
            </p>
          </div>
          <p className="dreamy-section-note">06 VERIFIED CASE STUDIES</p>
        </div>

        <WorkGallery />
      </div>
    </main>
  );
}
