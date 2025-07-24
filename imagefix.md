# Image Fix Plan for About Section Mobile Display

## Problem Analysis
The About section image container has a fixed height of `h-[32rem]` (512px) on all screen sizes, which causes the image to be cropped awkwardly on mobile devices where the aspect ratio may not match well.

## Current Implementation
```tsx
<div className="rounded-xl overflow-hidden shadow-xl h-[32rem] mb-8 transform hover:scale-105 transition-transform duration-300">
  <OptimizedImage
    src="/images/ranch/aboutRiverwood.webp" 
    alt="About Riverwood Ranch" 
    className="object-cover w-full h-full"
    loading="lazy"
    sizes="(max-width: 1024px) 100vw, 50vw"
  />
</div>
```

## Solution
1. **Add responsive height classes** to the image container that adjust based on screen size
2. **Change object-fit behavior** on mobile to prioritize showing the full image rather than filling the container
3. **Consider using object-position** to control which part of the image is shown when cropping is necessary

## Implementation Steps

### Step 1: Update Image Container Heights
Replace the fixed height with responsive classes:
- Mobile: `h-64` or `h-72` (256px or 288px) for better mobile proportions
- Tablet: `h-96` (384px) 
- Desktop: `lg:h-[32rem]` (512px)

### Step 2: Add Responsive Object-Fit Classes
Update the image classes to handle different screen sizes:
- Mobile: Consider `object-contain` to show full image or `object-cover object-top` to show the most important part
- Larger screens: Keep `object-cover` for full coverage

### Step 3: Final Code Structure
```tsx
<div className="rounded-xl overflow-hidden shadow-xl h-64 md:h-96 lg:h-[32rem] mb-8 transform hover:scale-105 transition-transform duration-300">
  <OptimizedImage
    src="/images/ranch/aboutRiverwood.webp" 
    alt="About Riverwood Ranch" 
    className="object-cover md:object-cover w-full h-full"
    loading="lazy"
    sizes="(max-width: 1024px) 100vw, 50vw"
  />
</div>
```

## Expected Results
- Mobile devices will show a properly proportioned image without awkward cropping
- Tablet and desktop views will maintain their current appearance
- The image will remain centered and visually appealing across all devices