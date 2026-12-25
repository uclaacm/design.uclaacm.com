import { useEffect, useRef, useState } from "react"
import type { PointerEvent as ReactPointerEvent } from "react"

const REPEL_RADIUS = 170
const REPEL_STRENGTH = 30
const STIFFNESS = 0.09
const DAMPING = 0.78
const CLICK_SLOP = 5

interface Floater {
    el: HTMLElement
    /** Resting center, relative to the canvas. */
    cx: number
    cy: number
    /** Where the user dragged it, relative to rest. */
    dragX: number
    dragY: number
    /** Current offset and velocity. */
    x: number
    y: number
    vx: number
    vy: number
}

interface Gesture {
    kind: "drag" | "lasso"
    id: string | null
    startX: number
    startY: number
    moved: boolean
    /** Drag offsets when the gesture began, for every item being moved. */
    origins: Map<string, { x: number; y: number }>
}

/**
 * Makes the hero behave like a design canvas: objects shy away from the
 * pointer, can be selected, dragged, and lassoed. Positions are written
 * straight to the DOM so moving the mouse never re-renders React.
 */
export function useFloaters(onToggle: (id: string) => void) {
    const canvasRef = useRef<HTMLElement>(null)
    const lassoRef = useRef<HTMLDivElement>(null)
    const floaters = useRef(new Map<string, Floater>())
    const gesture = useRef<Gesture | null>(null)
    const pointer = useRef<{ x: number; y: number } | null>(null)
    const wake = useRef<() => void>(() => {})
    const [selected, setSelected] = useState<ReadonlySet<string>>(new Set())

    useEffect(() => {
        const canvas = canvasRef.current
        if (!canvas) return
        const items = floaters.current
        const canRepel = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)")
        let frame = 0

        const measure = () => {
            const box = canvas.getBoundingClientRect()
            canvas.querySelectorAll<HTMLElement>("[data-float]").forEach((el) => {
                const id = el.dataset.float!
                const prev = items.get(id)
                const r = el.getBoundingClientRect()
                items.set(id, {
                    dragX: 0, dragY: 0, x: 0, y: 0, vx: 0, vy: 0,
                    ...prev,
                    el,
                    cx: r.left + r.width / 2 - box.left - (prev?.x ?? 0),
                    cy: r.top + r.height / 2 - box.top - (prev?.y ?? 0),
                })
            })
        }

        const tick = () => {
            let moving = false
            const p = canRepel.matches && !gesture.current ? pointer.current : null
            items.forEach((f, id) => {
                const held = gesture.current?.origins.has(id)
                if (held) {
                    f.x = f.dragX
                    f.y = f.dragY
                    f.vx = f.vy = 0
                } else {
                    let tx = f.dragX
                    let ty = f.dragY
                    if (p) {
                        const dx = f.cx + f.dragX - p.x
                        const dy = f.cy + f.dragY - p.y
                        const dist = Math.hypot(dx, dy)
                        if (dist > 0 && dist < REPEL_RADIUS) {
                            const push = (1 - dist / REPEL_RADIUS) * REPEL_STRENGTH
                            tx += (dx / dist) * push
                            ty += (dy / dist) * push
                        }
                    }
                    f.vx = (f.vx + (tx - f.x) * STIFFNESS) * DAMPING
                    f.vy = (f.vy + (ty - f.y) * STIFFNESS) * DAMPING
                    f.x += f.vx
                    f.y += f.vy
                    if (Math.abs(f.vx) + Math.abs(f.vy) + Math.abs(tx - f.x) + Math.abs(ty - f.y) > 0.05) moving = true
                }
                f.el.style.transform = `translate(${f.x.toFixed(2)}px, ${f.y.toFixed(2)}px)`
            })
            frame = moving || gesture.current ? requestAnimationFrame(tick) : 0
        }

        wake.current = () => {
            if (!frame) frame = requestAnimationFrame(tick)
        }

        measure()
        // Watch the children too: resizing "everyone." moves the stage down.
        const observer = new ResizeObserver(measure)
        observer.observe(canvas)
        for (const child of canvas.children) observer.observe(child)
        return () => {
            observer.disconnect()
            cancelAnimationFrame(frame)
        }
    }, [])

    const toCanvas = (e: ReactPointerEvent) => {
        const box = canvasRef.current!.getBoundingClientRect()
        return { x: e.clientX - box.left, y: e.clientY - box.top }
    }

    const drawLasso = (g: Gesture | null, x = 0, y = 0) => {
        const el = lassoRef.current
        if (!el) return
        el.hidden = !g
        if (!g) return
        el.style.transform = `translate(${Math.min(g.startX, x)}px, ${Math.min(g.startY, y)}px)`
        el.style.width = `${Math.abs(x - g.startX)}px`
        el.style.height = `${Math.abs(y - g.startY)}px`
    }

    const onPointerDown = (e: ReactPointerEvent<HTMLElement>) => {
        if (e.button !== 0 || gesture.current) return
        const target = e.target as HTMLElement
        if (target.closest("a, button, h1, [data-handle]")) return
        const id = target.closest<HTMLElement>("[data-float]")?.dataset.float ?? null

        // On touch, a swipe that starts on an object should still scroll the page.
        if (e.pointerType === "touch") {
            if (!id) setSelected(new Set())
            return
        }

        const { x, y } = toCanvas(e)
        const origins: Gesture["origins"] = new Map()
        if (id) {
            const group = selected.has(id) ? selected : new Set([id])
            group.forEach((member) => {
                const f = floaters.current.get(member)
                if (!f) return
                f.dragX = f.x
                f.dragY = f.y
                origins.set(member, { x: f.x, y: f.y })
            })
            setSelected(group)
        } else {
            setSelected(new Set())
        }
        gesture.current = { kind: id ? "drag" : "lasso", id, startX: x, startY: y, moved: false, origins }
        e.currentTarget.setPointerCapture(e.pointerId)
        e.currentTarget.dataset.busy = ""
        wake.current()
    }

    const onPointerMove = (e: ReactPointerEvent<HTMLElement>) => {
        if (e.pointerType === "touch") return
        const p = toCanvas(e)
        pointer.current = p
        const g = gesture.current
        if (g) {
            const dx = p.x - g.startX
            const dy = p.y - g.startY
            if (!g.moved && Math.hypot(dx, dy) < CLICK_SLOP) return
            g.moved = true
            if (g.kind === "lasso") {
                drawLasso(g, p.x, p.y)
            } else {
                g.origins.forEach((origin, id) => {
                    const f = floaters.current.get(id)!
                    f.dragX = origin.x + dx
                    f.dragY = origin.y + dy
                })
            }
        }
        wake.current()
    }

    const onPointerUp = (e: ReactPointerEvent<HTMLElement>) => {
        const g = gesture.current
        if (!g) return
        gesture.current = null
        delete e.currentTarget.dataset.busy
        drawLasso(null)
        wake.current()
        if (g.kind === "drag") {
            if (!g.moved && g.id) onToggle(g.id)
            return
        }
        if (!g.moved) return
        const { x, y } = toCanvas(e)
        const hits = [...floaters.current].filter(([, f]) => {
            const px = f.cx + f.x
            const py = f.cy + f.y
            const w = f.el.offsetWidth / 2
            const h = f.el.offsetHeight / 2
            return w > 0 &&
                px + w >= Math.min(g.startX, x) && px - w <= Math.max(g.startX, x) &&
                py + h >= Math.min(g.startY, y) && py - h <= Math.max(g.startY, y)
        })
        setSelected(new Set(hits.map(([id]) => id)))
    }

    const onPointerLeave = () => {
        pointer.current = null
        wake.current()
    }

    const onClick = (e: React.MouseEvent) => {
        // Mouse clicks are handled on pointerup; this is the tap path.
        if ((e.nativeEvent as PointerEvent).pointerType !== "touch") return
        const id = (e.target as HTMLElement).closest<HTMLElement>("[data-float]")?.dataset.float
        if (id) onToggle(id)
    }

    return {
        canvasRef,
        lassoRef,
        selected,
        handlers: { onPointerDown, onPointerMove, onPointerUp, onPointerCancel: onPointerUp, onPointerLeave, onClick },
    }
}
