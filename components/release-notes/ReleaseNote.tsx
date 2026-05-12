import { ReleaseNote } from '@/lib/types';
import RichText from '@/components/shared/RichText';

export default function ReleaseNoteComp({ note }: { note: ReleaseNote }) {
  const fields = note.releaseNoteFields;

  return (
    <article className="release-note container py-12 max-w-4xl">
      <h1 className="text-3xl font-bold mb-8">{note.title}</h1>
      
      {fields.whatsNewVisible && fields.whatsNew && (
        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-4">What&apos;s New</h2>
          <RichText html={fields.whatsNew} />
        </section>
      )}

      {fields.enhancementVisible && fields.enhancement && (
        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-4">Enhancements</h2>
          <RichText html={fields.enhancement} />
        </section>
      )}

      {fields.bugFixesVisible && fields.bugFixes && (
        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-4">Bug Fixes</h2>
          <RichText html={fields.bugFixes} />
        </section>
      )}

      {fields.userNoteImportantVisible && fields.userNotesImportant && (
        <section className="mb-10 bg-yellow-50 p-6 rounded border border-yellow-200">
          <h2 className="text-2xl font-bold mb-4 text-yellow-800">Important Notes</h2>
          <RichText html={fields.userNotesImportant} />
        </section>
      )}

      {fields.nextUpComingVisible && fields.nextUpComing && (
        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-4">Coming Soon</h2>
          <RichText html={fields.nextUpComing} />
        </section>
      )}
    </article>
  );
}
