# Form Atelier

An interactive gallery of 32 bespoke web-form interfaces, spanning luxury,
futuristic/awwwards-style, editorial-minimal, file-upload, and multi-step categories.

Every form is fully functional: conditional logic, multi-step navigation, single &
multi-file drag-and-drop uploads, live validation, formatted inputs, animated
confirmation popups, and toast notifications. Built as a single static site —
no build step, no dependencies, loads instantly.

## Highlights
- **Belgravia-grade dark luxury**: Mayfair palette, gold hairlines, serif display,
  sealed "in confidence" confirmation popups.
- **Popup system**: submit triggers an on-card confirmation seal + a sliding toast.
- **Range of typography**: Cormorant, Fraunces, DM Serif, Archivo Black, Space Grotesk,
  JetBrains Mono — each form has its own type personality.
- **Candidate-gate demos**: qualifying questions gate the CV upload, mirroring real
  vetting-portal logic.

## Run locally
Open `index.html` in any browser, or serve the folder:
```
python3 -m http.server 8080
```

## Structure
- `index.html` — gallery shell
- `assets/forms.js` — forms 1–20
- `assets/forms2.js` — forms 21–32 (Belgravia-grade dark luxury + awwwards)
- `assets/popups.js` — shared toast + confirmation-popup system
- `assets/app.js` — gallery rendering, filtering, viewer navigation
- `assets/base.css` — shared resets, primitives, popup styles
