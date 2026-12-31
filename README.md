# Sukhnoor & Sharan: Shagun invitation
Node 20.19+ required.

- Install: `npm install`. Develop: `npm run dev`. Build: `npm run build` (output in `dist/`).
- All wording, phones, links and the Maps URL (`mapsUrl`): `src/config/invitation.js`.
- Images: replace files in `public/assets/images/` (keep names or edit config).
- Music: put an MP3 in `public/assets/audio/`, set `music: 'assets/audio/music.mp3'`. iOS ignores the volume setting, so export the file quietly.
- Social preview: copy `.env.example` to `.env.production`, set `VITE_SITE_URL` to the live URL, rebuild. Image is `public/og-image.png`.
- GitHub Pages: push to `main`, set Settings > Pages > Source to GitHub Actions, add repository variable `SITE_URL`.
- Vercel: import the repo (preset Vite), add `VITE_SITE_URL`, deploy.
- `VITE_BASE` overrides the base path (default `./`).

## Verify before sharing
1. Gurbani, especially ਪ੍ਰਸ਼ਾਦਿ.
2. "invites / her grandson" (printed card: "invite / their").
3. Little Stars spellings, then set `confirmed: true`.
4. Exact Google Maps pin.
