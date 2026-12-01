# Design System — Kinal Kotheeya Portfolio

> Companion to `tech-stack.md` and `portfolio-content.md`. Built for Next.js + Tailwind CSS.

**Mood:** calm, earthy, editorial. A muted sage page with warm cream surfaces and deep burgundy as the single strong accent.

---

## 1. Color Palette

### Brand colors

| Token | Name | Hex | Role |
|---|---|---|---|
| `--color-sage` | Muted Sage Grey | `#A5A79B` | **Page background** |
| `--color-cream` | Warm Cream Beige | `#E8D2B5` | Cards, navbar, input fields, section surfaces |
| `--color-burgundy` | Deep Burgundy | `#590907` | Text, headings, buttons, links, accents |

### Supporting tints (derived)

| Token | Hex | Use |
|---|---|---|
| `--color-burgundy-hover` | `#7A1512` | Button/link hover |
| `--color-burgundy-soft` | `#590907` @ 70% | Secondary text |
| `--color-cream-soft` | `#F2E4CF` | Raised card hover, subtle highlights |
| `--color-sage-dark` | `#8E9084` | Dividers, borders on sage |
| `--color-border` | `#590907` @ 20% | Borders on cream surfaces |

### Usage ratio (60 / 30 / 10)

- **60% Sage** — page background, large empty areas
- **30% Cream** — cards, nav, form fields, skill chips
- **10% Burgundy** — text, CTAs, icons, key accents

---

## 2. Accessibility & Contrast

Contrast ratios (WCAG, approximate):

| Foreground | Background | Ratio | Verdict |
|---|---|---|---|
| Burgundy `#590907` | Sage `#A5A79B` | ~5.9 : 1 | ✅ AA for body text |
| Burgundy `#590907` | Cream `#E8D2B5` | ~9.2 : 1 | ✅ AAA |
| Cream `#E8D2B5` | Burgundy `#590907` | ~9.2 : 1 | ✅ AAA (button text) |
| Cream `#E8D2B5` | Sage `#A5A79B` | ~1.6 : 1 | ❌ Never use cream text on sage |

**Rules**
- Text on sage is always burgundy. Never cream, never white.
- Secondary text may drop to burgundy at 80%+ opacity on cream; on sage keep full burgundy.
- Don't use sage text on cream (too low contrast).
- Focus ring: 2px burgundy with 2px offset; visible on every interactive element.

---

## 3. Tailwind Setup (v4, `globals.css`)

```css
@import "tailwindcss";

@theme {
  --color-sage: #A5A79B;
  --color-sage-dark: #8E9084;
  --color-cream: #E8D2B5;
  --color-cream-soft: #F2E4CF;
  --color-burgundy: #590907;
  --color-burgundy-hover: #7A1512;

  --font-display: var(--font-fraunces), Georgia, serif;
  --font-sans: var(--font-inter), system-ui, sans-serif;

  --radius-card: 1rem;
  --radius-button: 0.75rem;
}

body {
  background-color: var(--color-sage);
  color: var(--color-burgundy);
  font-family: var(--font-sans);
}
```

**Usage:** `bg-sage text-burgundy`, `bg-cream`, `border-burgundy/20`, `hover:bg-burgundy-hover`.

---

## 4. Typography

| Role | Font | Weight | Notes |
|---|---|---|---|
| Display / headings | **Fraunces** (serif) | 600–700 | Warm, editorial character that suits the earthy palette |
| Body / UI | **Inter** | 400–500 | Highly readable |
| Code / tags (optional) | JetBrains Mono | 400 | Tech stack chips |

Load both with `next/font/google` and `display: swap`.

### Type scale

| Token | Size (mobile → desktop) | Use |
|---|---|---|
| `text-display` | 40px → 72px | Hero name |
| `text-h1` | 32px → 48px | Section titles |
| `text-h2` | 24px → 32px | Card/project titles |
| `text-h3` | 18px → 22px | Sub-headings |
| `text-body` | 16px → 18px | Paragraphs |
| `text-small` | 14px | Captions, meta |

- Line height: 1.15 for headings, 1.65 for body.
- Max paragraph width: `max-w-prose` (~65ch).

---

## 5. Layout & Spacing

- **Container:** `max-w-6xl mx-auto px-4 sm:px-6 lg:px-8`
- **Section padding:** `py-16 md:py-24`
- **Spacing scale:** Tailwind default 4px base (4, 8, 12, 16, 24, 32, 48, 64, 96)
- **Grid:** 1 column mobile, 2 columns tablet (projects), 3 columns desktop (skills)
- **Breakpoints:** 360 / 768 / 1024 / 1280

### Shape & depth

- Radius: cards `rounded-2xl`, buttons/inputs `rounded-xl`, chips `rounded-full`
- Borders: `1px solid burgundy/20` on cream cards
- Shadow (soft, warm): `0 8px 24px rgba(89, 9, 7, 0.12)`
- Avoid pure black shadows; they look harsh against sage.

---

## 6. Components

### Buttons

| Variant | Background | Text | Border | Hover |
|---|---|---|---|---|
| Primary ("View my work") | Burgundy | Cream | none | `burgundy-hover` |
| Secondary ("Download resume") | Cream | Burgundy | burgundy | `cream-soft` |
| Ghost / link | transparent | Burgundy | none | underline |

- Height 44px minimum (touch target), padding `px-6`, font weight 500.

### Navbar

- Sticky, `bg-cream/90 backdrop-blur`, bottom border `burgundy/15`.
- Links burgundy; active link underlined with a 2px burgundy bar.
- Mobile: hamburger opening a cream sheet.

### Cards (Projects, Experience)

- `bg-cream`, `rounded-2xl`, `border border-burgundy/20`, `p-6`.
- Title in Fraunces burgundy; tech chips in `bg-burgundy text-cream`.
- Hover: lift 2px, shadow increase, `cream-soft` background.

### Skill chips

- Default: `bg-cream text-burgundy border border-burgundy/20 rounded-full px-3 py-1 text-sm`.

### Form fields

- `bg-cream`, `border-burgundy/30`, text burgundy, placeholder burgundy at 60%.
- Focus: `ring-2 ring-burgundy`.
- Error: border and message in burgundy-hover with an icon (never rely on color alone).

### Footer

- `bg-burgundy text-cream`, links cream with underline on hover.

---

## 7. Section Backgrounds (rhythm)

Alternate surfaces so the page doesn't feel flat:

| Section | Background |
|---|---|
| Hero | Sage |
| About | Sage |
| Skills | Cream band (full-width) |
| Experience | Sage |
| Projects | Sage with cream cards |
| Education | Cream band |
| Contact | Sage with cream form card |
| Footer | Burgundy |

---

## 8. Iconography & Imagery

- **lucide-react**, 20–24px, `stroke-width 1.75`, burgundy.
- Headshot: rounded-3xl with a 3px cream border; subtle warm duotone treatment optional.
- Project screenshots: cream frame, `rounded-xl`, soft warm shadow.
- Avoid cool blue/grey imagery that clashes with the warm palette.

---

## 9. Motion

- Duration 150–250ms, easing `ease-out`.
- Section reveal: fade + 12px upward translate, once on scroll.
- Hover: color and shadow transitions only; no bouncing.
- Respect `prefers-reduced-motion` (disable translate animations).

---

## 10. Dark Mode (optional)

The palette is a light theme by design. If you add dark mode later:

| Token | Dark value |
|---|---|
| Background | `#2A0504` (very deep burgundy) |
| Surface | `#3B0B09` |
| Text | `#E8D2B5` (cream) |
| Accent | `#A5A79B` (sage) |

Keep it as an opt-in toggle so the default stays on-brand.

---

## 11. Do's and Don'ts

**Do**
- Keep burgundy as the only strong accent.
- Use cream to create hierarchy (surfaces), not just decoration.
- Give every interactive element a visible hover and focus state.

**Don't**
- Don't place cream text directly on sage.
- Don't introduce extra accent colors (blue, green) for links or tags.
- Don't use pure black or pure white anywhere.

---

## 12. Implementation Checklist

- [ ] Tokens added to `globals.css` `@theme`
- [ ] Fraunces + Inter loaded via `next/font`
- [ ] Button, Card, Chip, Input components built once and reused
- [ ] Contrast verified with a checker for any new color pairing
- [ ] Focus states tested with keyboard navigation
- [ ] OG image and favicon use the burgundy-on-cream brand mark
