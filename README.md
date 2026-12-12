# Saurabh Kashyap Photography

Luxury wedding photography & cinematography website built with **React + Vite + Tailwind CSS**, inspired by the editorial design system of `vintageritualswedding.com`.

## Integrated Instagram Accounts

- **@saurabh_kashyap_photography** (Stills, Portraits & Candid): https://www.instagram.com/saurabh_kashyap_photography?avpt=ODFzbGliNW90aGxy
- **@saurabhkashyapfilms** (Wedding Cinema & Reels): https://www.instagram.com/saurabhkashyapfilms?dmpr=anE3MmlscmNvZ2lp

## Replacing Sample Photos with Your Exact Instagram Photos

Because Instagram profiles require authenticated access and Instagram CDN links expire periodically, the site ships with local editorial wedding imagery inside `public/images/`. You can plug in your exact Instagram photos in two ways:

1. **In the UI (Instant Preview):** Click **"Add Photo / Link IG Post"** inside the *Follow Our Instagram Journal* section to upload photos from your device or paste an Instagram post/reel permalink (`https://www.instagram.com/p/.../`) for official Instagram embed rendering.
2. **Permanently in Code:** Save your downloaded photos into `public/images/` and update the `image` / `instagramPostUrl` fields in `src/data/studioData.js` (also update `STUDIO_INFO.phoneDisplay`, `phoneHref`, `whatsappNumber`, and `email`).

## Development

```bash
npm install
npm run dev
npm run build
```
