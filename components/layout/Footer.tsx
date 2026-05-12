import { getElementsKitTemplate } from '@/lib/wp-rest';

export default async function Footer() {
  try {
    const footerData = await getElementsKitTemplate(126);
    
    if (!footerData) return null;

    return (
      <footer className="ekit-template-content-footer elementskit-footer">
        <div className="elementskit-footer-container">
          <div dangerouslySetInnerHTML={{ __html: footerData.content.rendered }} />
        </div>
      </footer>
    );
  } catch (error) {
    console.error('Failed to load Footer:', error);
    return null;
  }
}
