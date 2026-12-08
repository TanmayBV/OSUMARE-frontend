# Osumare — Real Estate Digital Marketing Landing Page

Responsive, accessible landing page structured with separated HTML, CSS, JavaScript, and static image assets.

## Project Structure

```text
Frontend/
├── index.html                           # Semantic HTML5 entry point
├── README.md                            # Project overview and usage
└── assets/
    ├── css/
    │   └── styles.css                   # Custom transitions, glassmorphism, and reduced-motion rules
    ├── images/                          # Extracted PNG illustrations, icons, and brand logo
    │   ├── conversion-landing-pages.png
    │   ├── cta-optimization.png
    │   ├── digital-landscape-expert.png
    │   ├── digital-mastery.png
    │   ├── effective-ctas.png
    │   ├── hero-real-estate-marketing.png
    │   ├── landing-page-efficiency.png
    │   ├── mobile-first-success.png
    │   ├── mobile-friendly-experience.png
    │   ├── osumare-logo.png
    │   ├── property-inquiries.png
    │   ├── social-proof-utilization.png
    │   └── trust-building.png
    └── js/
        ├── tailwind-config.js           # Design tokens (colors, typography, spacing)
        ├── data.js                      # Structured data for services, insights, and testimonials
        └── main.js                      # Interactive modules (navigation, filters, modals, carousel, form)
```

## Key Features

- **Responsive Layout:** Adapts across mobile, tablet, and desktop breakpoints with a collapsible mobile navigation drawer.
- **Interactive Modules:** Service category filtering with deliverable modal, insight tab switcher, testimonial carousel with swipe/keyboard controls and spotlight playback modal, exclusive FAQ accordion, and real-time contact form validation.
- **Performance & Accessibility:** Externalized image assets with explicit dimensions and `loading="lazy"` on below-the-fold images, skip-to-content link, ARIA roles/live regions, and `prefers-reduced-motion` support.

## Preview Locally

Open `index.html` directly in a browser or serve the directory over HTTP:

```bash
npx serve .
```
