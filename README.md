# Nanora website (HTML · CSS · Bootstrap 5 · JavaScript)

Open the folder in VS Code, then right-click `index.html` → **Open with Live Server** (or just double-click it; an internet connection is needed for Bootstrap and the Nunito font).

## Folder
| File | What it does |
|---|---|
| `index.html` | Home page: hero, trust strip, care types, 4 steps, trust & safety, CTA |
| `find-care.html` | Search box, working filters, sort and 4 caregiver cards |
| `caregiver-profile.html` | Caregiver profile: photo, stats, verification, reviews, booking card |
| `safety.html` | Verification process, safety habits, working FAQ accordion |
| `for-caregivers.html` | Caregiver landing page: benefits, 3 steps, quote, CTA |
| `about.html` | Our story, beliefs, approach, team, CTA |
| `sign-in.html` / `sign-up.html` | Two-panel auth pages with validation (prototype, no backend) |
| `get-the-app.html` | “Continue in the app” page: saved booking, store buttons, QR |
| `how-it-works.html` | Four alternating steps with photos and a CTA |
| `css/style.css` | All custom styling, with colours and sizes in `:root` tokens at the top |
| `js/main.js` | Find Care filtering, search and sorting (plain JavaScript) |
| `images/` | Logo and photos (cropped from the Figma exports) |

## How it is built
- **Bootstrap 5** (CDN) supplies the grid (`row`/`col-*`), the collapsing mobile menu and form basics.
- **Responsive:** 1920px design with 140px side margins that shrink on smaller screens; cards go 3 → 2 → 1 columns; the menu becomes a hamburger below 992px.
- Header and footer are identical on every page (copy them to new pages).

## Notes
- All 10 pages from the Figma design are built.
- Sign in/up only validate the form and redirect — connect a real backend later.
- Download buttons and the “Visit the help center” link point to `#` until real URLs exist.
