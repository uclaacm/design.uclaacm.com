# design.uclaacm.com

The website for [ACM Design at UCLA](https://www.instagram.com/ucladesign), built with Vite, React, and TypeScript.

## Run it

```bash
npm install
npm run dev
```

`npm run build` type-checks and builds to `dist/`. `npm run lint` runs ESLint.

## Edit text in the browser

Run `npm run dev`, open the site, and press **Edit text** in the bottom left corner. Click any text, type, and press Enter. It saves straight to the file in `src`, so commit it like any other change. Esc cancels, and **Undo** reverts the last save.

Hold ⌘ (or Ctrl) to click links and buttons normally while editing. Dates and other text put together in code can't be edited this way. The editor isn't part of the production build.

## Update the content

Most changes only touch a file in `src/data`:

| To change | Edit |
| --- | --- |
| Events | `events.ts`. Events move from "Coming up" to "Past events" on their own once the date passes. |
| Board, officers, interns, alumni | `members.ts` |
| Workshop tracks | `tracks.ts` |
| Resource links | `resources.ts` |
| Email, Discord, and social links | `site.ts` |

**Add a headshot:** save a 640 x 800 WebP in `public/images/headshots` and set `photo` on that person in `members.ts`. Until then, the site shows their initials.

**Add an event poster:** save a 4:5 WebP in `public/images/Events` and point the event's `src` at it.

Colors, type, and spacing are CSS variables at the top of `src/styles/global.css`, and follow the [ACM styleguide](https://design.uclaacm.com/).
