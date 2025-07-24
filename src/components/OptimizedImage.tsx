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
    // Check if WebP is supported
    const checkWebPSupport = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 1;
      canvas.height = 1;
      return canvas.toDataURL('image/webp').indexOf('image/webp') === 0;
    };

    // Set initial image source
    setImageSrc(src);
    
    if (checkWebPSupport() && (src.endsWith('.jpg') || src.endsWith('.png'))) {
      // Try to use WebP version if available
      const webpSrc = src.replace(/\.(jpg|png)$/, '.webp');
      
      // Generate srcset for responsive images
      if (responsive) {
        const baseName = webpSrc.replace('.webp', '');
        const responsiveSrcSet = `
          ${baseName}-mobile.webp 640w,
          ${baseName}-tablet.webp 1024w,
          ${baseName}-desktop.webp 1920w
        `.trim();
        setSrcSet(responsiveSrcSet);
      }
      
      // Update to WebP source
      setImageSrc(webpSrc);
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