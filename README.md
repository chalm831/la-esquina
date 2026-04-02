# La Esquina — Prototype

A low-fidelity web prototype for a community memory-sharing platform centered on Venezuelan cultural reconnection.

---

## What's in this project

```
la-esquina/
├── index.html       Landing page with hero, archive preview, and events preview
├── submit.html      Submission form (mock — no backend)
├── archive.html     Community archive with category filtering
├── map.html         Map of physical La Esquina installation sites
├── events.html      Upcoming community events
├── contact.html     Contact page and hosting/collaboration info
├── styles.css       Shared stylesheet (all pages)
├── data.js          All mock data (archive entries, map locations, events)
└── README.md        This file
```

---

## Running locally

### Option 1 — Open directly (simplest)

Just open `index.html` in a browser:

```
open index.html          # macOS
start index.html         # Windows
xdg-open index.html      # Linux
```

> **Note:** This works for most pages. The map page loads Leaflet tiles from the internet, so it requires a network connection. If you see a blank map, check your internet.

---

### Option 2 — Local HTTP server (recommended)

Some browsers restrict local file loading. A simple local server avoids those issues.

**With Python (no install needed on macOS/Linux):**

```bash
cd la-esquina
python3 -m http.server 8080
```

Then open: [http://localhost:8080](http://localhost:8080)

**With Node.js (if installed):**

```bash
cd la-esquina
npx serve .
```

Then open the URL shown in the terminal.

---

## Pages

| Page | File | Notes |
|------|------|-------|
| Home | `index.html` | Hero, 3-card archive preview, 2-event preview |
| Submit | `submit.html` | Form with mock success — no data is saved |
| Archive | `archive.html` | All entries, filterable by category |
| Map | `map.html` | Leaflet.js map — **requires internet** for tiles |
| Events | `events.html` | Upcoming events, filterable by type |
| Contact | `contact.html` | Contact info + mock contact form |

---

## External dependencies

All loaded from CDN — no installation required.

| Library | Used for | Requires internet |
|---------|----------|-------------------|
| Google Fonts (Lora) | Heading typography | Yes (degrades to Georgia) |
| Leaflet.js v1.9.4 | Interactive map | Yes |
| CartoDB Positron tiles | Map background | Yes |

---

## Mock data

All sample content is in `data.js`. There are three data arrays:

- `archiveEntries` — 16 sample archive submissions
- `mapLocations` — 10 physical La Esquina installation sites
- `upcomingEvents` — 6 sample upcoming events

To change or add sample content, edit `data.js`. The pages read from this file directly — no rebuild needed.

---

## Language toggle

The site supports English (default) and Spanish. The toggle appears in the top-left corner of the nav on every page, to the left of the logo.

**How it works:**
- `i18n.js` holds all translation strings for both languages
- Elements with `data-i18n="key"` have their text swapped automatically
- Form inputs use `data-i18n-placeholder="key"` for placeholder text
- Success messages use `data-i18n-html="key"` (they contain `<strong>` tags)
- Dynamic content (archive category badges, event titles, event type badges) is re-rendered via a `languagechange` custom event that `i18n.js` fires
- Language choice is saved in `localStorage` and persists across pages

To add or change translations, edit the `en` and `es` objects in `i18n.js`.

---

## Design notes

- Font: Lora (serif) for headings, system sans-serif for body
- Background: `#f8f4ef` (warm off-white)
- Text: `#2a2520` (warm near-black)
- Accent: `#b84c3c` (muted terracotta red)
- No JavaScript frameworks, no build tools, no dependencies to install

---

## Files changed from initial build

| File | What changed |
|------|-------------|
| `i18n.js` | **New.** All translation strings + `t()` helper + `applyLanguage()` |
| `styles.css` | Added `.nav-left`, `.lang-toggle`, `.lang-btn` styles |
| `data.js` | Added `title_en` field to every event |
| `index.html` | Nav restructured, default text in English, `data-i18n` throughout, dynamic re-render |
| `archive.html` | Same + category filter buttons carry `data-i18n` for auto-translation |
| `submit.html` | All labels, placeholders, and `<option>` text translated |
| `map.html` | Header, legend, nav translated |
| `events.html` | Filter buttons, event cards re-render on language change |
| `contact.html` | All form labels, placeholders, body text translated |

---

## What's not implemented (prototype limitations)

- The submit form does **not** save data — it shows a success message and resets
- The contact form does **not** send messages
- There is no authentication or user accounts
- The archive only shows `data.js` content — new submissions are not persisted
- No search functionality within the archive
