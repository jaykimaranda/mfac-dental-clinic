# MFAC Dental Clinic: homepage

One-page site built from the **"MFAC Dental Clinic"** frame (desktop 1440 + mobile 390) in the Paper file **Dental Clinic**.

Plain HTML + CSS + a small vanilla JS file. No framework, no build step, no CDN scripts.

## Files
- `index.html`: the whole page
- `assets/css/styles.css`: styles. Brand colours sit at the top in `:root` (same values as the `--mfac-*` variables in Paper)
- `assets/js/main.js`: sticky header, active nav link, mobile Call/Chat/Book bar, FAQ accordion, scroll reveal, booking form
- `assets/fonts/`: Instrument Serif (normal + italic) and Inter, self-hosted woff2 (plus a tiny Inter subset for the ₱ sign)
- `assets/img/`: WebP images in 3 sizes each (hero, first-visit, dentist) + `favicon.svg`
- `vercel.json`: long cache for fonts/images, short cache for CSS/JS

## Run locally
Open `index.html` in a browser, or run `npx serve .` / `python -m http.server` in this folder.

## Still placeholder (from the design, confirm with the clinic)
- Address "2/F Example Building, 123 Tomas Morato Ave", phone +63 917 123 4567, email hello@mfacdental.ph
- Reviews are sample text (the design says to replace them with real Google reviews)
- Messenger, Facebook and "See all reviews on Google" links point to generic URLs
- FAQ answers 2–5 were written for the build (the design only had answer 1)
- Booking form: there is no backend yet. On submit it opens the patient's email app with the request addressed to the clinic email. Swap in a form service (Formspree, Web3Forms, etc.) when ready.
- Map is the stylised illustration from the design; it links to Google Maps.
