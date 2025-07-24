import { useState, useEffect } from 'react';

interface OptimizedImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
  fetchpriority?: 'high' | 'low' | 'auto';
  sizes?: string;
  onLoad?: () => void;
  responsive?: boolean;
}

export default function OptimizedImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
  fetchpriority = 'auto',
  sizes,
  onLoad,
  responsive = true
}: OptimizedImageProps) {
  const [imageSrc, setImageSrc] = useState<string>(src);
  const [srcSet, setSrcSet] = useState<string>('');

  useEffect(() => {
    // Set initial image source
    setImageSrc(src);
    
    // Generate srcset for responsive images if it's a webp file
    if (responsive && src.endsWith('.webp')) {
      const baseName = src.replace('.webp', '');
      const responsiveSrcSet = `
        ${baseName}-mobile.webp 640w,
        ${baseName}-tablet.webp 1024w,
        ${baseName}-desktop.webp 1920w
      `.trim();
      setSrcSet(responsiveSrcSet);
    }
  }, [src, responsive]);

  const handleLoad = () => {
    onLoad?.();
  };

  return (
    <img
      src={imageSrc}
      alt={alt}
      className={className}
      loading={loading}
      fetchPriority={fetchpriority}
      sizes={sizes || '(max-width: 640px) 100vw, (max-width: 1024px) 100vw, 100vw'}
      srcSet={srcSet || undefined}
      onLoad={handleLoad}
    />
  );
}