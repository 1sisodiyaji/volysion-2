import { revalidateTag, revalidatePath } from 'next/cache';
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
    if (pageId) revalidatePath(`/?pageId=${pageId}`); // rudimentary page revalidate
    return NextResponse.json({ revalidated: true, now: Date.now() });
  } catch {
    return NextResponse.json({ message: 'Error revalidating' }, { status: 500 });
  }
}
