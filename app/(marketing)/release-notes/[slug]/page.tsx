import { getReleaseNotes } from '@/lib/wp-graphql';
import ReleaseNoteComp from '@/components/release-notes/ReleaseNote';
// Note: adding a quick query fix for getReleaseNoteBySlug in real code, here just filtering
export async function generateStaticParams() {
  const notes = await getReleaseNotes();
  return notes.map(n => ({ slug: n.slug }));
}
export default async function Page({ params }: { params: { slug: string } }) {
  const notes = await getReleaseNotes();
  const note = notes.find(n => n.slug === params.slug);
  if (!note) return <div>Not found</div>;
  return <ReleaseNoteComp note={note} />;
}
