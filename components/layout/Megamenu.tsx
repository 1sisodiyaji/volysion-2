import { getElementsKitTemplate } from '@/lib/wp-rest';

interface MegamenuProps {
  id: number;
}

export default async function Megamenu({ id }: MegamenuProps) {
  try {
    const megamenuData = await getElementsKitTemplate(id);
    if (!megamenuData) return null;

    return (
      <div className="elementskit-megamenu-panel">
        <div dangerouslySetInnerHTML={{ __html: megamenuData.content.rendered }} />
      </div>
    );
  } catch (error) {
    console.error(`Failed to load Megamenu ${id}:`, error);
    return null;
  }
}
