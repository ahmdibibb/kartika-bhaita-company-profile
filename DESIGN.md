# PT Kartika Bhaita — Company Profile Website

## Mission
Create a modern, minimal, and professional company profile website that builds trust and showcases construction expertise with clean design and clear hierarchy.

## Brand
- Company: PT Kartika Bhaita
- Industry: Construction, civil engineering, structural consulting
- Audience: B2B clients, project managers, decision makers
- Product surface: Corporate website

## Design Philosophy
**Modern Minimal:** Clean, light backgrounds with subtle shadows. Professional trust through simplicity. Content-first with elegant typography.

**Inspired by:** Optik Template, 21st.dev, shadcn/ui — contemporary SaaS and corporate design standards.

## Style Foundations
- Visual style: Minimal, clean, professional, trustworthy
- Main font: Plus Jakarta Sans (system fallback)
- Typography scale: 
  - `xs=0.75rem`, `sm=0.875rem`, `md=1rem`, `lg=1.125rem`, `xl=1.25rem`
  - Hero: `2.75rem-4.5rem`, weight 700, tracking -0.03em
  - Section headings: `1.8rem-2.25rem`, weight 700, tracking -0.025em
  - Card headings: `1.15rem-1.25rem`, weight 600, tracking -0.02em
  
## Color System (Minimal Light Theme)

### Backgrounds
- `surface.hero=#fafafa → #f5f5f5` (gradient)
- `surface.primary=#ffffff` (cards, sections)
- `surface.secondary=#fafafa` (alternating sections)
- `surface.accent=#fafafa` (footer, accents)

### Text
- `text.primary=#18181b` (zinc-900, headings)
- `text.secondary=#52525b` (zinc-600, body)
- `text.tertiary=#71717a` (zinc-500, captions)
- `text.muted=#a1a1aa` (zinc-400, disabled)

### Borders & Shadows
- `border.default=#e5e7eb` (gray-200)
- `border.subtle=#f5f5f5` (gray-100)
- `shadow.sm=0 1px 3px rgba(0,0,0,0.05)`
- `shadow.md=0 4px 12px rgba(0,0,0,0.08)`

### Actions
- `action.primary=#18181b` (black)
- `action.primary-hover=#09090b` (zinc-950)
- `action.whatsapp=#16a34a` (green-600)

### Spacing
- `space.xs=0.5rem`, `space.sm=1rem`, `space.md=1.5rem`, `space.lg=2.5rem`, `space.xl=4rem`

### Radius
- `radius.xs=0.375rem`, `radius.sm=0.5rem`, `radius.md=0.75rem`

### Motion
- `duration.instant=100ms`, `duration.fast=150ms`, `duration.normal=200ms`
- Easing: `cubic-bezier(0.16, 1, 0.3, 1)` for transforms

## Component Standards

### Hero Section
- Light gradient background (#fafafa → #f5f5f5)
- Large heading: 700 weight, -0.03em tracking
- Background image: 12% opacity, normal blend
- Buttons: Black primary, white secondary
- Stats: Clean cards with 2rem numbers

### Cards (Service/Project)
- White background, #e5e7eb border
- Subtle shadow: 0 1px 3px rgba(0,0,0,0.05)
- Hover: translateY(-2px) + stronger shadow
- Heading: 600 weight
- Badges: #fafafa background, 500-600 weight

### Header/Navigation
- Transparent at top, frosted white on scroll
- Links: 500 weight, #18181b color
- Blur: 12px on scroll
- Shadow: 0 1px 3px rgba(0,0,0,0.05)

### Footer
- Background: #fafafa (zinc-50)
- Border: 1px solid #e5e7eb
- Text: zinc-600, headings zinc-900
- Brand mark: Black (#18181b)

### Buttons
- Primary: #18181b, hover #09090b
- Shadow: 0 1px 3px rgba(0,0,0,0.1)
- Weight: 600
- Hover: translateY(-1px)

## Accessibility
- Target: WCAG 2.2 AA
- Contrast ratios tested and compliant
- Focus-visible: 2px solid outline
- Keyboard navigation fully supported
- Screen reader friendly semantic HTML

## Writing Tone
Professional, confident, direct. Construction expertise with modern presentation.

## Rules: Do
- Use neutral grays (zinc palette) for timeless design
- Maintain subtle shadows for depth without distraction
- Keep font weights medium (500-700) for elegance
- Use white space generously
- Test contrast ratios for all text

## Rules: Don't
- Don't use heavy shadows or dramatic effects
- Don't exceed 700 font weight (avoid 800+)
- Don't use saturated colors for UI elements
- Don't create dense layouts
- Don't sacrifice readability for style

## Quality Gates
- All text must meet WCAG AA contrast requirements
- Interactive elements must have visible hover/focus states
- Cards and sections must have consistent spacing
- Typography scale must be respected
- Color palette must use defined tokens only

## Migration from v1.3
- Changed from dark editorial to light minimal
- Navy blue (#0b2f9f) → Black (#18181b) for primary actions
- Reduced font weights across board (800→700, 700→600)
- Lightened shadows significantly
- Simplified color palette to neutral grays
