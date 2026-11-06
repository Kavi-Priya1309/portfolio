'use client';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <p>
        © <span data-year>{currentYear}</span> Kavi Priya Mohan · Midnight Atelier. Full Stack Developer &amp; UI/UX Designer.
      </p>
    </footer>
  );
}

