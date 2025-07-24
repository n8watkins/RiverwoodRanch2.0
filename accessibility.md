# Accessibility Improvement Plan

**Current Issues Identified:**
- Background and foreground colors do not have sufficient contrast ratio
- Touch targets do not have sufficient size or spacing
- Heading elements are not in a sequentially-descending order

## 1. Color Contrast Issues

### Problem Areas Identified:

#### a. Light Text on Green Backgrounds
- `--ranch-cream-300` (#ebe8e0) on `--ranch-green-800` (#2a4023) 
- `--ranch-cream-400` (#ddd7cc) on `--ranch-green-800`
- Footer text colors may not meet WCAG AA standards (4.5:1 ratio)

#### b. Gold Text on Light Backgrounds
- `--ranch-gold-500` (#d4af37) on white/cream backgrounds
- Needs verification for sufficient contrast

#### c. Carousel Indicators
- Small dots with low contrast against image backgrounds
- No background overlay to ensure visibility

### Solutions:
1. **Update CSS Variables**
   ```css
   /* Darker versions for better contrast */
   --ranch-cream-200-accessible: #e8e5dd;  /* Darker than current */
   --ranch-cream-300-accessible: #d9d5cc;  /* Darker than current */
   --ranch-gold-600-accessible: #a08319;   /* Darker gold for light backgrounds */
   ```

2. **Add Background Overlays**
   - Add semi-transparent background behind carousel indicators
   - Ensure text overlays on images have sufficient backdrop

3. **Test All Color Combinations**
   - Use tools to verify all text/background combinations meet WCAG AA (4.5:1)
   - Consider WCAG AAA (7:1) for critical text

## 2. Touch Target Size Issues

### Problem Areas Identified:

#### a. Carousel Indicators (SimpleHero.tsx)
- Current size: 8x8px (w-2 h-2), active: 12x12px (w-3 h-3)
- WCAG requires minimum 44x44px touch targets
- Spacing between dots is too small

#### b. Footer Navigation Dots
- Small decorative dots (4x4px) used as visual indicators
- May be perceived as clickable but too small

#### c. Potential Small Buttons
- Need to verify all buttons meet minimum size requirements
- Check mobile tap targets specifically

### Solutions:
1. **Carousel Indicators**
   ```tsx
   // Increase size and add proper spacing
   className="w-11 h-11 p-3" // 44x44px clickable area
   // Visual dot can remain smaller inside
   ```

2. **Footer Navigation**
   - Either increase dot size or make them purely decorative
   - If interactive, ensure 44x44px minimum with 8px spacing

3. **Button Audit**
   - Ensure all buttons have minimum height of 44px
   - Add adequate padding for touch targets
   - Consider mobile-specific sizing

## 3. Heading Hierarchy Issues

### Problem Areas Identified:

#### a. RanchInfo.tsx
- Multiple h2 elements used where h3 would be appropriate
- Inconsistent heading progression
- Some h2s used for styling rather than semantic structure

#### b. Document Structure
- Home page has proper h1 in SimpleHero
- But subsections may skip heading levels
- Need to ensure h1 → h2 → h3 progression

### Current Heading Structure:
```
SimpleHero.tsx: h1 "Welcome to Riverwood Ranch"
About.tsx: h2 "About Riverwood Ranch"
  - h3 "Ranch's Mission"
RanchInfo.tsx: 
  - h2 "Mandatory Payment of Assessments" 
  - h2 (used for regular text - should be h3 or p)
  - h2 "Participation of Ranch Members"
  - h4 "Meeting Agenda" (skips h3!)
  - h2 "Ranch History and Legal Matters"
FAQ.tsx: h2 "Frequently Asked Questions"
Document.tsx: h2 "Quick Document Access"
```

### Solutions:
1. **Fix RanchInfo.tsx Structure**
   - Convert descriptive h2s to h3 or p elements
   - Change h4 "Meeting Agenda" to h3
   - Ensure proper nesting throughout

2. **Establish Clear Hierarchy**
   ```
   h1: Page title (one per page)
   h2: Major section headings
   h3: Subsection headings
   h4: Minor headings (if needed)
   ```

3. **Add Skip Navigation**
   - Implement "Skip to main content" link
   - Ensure keyboard navigation works properly

## 4. Additional Accessibility Improvements

### a. Focus Indicators
- Current focus styles may not be visible enough
- Add clear, high-contrast focus outlines

### b. Link Differentiation
- Links rely solely on color
- Add underlines or other visual indicators

### c. ARIA Labels
- Add descriptive labels for icon-only buttons
- Ensure all interactive elements have accessible names

### d. Image Alt Text
- Review all alt text for descriptiveness
- Ensure decorative images have empty alt=""

### e. Keyboard Navigation
- Test and ensure all interactive elements are keyboard accessible
- Add proper tab order if needed

## Implementation Priority

### Phase 1: Critical Issues (Accessibility Violations)
1. Fix heading hierarchy in RanchInfo.tsx
2. Update touch target sizes for carousel indicators
3. Fix critical color contrast issues (footer text)

### Phase 2: Important Improvements
1. Update remaining color contrast issues
2. Add background overlays for better text visibility
3. Implement proper focus indicators

### Phase 3: Enhanced Accessibility
1. Add skip navigation
2. Improve ARIA labels
3. Add visual link indicators
4. Comprehensive keyboard navigation testing

## Testing Plan

1. **Automated Testing**
   - Run Lighthouse accessibility audit
   - Use axe DevTools for detailed analysis
   - Check WAVE tool results

2. **Manual Testing**
   - Keyboard-only navigation
   - Screen reader testing (NVDA/JAWS)
   - Color contrast verification with tools

3. **Mobile Testing**
   - Touch target size verification
   - Zoom testing (up to 200%)
   - Landscape/portrait orientation

## Success Metrics

- Lighthouse Accessibility Score: 95+
- WCAG AA compliance for all color contrasts
- All touch targets ≥ 44x44px
- Proper heading hierarchy throughout
- Zero critical accessibility violations

---

**Next Steps:** Implement Phase 1 critical issues first, then proceed with remaining improvements based on priority.