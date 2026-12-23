# design.uclaacm.com

The website for [ACM Design at UCLA](https://www.instagram.com/ucladesign), built with Vite, React, and TypeScript.

## Run it

```bash
npm install
npm run dev
```

`npm run build` type-checks and builds to `dist/`. `npm run lint` runs ESLint.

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
