import { committees } from "./styleguide"

/** Every page's path and title. The build also writes an HTML file for each one (dev/static-pages.ts). */
export const PAGE_TITLES: Record<string, string> = {
    "/": "ACM Design @ UCLA",
    "/about": "About | ACM Design @ UCLA",
    "/events": "Events | ACM Design @ UCLA",
    "/clients": "Clients | ACM Design @ UCLA",
    "/resources": "Resources | ACM Design @ UCLA",
    "/styleguide": "ACM at UCLA Styleguide",
    ...Object.fromEntries(
        committees.map(({ slug, name }) => [`/styleguide/${slug}`, `${name} | ACM at UCLA Styleguide`])
    ),
}
