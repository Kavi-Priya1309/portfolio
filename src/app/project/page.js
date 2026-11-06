import { redirect } from 'next/navigation';

export default function LegacyProjectPage({ searchParams }) {
  const slug = searchParams?.project || 'medtrack';
  redirect(`/work/${slug}`);
}

