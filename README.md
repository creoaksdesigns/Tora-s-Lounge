# Tora's Lounge website (Next.js + TypeScript)

Three pages: Home, Menu and Reserve. Built with the Next.js App Router and TypeScript.

## Run it

You need Node.js 18.18 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck  # checks the TypeScript
npm run build      # production build
npm start          # serve the production build
```

## Where things are

| What | Where |
| --- | --- |
| Address, hours, WhatsApp number and link, map link | `lib/data.ts` (`SITE`) |
| Menu items and prices (samples for now) | `lib/data.ts` (`MENU`) |
| Social links | `lib/data.ts` (`SOCIALS`); the icons are in `components/Footer.tsx` |
| Home page | `app/page.tsx` |
| Menu page | `app/menu/page.tsx` |
| Reserve page and booking policy | `app/reserve/page.tsx` |
| Booking form (opens WhatsApp) | `components/ReserveForm.tsx` |
| Letter collage gallery (TORA'S / LOUNGE) | `components/Gallery.tsx` |
| Header, footer, mobile reserve bar, "open now" label | `components/` |
| Google Tag Manager | `app/layout.tsx` (`GoogleTagManager`) |
| Colours, fonts and all styling | `app/globals.css` (design tokens at the top, in `:root`) |
| Logo, photos | `public/assets/` (`logo-light.png` is the cream version used on the dark site) |
| Favicon | `app/icon.png`, `app/apple-icon.png`, `app/favicon.ico` |

## Still to fill in

- **WhatsApp number.** Set `whatsappNumber` in `lib/data.ts` (country code, no `+`). With it, the booking details arrive pre-filled in the chat. Without it, the form opens the chat link and copies the message.
- **Phone number.** Shown as "to be confirmed" on the Reserve page. Add it in `app/reserve/page.tsx` and the footer note in `components/Footer.tsx`.
- **Menu and prices.** `MENU` in `lib/data.ts` holds samples.
- **Events.** There is no events section yet.
- **Photos.** Some gallery photos show guests. Confirm the client is happy to have them online.
