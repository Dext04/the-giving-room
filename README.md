# The Giving Room

A boutique dignity experience — a community offering involving shopping, reflection, prompt cards, and presence.

## Tech Stack

- HTML5 / CSS3 / Vanilla JavaScript
- Google Fonts (Cormorant Garamond + DM Sans)
- Static site — deployable to Vercel, Netlify, or any static host

## Pages

| File | Page |
|------|------|
| `index.html` | Home |
| `what-it-is.html` | What It Is |
| `host.html` | Host The Giving Room |
| `contact.html` | Contact / Request Form |

## Project Structure

```
site9-giving-room/
├── index.html
├── what-it-is.html
├── host.html
├── contact.html
├── css/
│   ├── style.css
│   └── responsive.css
├── js/
│   └── main.js
└── README.md
```

## Placeholders

All placeholder content is marked with `[BRACKETS]`. Search for `[` to find all items that need real content, images, or configuration:

- `[HERO_IMAGE]` — Full-width atmospheric hero photo
- `[MISSION_STATEMENT]` — Core mission statement
- `[PHOTO_1]` through `[PHOTO_6]` — Atmospheric photo grid images
- `[DIGNITY_EXPERIENCE_TEXT]` — Dignity experience description
- `[COMMUNITY_OFFERING_TEXT]` — Community offering description
- `[SHOPPING_TEXT]`, `[REFLECTION_TEXT]`, `[PROMPT_CARDS_TEXT]`, `[PRESENCE_TEXT]` — Experience pillar descriptions
- `[HOSTING_INCLUDES_TEXT]` — What hosting includes
- `[SPACE_NEEDS_TEXT]` — Space requirements
- `[PRICING_TEXT]` — Pricing information
- `[CONTACT_EMAIL]` — Contact email address
- `[OG_IMAGE_URL]` — Open Graph image URL
- `[SITE_URL]` — Production site URL
- `[VIDEO_PLACEHOLDER]` — Video embed or source

## Deployment

### Vercel
```bash
npx vercel
```

### Netlify
Drag and drop the project folder into Netlify, or connect via Git.

## Design System

- **Background:** #FAF8F5 (warm cream)
- **Text:** #1C1C1C (near-black)
- **Accent:** #B8956A (soft gold/champagne)
- **Secondary:** #7D6B5D (warm brown)
- **Muted:** #A09890
- **Light accent:** #F3EDE6

## Features

- Sticky header with scroll-aware background
- Mobile hamburger navigation with full-screen overlay
- Scroll-reveal animations (IntersectionObserver)
- Contact form with client-side validation
- Video placeholder ready for HTML5 video embed
- Responsive across desktop, tablet, and mobile
- Reduced motion support
- Print styles
- Subtle noise texture overlay for editorial feel
