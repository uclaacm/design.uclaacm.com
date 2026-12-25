import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from "node:fs"
import { join } from "node:path"
import type { Plugin } from "vite"
import { PAGE_TITLES } from "../src/data/pages"

/**
 * GitHub Pages only serves files that exist, so opening /about directly would be a 404.
 * Give every page its own copy of index.html, and use 404.html for everything else.
 */
export function staticPages(): Plugin {
    let outDir = "dist"
    return {
        name: "static-pages",
        apply: "build",
        configResolved(config) {
            outDir = join(config.root, config.build.outDir)
        },
        closeBundle() {
            const html = readFileSync(join(outDir, "index.html"), "utf8")
            for (const [path, title] of Object.entries(PAGE_TITLES)) {
                if (path === "/") continue
                mkdirSync(join(outDir, path), { recursive: true })
                const page = html
                    .replace(/<title>.*?<\/title>/, `<title>${title}</title>`)
                    .replace(/(property="og:title" content=")[^"]*/, `$1${title}`)
                writeFileSync(join(outDir, path, "index.html"), page)
            }
            copyFileSync(join(outDir, "index.html"), join(outDir, "404.html"))
        },
    }
}
