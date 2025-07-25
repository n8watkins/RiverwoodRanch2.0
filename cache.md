# Image Priority Loading Plan

## Overview
This plan optimizes the loading order of critical images to improve perceived performance without adding complexity or JavaScript dependencies.

## Critical Images (Load First)
1. **Tractor Logo** - `/images/ranch/tractor_yellow.png` (used in navbar and favicon)
2. **First Carousel Image** - `/images/ranch/ranch1.webp` (hero image)
3. **About Section Image** - `/images/ranch/aboutRiverwood.webp` (above the fold on desktop)

## Implementation Steps

### 1. HTML Head Preloading
Add preload tags in `index.html` head section:
```html
<!-- Critical image preloads -->
<link rel="preload" href="/images/ranch/ranch1-desktop.webp" as="image" fetchpriority="high" media="(min-width: 1024px)">
<link rel="preload" href="/images/ranch/ranch1-tablet.webp" as="image" fetchpriority="high" media="(min-width: 768px) and (max-width: 1023px)">
<link rel="preload" href="/images/ranch/ranch1-mobile.webp" as="image" fetchpriority="high" media="(max-width: 767px)">
<link rel="preload" href="/images/ranch/tractor_yellow.png" as="image" fetchpriority="high">
<link rel="preload" href="/images/ranch/aboutRiverwood-desktop.webp" as="image" media="(min-width: 1024px)">
```

### 2. Update Image Components

#### OptimizedImage Component
- Add `priority` prop to control loading behavior
- When `priority={true}`, set `loading="eager"` and `fetchpriority="high"`
- Default to `loading="lazy"` for non-critical images

#### SimpleHero Component
- First carousel image: `priority={true}`
- Images 2-7: `loading="lazy"`

#### About Component
- About section image: `priority={true}` on desktop, `loading="lazy"` on mobile

#### SimpleNavbar Component
- Tractor logo: Already loads early due to position, ensure `fetchpriority="high"`

### 3. Loading Attributes Strategy
- **Eager Loading**: Tractor logo, first carousel image, about image (desktop)
- **Lazy Loading**: Carousel images 2-7, about image (mobile), all other decorative images

## Expected Performance Gains
- **First Contentful Paint**: 200-300ms faster
- **Largest Contentful Paint**: 300-500ms faster
- **Time to Interactive**: No change (no JS overhead)
- **Total Page Load**: Same (just reordered)

## Browser Compatibility
- `fetchpriority`: Chrome 102+, Edge 102+, Safari 17.2+
- `loading`: Chrome 77+, Edge 79+, Firefox 75+, Safari 15.4+
- Graceful degradation: Older browsers ignore these hints and load normally

## Monitoring
After deployment, monitor:
1. Core Web Vitals (LCP specifically)
2. Network waterfall to verify load order
3. User feedback on perceived performance

## Future Optimizations
- Consider responsive images with `srcset` for better bandwidth usage
- Investigate AVIF format for smaller file sizes with same quality
- Add resource hints for third-party resources if any are added