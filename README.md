# Green Morning

Static React website for **Green Morning** — a grocery delivery brand where customers browse products on the web and complete ordering, item selection, and payment entirely through WhatsApp.

## Features

- Modern, mobile-friendly landing page
- Hero with WhatsApp chat preview
- Category and product cards with pre-filled WhatsApp messages
- Floating WhatsApp button on every page
- Static build — deploy anywhere (Netlify, Vercel, GitHub Pages, etc.)

## Setup

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Configure WhatsApp number

Edit `src/config.js` and set your business WhatsApp number:

```js
export const WHATSAPP_NUMBER = '919876543210' // country code + number, no + or spaces
```

## Build for production

```bash
npm run build
npm run preview
```

Output is in the `dist/` folder — upload it to any static host.

## Customize content

- **Products & categories:** `src/data/products.js`
- **WhatsApp messages:** `src/config.js`
- **Styles:** `src/index.css`
