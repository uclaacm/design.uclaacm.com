# design.uclaacm.com

The website for [ACM Design at UCLA](https://www.instagram.com/ucladesign), built with Vite, React, and TypeScript.

## Run it

```bash
npm install
npm run dev
```

`npm run build` type-checks and builds to `dist/`. `npm run lint` runs ESLint.

## Deploy

Every push to `main` builds the site and publishes it to GitHub Pages (`.github/workflows/deploy.yml`).

This needs a one-time setup by an admin of this repo:

1. In this repo's Settings > Pages, set **Source** to **GitHub Actions**. Run the "Deploy to GitHub Pages" workflow and check that it succeeds.
2. The domain still belongs to the old [Styleguide](https://github.com/uclaacm/Styleguide) repo. In that repo's Settings > Pages, remove the custom domain.
3. Right after, back in this repo's Settings > Pages, set the custom domain to `design.uclaacm.com`, and turn on **Enforce HTTPS** once it's available.

DNS already points at GitHub Pages, so it doesn't need to change. When you add a page, add its path to `src/data/pages.ts` so it can be opened directly.

## Contact form

The form on the Clients page sends through [FormSubmit](https://formsubmit.co) to the address in `site.ts`. FormSubmit has to be activated once for each web address and inbox: the first message from a new one sends an activation link to the inbox instead.

## Edit text in the browser

Run `npm run dev`, open the site, and press **Edit text** in the bottom left corner. Click any text, type, and press Enter. It saves straight to the file in `src`, so commit it like any other change. Esc cancels, and **Undo** reverts the last save.

Hold ⌘ (or Ctrl) to click links and buttons normally while editing. Dates and other text put together in code can't be edited this way. The editor isn't part of the production build.

## Update the content

Most changes only touch a file in `src/data`:

| To change | Edit |
| --- | --- |
| Events | `events.ts`. Events move from "Coming up" to "Past events" on their own once the date passes. |
| Board, officers, interns, alumni | `members.ts` |
| Projects Track on the homepage | `projectsTrack.ts`. The "Starting Week 1" banner hides itself once the start date passes. |
| Resource links | `resources.ts` |
| Styleguide colors and logo files | `styleguide.ts` |
| Email, Discord, and social links | `site.ts` |

**Add a headshot:** save a 640 x 800 WebP in `public/images/headshots` and set `photo` on that person in `members.ts`. Until then, the site shows their initials.

**Add an event poster:** save a 4:5 WebP in `public/images/Events` and point the event's `src` at it.

## Contact form

The form on the Clients page emails submissions to `EMAIL` in `src/data/site.ts` through [FormSubmit](https://formsubmit.co), which has no account or API key. The first submission from a site address sends an activation email to that inbox instead of the message. Click **Activate Form** in it, then send a test. Activating it on localhost may not cover the live site, so send a test there after deploying, and again if you change `EMAIL` or the domain.

## Styles

**Update the styleguide:** it has its own header and sidebar, in `src/components/layout/StyleguideLayout.tsx`. the guidelines are in `src/pages/StyleguidePage.tsx`, and each committee has a page at `/styleguide/<committee>`. Logos and zips are in `public/assets`, at the same URLs as the old styleguide site so existing links keep working. If you replace a logo, update its zip in `public/assets/downloads` too.

Colors, type, and spacing are CSS variables at the top of `src/styles/global.css`, and follow the ACM styleguide at `/styleguide`.
