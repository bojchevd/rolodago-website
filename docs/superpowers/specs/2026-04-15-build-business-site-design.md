# build-business-site — Skill Design Spec

## Overview

A skill that builds production-ready websites for service-based businesses using their Google Reviews as the primary content source. The user provides a text file of copy-pasted Google Maps reviews and optionally an existing website link. Claude handles everything from analysis through deployment.

**Target user:** The skill operator (you), who finds service-based businesses and commissions sites for them.

**Output:** A live website on Vercel backed by a GitHub repo.

## Inputs

| Input | Required | Description |
|-------|----------|-------------|
| Reviews `.txt` file | Yes | Raw copy-paste of Google Maps reviews (messy formatting expected) |
| Existing website URL or text | No | Reference for content, services, branding |
| Contact details | No | Phone, email, address, WhatsApp, socials — Claude extracts what it can from reviews/site, user fills gaps |
| Language override | No | Auto-detected from reviews if not specified |
| Tech preference | No | `vite` (default) or `nextjs` |
| Style notes | No | Freeform guidance (e.g., "blue tones", "modern and minimal") |

## Phase 1 — Analyze & Design

### Review Parsing
- Read the raw `.txt` file of Google Maps reviews
- Extract: customer names, star ratings, review text, dates (where available)
- Detect business name, service category, and language from review content
- Identify key themes and selling points from review patterns (e.g., "fast service", "great quality", "fair prices") — these drive hero text, trust bar, and "why us" content
- Select the best reviews for testimonials: prioritize high-quality text, variety of services mentioned, and strong sentiment

### Existing Site Analysis (if provided)
- Fetch the URL or read pasted content
- Extract: services offered, pricing, brand colors, logo, contact info, imagery
- Use as a reference for content and structure — to inform, not to copy

### Business Profile Assembly
- Compile into a structured business profile: name, category, location, language, services, contact info, key selling points, top testimonials
- Flag any gaps (e.g., missing phone number, no pricing info) and ask the user to fill in

### Design Reference
- Ask the user: "Do you have a UI/UX design skill to use, or a reference website / visual style guide you'd like me to follow?"
- If skill provided: invoke it for the design phase
- If reference site provided: fetch and analyze its design patterns (colors, typography, layout, spacing, visual style) and use as a design foundation
- If neither provided: use the default service-business template style (described in Design Principles below) and the visual companion to iterate on design

### Design Proposal (Visual Companion)
- Use the visual companion (browser-based) to show mockups
- Propose a color palette derived from:
  - Business category conventions (e.g., green for landscaping, warm tones for restaurants)
  - Existing site branding (if available)
  - Reference site style (if provided)
- Propose which sections to include and their order, selected from this pool based on what the reviews and business info support:
  - Hero, Trust Bar, Services, About / Why Us, Pricing, Testimonials, Gallery, Process / How It Works, FAQ, CTA, Contact, Footer
  - Not every site needs every section — choose based on available content
- Propose typography pairing and general layout approach
- Present for user approval. User can tweak colors, add/remove sections, adjust content emphasis.

### Gate
User approves the design before any code is written.

## Phase 2 — Build

### Scaffold
- Create a new React + Vite project (or Next.js if specified)
- Proper component separation — each section is its own component file (not monolithic)
- CSS design tokens (CSS variables) from the approved color palette
- Google Fonts setup based on the approved typography

### Implement Sections
- Build each approved section as its own component
- Populate with real content extracted in Phase 1:
  - **Hero:** business name, key selling point derived from reviews, stats (review count, average rating, years in business if known)
  - **Testimonials:** real parsed reviews with customer names, ratings, review text
  - **Services:** extracted from reviews + existing site content
  - **Contact:** provided details, WhatsApp integration if phone number available
  - **All other sections:** real, contextual content in the detected language
- All text in the auto-detected language (or user-specified override)

### Quality Pass
- Responsive design: desktop, tablet (768px), mobile (480px)
- SEO meta tags: title, description, Open Graph
- Favicon: simple text-based or category icon
- Accessibility: semantic HTML, alt text, color contrast
- Performance: optimized assets, lazy loading where appropriate

### Browser Preview
- Start dev server
- Open the site in browser for user to review the actual built site
- User can request changes before deployment

### Gate
User approves the built site before deployment.

## Phase 3 — Deploy

### GitHub
- Initialize git repo
- Create a new GitHub repository (named from business name, e.g., `landscaping-pro-website`)
- Push with a clean initial commit

### Vercel
- Connect GitHub repo to Vercel via CLI
- Configure build settings for Vite or Next.js
- Deploy to production

### Handoff
- Present to user:
  - Live Vercel URL
  - GitHub repo link
  - Summary: sections built, tech stack, review count used, language, any notes

## Design Principles

- **Content-driven sections:** Don't include sections that have no content to fill. If there's no pricing info, don't add a pricing section with placeholder text.
- **Real content only:** Every piece of text on the site should come from the reviews, existing site, or user-provided info. No lorem ipsum, no generic filler.
- **Component separation:** Each section is its own component file for maintainability. No monolithic single-file apps.
- **Language-native:** The entire site should feel native in the detected language, not like a translated English template.

## Default Template Style

When no reference site or UI/UX skill is provided, use this as the quality baseline:

**Layout pattern:**
- Full-viewport hero with gradient background, prominent headline, 2 CTA buttons, and stat boxes (e.g., years in business, rating, customer count)
- Trust bar below hero: 3-4 short trust indicators with checkmark icons (e.g., "Free consultation", "Fast delivery", "Warranty included")
- Services grid: responsive auto-fit grid (min 280px per card), each card with icon, title, short description, and optional price
- Testimonials grid: cards with avatar (initials-based), star rating, quote text, customer name and service type
- CTA section: dark gradient background, compelling text, phone + WhatsApp buttons
- Contact section: two-column layout — contact info on left, form on right. Form submits via WhatsApp or email
- Footer: 3-column grid — brand info, quick links, contact links

**Visual style:**
- Clean, professional, modern — not flashy or overly animated
- Two-color palette: a strong primary color + a warm accent color (e.g., dark teal #1B3A4B + gold #D4A843)
- Typography: Inter or similar clean sans-serif from Google Fonts, weights 400-800
- CSS variables for all design tokens (colors, spacing, radii, shadows)
- Responsive: 3 breakpoints — desktop (full), tablet (768px), mobile (480px)
- Subtle decorative elements: radial gradients, soft shadows, rounded corners
- Sticky navbar that changes style on scroll
- Floating WhatsApp button (fixed, bottom-right, green #25D366)

**Interaction patterns:**
- Smooth scroll navigation via anchor links
- Mobile hamburger menu with overlay
- Contact form that forwards to WhatsApp Web (or email as fallback)
- Phone number and WhatsApp as primary CTAs throughout the page
