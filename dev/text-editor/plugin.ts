import { readdirSync, readFileSync, writeFileSync } from "node:fs"
import { join, relative } from "node:path"
import type { IncomingMessage } from "node:http"
import type { Plugin } from "vite"
import ts from "typescript"

/**
 * Edit the site's text in the browser and save it to the source files.
 * `apply: "serve"` keeps all of this out of production builds.
 */
interface Match {
    file: string
    line: number
    start: number
    end: number
    kind: "jsx" | "attribute" | "string"
    preview: string
}

interface EditRequest {
    action: "find" | "save" | "undo"
    before?: string
    after?: string
    /** Which match to change, when the text appears more than once. */
    file?: string
    start?: number
}

const squash = (text: string) => text.replace(/\s+/g, " ").trim()

function sourceFiles(dir: string): string[] {
    return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
        const path = join(dir, entry.name)
        if (entry.isDirectory()) return sourceFiles(path)
        return /\.tsx?$/.test(entry.name) ? [path] : []
    })
}

/** Every piece of text in src whose whole value is `text`. */
function findText(root: string, text: string): Match[] {
    const wanted = squash(text)
    const matches: Match[] = []
    if (!wanted) return matches

    for (const path of sourceFiles(join(root, "src"))) {
        const code = readFileSync(path, "utf8")
        const source = ts.createSourceFile(path, code, ts.ScriptTarget.Latest, true, path.endsWith("x") ? ts.ScriptKind.TSX : ts.ScriptKind.TS)

        const visit = (node: ts.Node) => {
            let kind: Match["kind"] | undefined
            if (ts.isJsxText(node)) kind = "jsx"
            else if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) {
                const { parent } = node
                const notCopy =
                    ts.isImportDeclaration(parent) ||
                    ts.isLiteralTypeNode(parent) ||
                    ts.isElementAccessExpression(parent) ||
                    (ts.isPropertyAssignment(parent) && parent.name === node) ||
                    (ts.isJsxAttribute(parent) && /^(className|id|href|to|src|type|name|key)$/.test(parent.name.getText()))
                if (!notCopy) kind = ts.isJsxAttribute(parent) ? "attribute" : "string"
            }
            if (kind && squash((node as ts.LiteralLikeNode).text) === wanted) {
                const start = node.getStart(source, false)
                const line = source.getLineAndCharacterOfPosition(kind === "jsx" ? node.pos + node.getFullText().search(/\S/) : start).line
                matches.push({
                    file: relative(root, path),
                    line: line + 1,
                    start: kind === "jsx" ? node.pos : start,
                    end: node.end,
                    kind,
                    preview: squash(code.split("\n")[line]).slice(0, 90),
                })
            }
            ts.forEachChild(node, visit)
        }
        visit(source)
    }
    return matches
}

function encode(match: Match, original: string, text: string): string {
    if (match.kind === "string") return JSON.stringify(text)
    if (match.kind === "attribute") return /["&\\\n]/.test(text) ? `{${JSON.stringify(text)}}` : `"${text}"`
    // Keep the indentation around JSX text; quote anything JSX would misread.
    const lead = original.match(/^\s*/)![0]
    const trail = original.match(/\s*$/)![0]
    return lead + (/[{}<>&]/.test(text) ? `{${JSON.stringify(text)}}` : text) + trail
}

async function readBody(req: IncomingMessage): Promise<EditRequest> {
    let body = ""
    for await (const chunk of req) {
        body += chunk
        if (body.length > 100_000) throw new Error("That's too much text for one edit.")
    }
    return JSON.parse(body)
}

export function textEditor(): Plugin {
    let root = ""
    const history: { path: string; before: string; after: string }[] = []

    const handle = (edit: EditRequest) => {
        if (edit.action === "undo") {
            const last = history.at(-1)
            if (!last) return { error: "Nothing to undo." }
            if (readFileSync(last.path, "utf8") !== last.after) return { error: `${relative(root, last.path)} has changed since, so it can't be undone here.` }
            history.pop()
            writeFileSync(last.path, last.before)
            return { ok: true, file: relative(root, last.path) }
        }

        const matches = findText(root, edit.before ?? "")
        if (edit.action === "find") return { matches }

        const after = squash(edit.after ?? "")
        if (!after) return { error: "Text can't be empty. Delete it in the code instead." }
        const chosen = edit.file ? matches.filter((m) => m.file === edit.file && m.start === edit.start) : matches
        if (chosen.length === 0) return { error: "Couldn't find that text in src. It's probably put together in code." }
        if (chosen.length > 1) return { matches }

        const [match] = chosen
        const path = join(root, match.file)
        const code = readFileSync(path, "utf8")
        const next = code.slice(0, match.start) + encode(match, code.slice(match.start, match.end), after) + code.slice(match.end)
        writeFileSync(path, next)
        history.push({ path, before: code, after: next })
        return { ok: true, file: match.file, line: match.line }
    }

    return {
        name: "acm-text-editor",
        apply: "serve",
        configResolved(config) {
            root = config.root
        },
        configureServer(server) {
            server.middlewares.use("/__text-editor", async (req, res) => {
                const reply = (status: number, data: unknown) => {
                    res.statusCode = status
                    res.setHeader("Content-Type", "application/json")
                    res.end(JSON.stringify(data))
                }
                // This writes to disk, so only the page this server served may call it.
                const { origin, host } = req.headers
                const sameOrigin = origin !== undefined && URL.canParse(origin) && new URL(origin).host === host
                if (req.method !== "POST" || !sameOrigin || !req.headers["content-type"]?.startsWith("application/json")) {
                    return reply(403, { error: "Not allowed." })
                }
                try {
                    reply(200, handle(await readBody(req)))
                } catch (error) {
                    reply(400, { error: error instanceof Error ? error.message : "Something went wrong." })
                }
            })
        },
        transformIndexHtml: () => [{ tag: "script", attrs: { type: "module", src: "/dev/text-editor/client.ts" }, injectTo: "body" }],
    }
}
