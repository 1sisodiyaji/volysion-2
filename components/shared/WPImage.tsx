import Image from 'next/image';
import { WPMediaItem } from '@/lib/types';

interface WPImageProps {
  image: WPMediaItem;
  className?: string;
  fill?: boolean;
}

export default function WPImage({ image, className, fill }: WPImageProps) {
  if (!image?.sourceUrl) return null;

  return (
    <Image
      src={image.sourceUrl}
      alt={image.altText || ''}
      width={fill ? undefined : image.width || 800}
      height={fill ? undefined : image.height || 600}
      className={className}
      fill={fill}
      style={fill ? { objectFit: 'cover' } : undefined}
    />
  );
}
