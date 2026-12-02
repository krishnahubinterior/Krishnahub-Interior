# Krishnahub Interior

A responsive interior design studio website built with React, Vite, and an Express/MongoDB API. Sample photography and portfolio concepts are clearly identified as illustrative. No customer testimonials, contact details, project history, or business credentials have been invented.

## Requirements

- Node.js 20+
- MongoDB (local or hosted)
- npm

## Local setup

1. Install dependencies: `npm install`
2. Copy `.env.example` to `.env`.
3. Configure `MONGODB_URI`, `JWT_SECRET` (at least 32 characters), `ADMIN_EMAIL`, and `ADMIN_PASSWORD_HASH`.
4. Generate a bcrypt password hash:

   ```sh
   node --input-type=module -e "import bcrypt from 'bcryptjs'; console.log(await bcrypt.hash('choose-a-strong-password', 12))"
   ```

5. Start MongoDB, then run `npm run dev`. This starts both the Express API on port 3001 and the Vite website on port 5173. If the API cannot start because `.env` values are missing or MongoDB is unavailable, the combined command reports the API error and stops instead of leaving Vite to emit repeated proxy failures.
6. Open the Vite URL (normally `http://localhost:5173`). Studio sign-in is at `/admin`.

To run only the frontend while connecting to an API started separately, use `npm run dev:frontend` and start the API with `npm run server`.

The Vite development server proxies `/api` and `/uploads` to the Express API on port 3001. The included `netlify.toml` configures Netlify to build the Vite site, route API requests through a Netlify Function, and serve client-side routes such as `/admin`.

For Netlify, set `MONGODB_URI`, `JWT_SECRET`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD_HASH` in the site's environment variables, then redeploy. The MongoDB database must accept connections from Netlify. Netlify function storage is temporary, so use hosted image URLs in the content manager; uploaded files require a persistent object-storage integration.

## Features

- Responsive homepage, studio/about page, service catalog and detail pages, home-type solutions, filtered portfolio concepts, journal articles, consultation form, and admin sign-in.
- Scroll reveals and menu/accordion interactions respect reduced-motion preferences.
- Consultation submissions are validated in the browser and API, stored in MongoDB, and can include one JPG, PNG, or WebP reference image (maximum 5 MB).
- Admin can review enquiries, update statuses, configure the public estimator's per-square-foot range, manage verified business/contact settings, and create/edit/publish/delete projects, services, testimonials, journal posts, and walkthrough video entries.
- The announcement bar, contact links, social profiles, Google Maps embed, and WhatsApp button remain hidden or use neutral copy until the business supplies verified values in the admin settings.
- Studio content can use image URLs or upload JPG/PNG/WebP imagery (5 MB maximum). Uploaded assets are stored in the `uploads/` directory; production deployments need persistent storage or an object-storage adapter.
- Walkthrough entries support YouTube embeds and same-origin local MP4, WebM, or Ogg URLs. Video embeds and playback are only loaded after a visitor chooses a video.
- SMTP email notification is optional. When SMTP is not configured, enquiries are still stored and the form explicitly says notifications are not configured. If mail delivery fails, the saved enquiry is retained and a warning is returned.
- Estimator uses visibly labelled demo rates until an administrator saves business-confirmed rates. It is an indicative range, not a quotation.

## Environment variables

Required: `MONGODB_URI`, `JWT_SECRET`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD_HASH`.

Optional: `PORT`, `ALLOWED_ORIGINS`, `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASSWORD`, `NOTIFY_EMAIL`, and `MAIL_FROM`.

Set `ALLOWED_ORIGINS` to the exact frontend origin(s) in production. Keep `.env` and all credentials private. Configure production domain values in `public/robots.txt` and `public/sitemap.xml` before launch. The current example URLs are placeholders, not business location claims.

## Build

```sh
npm run build
npm run preview
```

MongoDB, SMTP delivery, real business identity/contact details, and genuine project media require the business configuration before production launch.
