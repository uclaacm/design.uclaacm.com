/**
 * Browser half of the text editor (see plugin.ts). Click text, type, press Enter.
 *
 * While you type, the text node is swapped for an editable span. The original
 * node goes back before saving, so React never notices.
 */
interface Match {
    file: string
    line: number
    start: number
    preview: string
}

interface Reply {
    ok?: boolean
    error?: string
    file?: string
    line?: number
    matches?: Match[]
}

const host = document.createElement("div")
const ui = host.attachShadow({ mode: "open" })
ui.innerHTML = `
<style>
    :host { all: initial; }
    .bar {
        position: fixed; left: 16px; bottom: 16px; z-index: 2147483647;
        display: flex; flex-direction: column; align-items: flex-start; gap: 8px;
        max-width: min(420px, calc(100vw - 32px));
        font: 14px/1.4 "Open Sans", system-ui, sans-serif; color: #111;
    }
    .row { display: flex; gap: 6px; }
    button { font: 600 14px/1.2 Poppins, system-ui, sans-serif; min-height: 40px; padding: 8px 16px; border: 0; border-radius: 999px; background: #fff; color: #522d14; box-shadow: 0 0 0 1.5px #522d1455, 0 4px 14px #522d1433; cursor: pointer; }
    button:hover { background: #fff4e3; }
    button:focus-visible { outline: 2px solid #3b82f6; outline-offset: 2px; }
    #toggle[aria-pressed="true"] { background: #1955b3; color: #fff; }
    #note { padding: 10px 14px; border-radius: 12px; background: #fff; box-shadow: 0 0 0 1.5px #522d1433, 0 4px 14px #522d1433; }
    #note:empty, [hidden] { display: none; }
    #choices { display: grid; gap: 6px; }
    #choices button { border-radius: 12px; text-align: left; font: 13px/1.4 ui-monospace, monospace; overflow-wrap: anywhere; }
</style>
<div class="bar">
    <div id="choices"></div>
    <div id="note" role="status"></div>
    <div class="row">
        <button id="toggle" type="button" aria-pressed="false">Edit text</button>
        <button id="undo" type="button" hidden>Undo</button>
    </div>
</div>`

const style = document.createElement("style")
style.textContent = `
    [data-text-hover] { outline: 1.5px dashed #3b82f6 !important; outline-offset: 3px; }
    [data-text-editing] { outline: 2px solid #3b82f6; outline-offset: 3px; border-radius: 2px; cursor: text; user-select: text; -webkit-user-select: text; caret-color: #1955b3; }
`
document.head.append(style)
document.body.append(host)

const $ = <T extends HTMLElement>(id: string) => ui.getElementById(id) as T
const toggle = $<HTMLButtonElement>("toggle")
const undo = $<HTMLButtonElement>("undo")
const note = $("note")
const choices = $("choices")

const HELP = "Click any text to edit it. Enter saves, Esc cancels. Hold ⌘ or Ctrl to click links as usual."
let on = false
let editing: { node: Text; span: HTMLSpanElement; before: string } | null = null
let hovered: Element | null = null

async function send(body: object): Promise<Reply> {
    try {
        const res = await fetch("/__text-editor", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) })
        return await res.json()
    } catch {
        return { error: "Can't reach the dev server. Is npm run dev still going?" }
    }
}

function setOn(next: boolean) {
    if (!next) void finish(true)
    on = next
    sessionStorage.setItem("text-editor", on ? "on" : "")
    toggle.setAttribute("aria-pressed", String(on))
    toggle.textContent = on ? "Done editing" : "Edit text"
    undo.hidden = !on
    note.textContent = on ? HELP : ""
    choices.replaceChildren()
    hover(null)
}

function hover(el: Element | null) {
    if (el === hovered) return
    hovered?.removeAttribute("data-text-hover")
    hovered = el
    hovered?.setAttribute("data-text-hover", "")
}

/** The text under the pointer. Checks real glyph boxes, so blank space doesn't count. */
function textAt(x: number, y: number): Text | null {
    for (const el of document.elementsFromPoint(x, y)) {
        if (el === host) return null
        for (const node of el.childNodes) {
            if (!(node instanceof Text) || !node.data.trim()) continue
            const range = document.createRange()
            range.selectNodeContents(node)
            for (const r of range.getClientRects()) {
                if (x >= r.left - 2 && x <= r.right + 2 && y >= r.top - 2 && y <= r.bottom + 2) return node
            }
        }
    }
    return null
}

function start(node: Text) {
    hover(null)
    const span = document.createElement("span")
    span.contentEditable = "plaintext-only"
    span.dataset.textEditing = ""
    span.textContent = node.data
    editing = { node, span, before: node.data }
    node.replaceWith(span)
    span.focus()
    getSelection()?.selectAllChildren(span)
    choices.replaceChildren()
    note.textContent = HELP
}

async function finish(save: boolean) {
    if (!editing) return
    const { node, span, before } = editing
    editing = null
    const after = span.textContent ?? ""
    span.replaceWith(node)
    if (!save || after.trim() === before.trim()) return
    await apply(node, before, after)
}

async function apply(node: Text, before: string, after: string, match?: Match) {
    const reply = await send({ action: "save", before, after, file: match?.file, start: match?.start })
    choices.replaceChildren()
    if (reply.ok) {
        note.textContent = `Saved to ${reply.file}:${reply.line}`
    } else if (reply.matches) {
        note.textContent = "That text is in a few places. Which one should change?"
        choices.replaceChildren(
            ...reply.matches.map((m) => {
                const button = document.createElement("button")
                button.type = "button"
                button.textContent = `${m.file}:${m.line}  ${m.preview}`
                button.onclick = () => void apply(node, before, after, m)
                return button
            })
        )
    } else {
        note.textContent = reply.error ?? "That didn't save."
    }
}

toggle.onclick = () => setOn(!on)
undo.onclick = async () => {
    await finish(false)
    const reply = await send({ action: "undo" })
    note.textContent = reply.ok ? `Undid the last change in ${reply.file}` : (reply.error ?? "Couldn't undo.")
}

const ours = (e: Event) => e.composedPath().includes(host)
const passThrough = (e: MouseEvent) => !on || ours(e) || e.metaKey || e.ctrlKey

// Capture on window runs before React and the hero's drag code.
for (const type of ["pointerdown", "mousedown", "pointerup", "mouseup", "dblclick"] as const) {
    window.addEventListener(type, (e) => {
        if (passThrough(e)) return
        e.stopPropagation()
        // Let the caret move inside the text being edited; block everything else.
        if (!editing?.span.contains(e.target as Node) && type === "mousedown") e.preventDefault()
    }, true)
}

window.addEventListener("click", (e) => {
    if (passThrough(e)) return
    e.preventDefault()
    e.stopPropagation()
    if (editing?.span.contains(e.target as Node)) return
    const node = textAt(e.clientX, e.clientY)
    void finish(true)
    if (node?.isConnected) start(node)
}, true)

window.addEventListener("pointermove", (e) => {
    if (!on || editing || ours(e)) return hover(null)
    hover(textAt(e.clientX, e.clientY)?.parentElement ?? null)
}, true)

window.addEventListener("keydown", (e) => {
    if (!editing || ours(e)) return
    e.stopPropagation()
    if (e.isComposing) return
    if (e.key === "Enter" || e.key === "Escape") {
        e.preventDefault()
        void finish(e.key === "Enter")
    } else if (e.key === " " && editing.span.closest("button, a")) {
        // Space would press the button instead of typing.
        e.preventDefault()
        document.execCommand("insertText", false, " ")
    }
}, true)
window.addEventListener("keyup", (e) => {
    if (editing && !ours(e)) {
        e.stopPropagation()
        if (e.key === " ") e.preventDefault()
    }
}, true)

// An open <dialog> makes the rest of the page inert, so move in with it.
new MutationObserver(() => {
    const home = document.querySelector("dialog[open]") ?? document.body
    if (host.parentElement !== home) home.append(host)
}).observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ["open"] })

if (sessionStorage.getItem("text-editor")) setOn(true)
