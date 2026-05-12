const fs = require('fs');
const path = require('path');

// 1. Release Notes Component
const rnPath = path.join(__dirname, 'components/release-notes');
fs.mkdirSync(rnPath, { recursive: true });

const rnCompContent = `import { ReleaseNote } from '@/lib/types';
import RichText from '@/components/shared/RichText';

export default function ReleaseNoteComp({ note }: { note: ReleaseNote }) {
  const fields = note.releaseNoteFields;

  return (
    <article className="release-note container py-12 max-w-4xl">
      <h1 className="text-3xl font-bold mb-8">{note.title}</h1>
      
      {fields.whatsNewVisible && fields.whatsNew && (
        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-4">What's New</h2>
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
`;
fs.writeFileSync(path.join(rnPath, 'ReleaseNote.tsx'), rnCompContent);

// Release Notes Pages
const rnPagesPath = path.join(__dirname, 'app/(marketing)/release-notes');
fs.mkdirSync(path.join(rnPagesPath, '[slug]'), { recursive: true });

fs.writeFileSync(path.join(rnPagesPath, 'page.tsx'), `import { getReleaseNotes } from '@/lib/wp-graphql';
import Link from 'next/link';

export const metadata = { title: 'Release Notes - Radius OIS' };

export default async function Page() {
  const notes = await getReleaseNotes();
  return (
    <div className="container py-12">
      <h1 className="text-4xl font-bold mb-8">Release Notes</h1>
      <div className="space-y-4">
        {notes.map(n => (
          <Link key={n.id} href={\`/release-notes/\${n.slug}\`} className="block border p-4 hover:bg-gray-50">
            <h3 className="font-bold">{n.title}</h3>
          </Link>
        ))}
      </div>
    </div>
  );
}
`);

fs.writeFileSync(path.join(rnPagesPath, '[slug]/page.tsx'), `import { getReleaseNotes } from '@/lib/wp-graphql';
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
`);

// 2. Blog
const blogPath = path.join(__dirname, 'app/(marketing)/blog/[slug]');
fs.mkdirSync(blogPath, { recursive: true });

fs.writeFileSync(path.join(__dirname, 'app/(marketing)/blog/page.tsx'), `import { getAllPosts } from '@/lib/wp-rest';
import Link from 'next/link';
export default async function Page() {
  const posts = await getAllPosts();
  return (
    <div className="container py-12">
      <h1 className="text-4xl font-bold mb-8">Blog</h1>
      <div className="grid md:grid-cols-3 gap-6">
        {posts.map(p => (
          <Link key={p.id} href={\`/blog/\${p.slug}\`} className="border p-4">
            <h3 className="font-bold">{p.title.rendered}</h3>
          </Link>
        ))}
      </div>
    </div>
  );
}
`);

fs.writeFileSync(path.join(blogPath, 'page.tsx'), `import { getPostBySlug, getAllPostSlugs } from '@/lib/wp-rest';
export async function generateStaticParams() {
  return await getAllPostSlugs();
}
export default async function Page({ params }: { params: { slug: string } }) {
  const post = await getPostBySlug(params.slug);
  return <div className="container py-12 max-w-4xl" dangerouslySetInnerHTML={{__html: post.content.rendered}} />;
}
`);

// 3. Newsroom and Events
const newsroomPath = path.join(__dirname, 'app/(marketing)/newsroom/[slug]');
fs.mkdirSync(newsroomPath, { recursive: true });
fs.writeFileSync(path.join(__dirname, 'app/(marketing)/newsroom/page.tsx'), `import { getNewsroom } from '@/lib/wp-graphql';
import Link from 'next/link';
export default async function Page() {
  const news = await getNewsroom();
  return <div className="container py-12"><h1 className="text-4xl font-bold mb-8">Newsroom</h1>
    <div className="space-y-4">{news.map(n => <Link href={\`/newsroom/\${n.slug}\`} key={n.id} className="block border p-4">{n.title}</Link>)}</div></div>;
}`);
fs.writeFileSync(path.join(newsroomPath, 'page.tsx'), `export default function Page() { return <div>News Item</div>; }`);

const eventsPath = path.join(__dirname, 'app/(marketing)/events/[slug]');
fs.mkdirSync(eventsPath, { recursive: true });
fs.writeFileSync(path.join(__dirname, 'app/(marketing)/events/page.tsx'), `import { getEvents } from '@/lib/wp-graphql';
import Link from 'next/link';
export default async function Page() {
  const events = await getEvents();
  return <div className="container py-12"><h1 className="text-4xl font-bold mb-8">Events</h1>
    <div className="space-y-4">{events.map(e => <Link href={\`/events/\${e.slug}\`} key={e.id} className="block border p-4">{e.title}</Link>)}</div></div>;
}`);
fs.writeFileSync(path.join(eventsPath, 'page.tsx'), `export default function Page() { return <div>Event Item</div>; }`);

// 4. ISR Revalidate API
const apiPath = path.join(__dirname, 'app/api/revalidate');
fs.mkdirSync(apiPath, { recursive: true });
fs.writeFileSync(path.join(apiPath, 'route.ts'), `import { revalidateTag, revalidatePath } from 'next/cache';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { secret, tag, path, pageId } = await request.json();
    if (secret !== process.env.REVALIDATE_SECRET) {
      return NextResponse.json({ message: 'Invalid token' }, { status: 401 });
    }
    if (!tag && !path && !pageId) {
      return NextResponse.json({ message: 'Missing tag, path, or pageId' }, { status: 400 });
    }
    if (tag) revalidateTag(tag);
    if (path) revalidatePath(path);
    if (pageId) revalidatePath(\`/?pageId=\${pageId}\`); // rudimentary page revalidate
    return NextResponse.json({ revalidated: true, now: Date.now() });
  } catch (err) {
    return NextResponse.json({ message: 'Error revalidating' }, { status: 500 });
  }
}
`);

// 5. Sitemap and Robots
fs.writeFileSync(path.join(__dirname, 'app/sitemap.ts'), `import { MetadataRoute } from 'next';
import { getAllPageSlugs, getAllPostSlugs } from '@/lib/wp-rest';
import { getCareers, getCustomers, getReleaseNotes, getEvents, getNewsroom } from '@/lib/wp-graphql';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://radius-ois.ai';
  
  const [pages, posts, careers, customers, notes, events, news] = await Promise.all([
    getAllPageSlugs().catch(() => []),
    getAllPostSlugs().catch(() => []),
    getCareers().catch(() => []),
    getCustomers().catch(() => []),
    getReleaseNotes().catch(() => []),
    getEvents().catch(() => []),
    getNewsroom().catch(() => [])
  ]);

  const sitemapUrls = [
    { url: baseUrl, lastModified: new Date() },
    ...pages.map(p => ({ url: \`\${baseUrl}/\${p.slug}\`, lastModified: new Date() })),
    ...posts.map(p => ({ url: \`\${baseUrl}/blog/\${p.slug}\`, lastModified: new Date() })),
    ...careers.map(c => ({ url: \`\${baseUrl}/careers/\${c.slug}\`, lastModified: new Date() })),
    ...customers.map(c => ({ url: \`\${baseUrl}/customer-stories/\${c.slug}\`, lastModified: new Date() })),
    ...notes.map(n => ({ url: \`\${baseUrl}/release-notes/\${n.slug}\`, lastModified: new Date() })),
    ...events.map(e => ({ url: \`\${baseUrl}/events/\${e.slug}\`, lastModified: new Date() })),
    ...news.map(n => ({ url: \`\${baseUrl}/newsroom/\${n.slug}\`, lastModified: new Date() }))
  ];

  return sitemapUrls;
}
`);

fs.writeFileSync(path.join(__dirname, 'app/robots.ts'), `import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://radius-ois.ai';
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/admin/'],
    },
    sitemap: \`\${baseUrl}/sitemap.xml\`,
  };
}
`);

fs.writeFileSync(path.join(__dirname, 'app/not-found.tsx'), `import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
      <h2 className="text-4xl font-bold mb-4">404 - Page Not Found</h2>
      <p className="mb-8 text-gray-600">The page you are looking for does not exist or has been moved.</p>
      <Link href="/" className="btn-primary">
        Return Home
      </Link>
    </div>
  );
}
`);

console.log("Remaining setup generated!");
