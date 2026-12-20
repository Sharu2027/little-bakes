---
name: frontend-design
description: Frontend UI/UX design standards using React, Vite, and Tailwind CSS for Little Bakes.
---

# Frontend Design & UI/UX Standards (Little Bakes)

## Purpose
Guide Claude Code in designing and developing responsive, conversion-optimized, and aesthetically pleasing user interfaces for the Little Bakes online bakery store and admin portal using React, Vite, and Tailwind CSS.

## Technical Standards
- **Framework & Tooling**: React 18+, Vite (fast bundling), Tailwind CSS for styling.
- **Design Aesthetic**: Warm, artisanal, clean, and appetizing pastel color palette (warm creams, soft chocolate browns, pastel pink/rose accents, emerald green for highlights).
- **Typography**: Clean sans-serif fonts (e.g., Inter or Poppins for UI elements, Playfair Display or serif fonts for headings/brand identity).
- **Responsiveness**: Mobile-first design philosophy. Every component must be fully responsive across mobile phones (320px+), tablets, and desktop screens.

## Implementation Guidelines
- **Component Architecture**: Atomic design principles (atoms, molecules, organisms, templates, pages). Reusable UI components for product cards, cart drawers, modals, form inputs, and buttons.
- **Accessibility (a11y)**: WCAG 2.1 AA compliance minimum. Proper contrast ratios, aria-labels for icon buttons, semantic HTML5 elements (`<header>`, `<nav>`, `<main>`, `<article>`, `<footer>`).
- **Performance**: Optimize images (WebP format with lazy loading), code splitting via React.lazy and Suspense, minimal third-party dependencies.

## Coding Best Practices
- Use functional components with TypeScript interfaces for all props.
- Keep Tailwind class strings organized; use `tailwind-merge` and `clsx` for conditional class styling.
- Maintain consistent spacing, padding, and border-radius (`rounded-xl` or `rounded-2xl` for soft bakery aesthetic).

## Security Requirements
- Prevent XSS by sanitizing user-generated text inputs (e.g., product review comments, custom cake messages).
- Never store sensitive customer payment details in browser local storage.

## Testing Requirements
- Component unit tests using Vitest and React Testing Library.
- Visual regression checks and accessibility checks using `axe-core`.

## When Claude Should Activate
Claude should activate this skill whenever writing, refactoring, or reviewing React components, Tailwind styling, layout structures, user flows, or UI mockups for Little Bakes.
