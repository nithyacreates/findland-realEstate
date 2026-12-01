# Findland Realty – website

A static React (Vite) website for Findland Realty, Thrissur.
Two pages: **Home** (`/`) and **Listings** (`/listings`).

## Run it

```powershell
npm install
```

```powershell
npm run dev
```

## Build for hosting

```powershell
npm run build
```

Upload the `dist` folder to Netlify, Vercel or any static host.
(`public/_redirects` and `vercel.json` make `/listings` work on refresh.)

## Edit content

| What | File |
| --- | --- |
| Phone, email, address, hours, EmailJS keys | `src/data/site.js` → `contact` |
| Key numbers, services, client reviews | `src/data/site.js` |
| All listings and the 3 featured homes | `src/data/listings.js` |

All content is placeholder text – replace it with your real details.

## Add real photos

1. Put photos in `public/images/listings/` (e.g. `ollur.jpg`, landscape, ~1600px wide).
2. In `src/data/listings.js`, set that home's `image: '/images/listings/ollur.jpg'`.

Homes without a photo show a Kerala-home illustration instead.

## Contact form (EmailJS)

The form emails enquiries to you through [EmailJS](https://www.emailjs.com) (free plan: 200 emails a month).
Until it is set up, "Send message" opens the visitor's email app addressed to `contact.email`.

1. Sign up at emailjs.com.
2. **Email Services → Add New Service** → choose Gmail (or your provider) and connect the inbox
   that should receive enquiries. Copy the **Service ID**.
3. **Email Templates** → the site uses its own **Findland** template (kept separate from the portfolio one):
   - **Subject:** `{{title}}`
   - **Content:** shows `{{name}}`, `{{time}}` and `{{message}}` (message uses `white-space: pre-line`)
   - **From Name:** `Findland Realty website` · **Reply To:** `{{email}}`
   - Its **Template ID** is in the template's Settings tab.

   The form sends exactly these values: `title` ("Findland Realty – viewing request from …"),
   `name`, `email`, `time`, and `message` (the visitor's message followed by their email and phone).
4. **Account → General** → copy the **Public Key**.
5. Paste the three values into `src/data/site.js` → `contact.emailjs`, then rebuild.

The Public Key is meant to be public, so it is safe in the website code.
In EmailJS → Account → Security you can limit sending to your own domain.
