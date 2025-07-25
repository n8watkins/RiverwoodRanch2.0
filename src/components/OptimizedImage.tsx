interface OptimizedImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
  fetchpriority?: 'high' | 'low' | 'auto';
  sizes?: string;
  onLoad?: () => void;
}

export default function OptimizedImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
  fetchpriority = 'auto',
  sizes,
  onLoad
}: OptimizedImageProps) {
  const handleLoad = () => {
    onLoad?.();
  };

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading={loading}
      fetchPriority={fetchpriority}
      sizes={sizes}
      onLoad={handleLoad}
    />
  );
}