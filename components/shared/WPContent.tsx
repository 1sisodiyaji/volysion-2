export default function WPContent({ html, pageId }: { html: string; pageId: number }) {
  if (!html) return null;

  return (
    <div className={`elementor elementor-${pageId}`}>
      <div className="elementor-inner">
        <div dangerouslySetInnerHTML={{ __html: html }} />
      </div>
    </div>
  );
}
