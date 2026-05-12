import { getReleaseNotes } from '@/lib/wp-graphql';
import Link from 'next/link';

export const metadata = { title: 'Release Notes - Radius OIS' };

export default async function Page() {
  const notes = await getReleaseNotes();
  return (
    <div className="container py-12">
      <h1 className="text-4xl font-bold mb-8">Release Notes</h1>
      <div className="space-y-4">
        {notes.map(n => (
          <Link key={n.id} href={`/release-notes/${n.slug}`} className="block border p-4 hover:bg-gray-50">
            <h3 className="font-bold">{n.title}</h3>
          </Link>
        ))}
      </div>
    </div>
  );
}
