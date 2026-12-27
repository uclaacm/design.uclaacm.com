import { useEffect, useRef, useState } from "react"
import type { MouseEvent as ReactMouseEvent, PointerEvent as ReactPointerEvent } from "react"

const CLICK_SLOP = 5
const MIN_SCALE = 0.5
const MAX_SCALE = 3
/** Nothing shrinks below this many pixels, so it can always be grabbed again. */
const MIN_SIZE = 32
/** Holding Shift rotates in steps of this many degrees. */
const ROTATE_SNAP = 15
/** How quickly released objects settle. Critically damped, so there's no wobble. */
const SPRING = 20
/** Gap between an object and its selection box. */
const BOX_GAP = 6

const KEYS = ["x", "y", "scale", "rotate"] as const
type Pose = Record<(typeof KEYS)[number], number>

interface Floater {
    el: HTMLElement
    art: HTMLElement
    box: HTMLElement
    /** Where it is drawn now, how fast it's moving, and where it's headed. */
    now: Pose
    velocity: Pose
    target: Pose
}

type Handle = "tl" | "tr" | "bl" | "br" | "rotate"

interface Gesture {
    kind: "move" | "resize" | "rotate" | "lasso"
    pointerId: number
    id: string | null
    /** Pointer position when the gesture began, in viewport pixels. */
    startX: number
    startY: number
    moved: boolean
    /** Poses when the gesture began, for every object being changed. */
    origins: Map<string, Pose>
    /** Resize: from the fixed corner to the one being dragged. */
    diagonal: { x: number; y: number }
    /** Rotate: the pivot, the pointer's last angle around it, and the total turn. */
    center: { x: number; y: number }
    angle: number
    turn: number
}

const pose = (): Pose => ({ x: 0, y: 0, scale: 1, rotate: 0 })
const clamp = (n: number, min: number, max: number) => Math.max(min, Math.min(n, max))

const centerOf = (el: HTMLElement) => {
    const r = el.getBoundingClientRect()
    return { x: r.left + r.width / 2, y: r.top + r.height / 2 }
}

const degreesTo = (from: { x: number; y: number }, e: { clientX: number; clientY: number }) =>
    (Math.atan2(e.clientY - from.y, e.clientX - from.x) * 180) / Math.PI

const clampScale = (f: Floater, scale: number) => {
    const smallest = MIN_SIZE / Math.min(f.el.offsetWidth, f.el.offsetHeight)
    return clamp(scale, Math.min(1, Math.max(MIN_SCALE, smallest)), MAX_SCALE)
}

const draw = ({ el, art, box, now }: Floater) => {
    el.style.transform = `translate(${now.x.toFixed(2)}px, ${now.y.toFixed(2)}px) rotate(${now.rotate.toFixed(2)}deg)`
    // The box grows by its edges instead of scaling, so its lines and handles keep their size.
    art.style.transform = `scale(${now.scale.toFixed(4)})`
    box.style.inset = `calc(${((1 - now.scale) * 50).toFixed(3)}% - ${BOX_GAP}px)`
    // A quarter turn swaps which diagonal each corner resizes along.
    el.toggleAttribute("data-turned", Math.round(now.rotate / 90) % 2 !== 0)
}

/**
 * Makes the hero behave like a design canvas: objects can be selected, lassoed,
 * moved, resized from their corners, and rotated. Poses are written straight to
 * the DOM so dragging never re-renders React.
 */
export function useFloaters(onToggle: (id: string) => void) {
    const canvasRef = useRef<HTMLElement>(null)
    const lassoRef = useRef<HTMLDivElement>(null)
    const floaters = useRef(new Map<string, Floater>())
    const gesture = useRef<Gesture | null>(null)
    const frame = useRef(0)
    const topLayer = useRef(0)
    /** A touch gesture already handled the tap that its click event repeats. */
    const tapHandled = useRef(false)
    const [selected, setSelected] = useState<ReadonlySet<string>>(new Set())

    /** Glides every object that isn't being held to its target. */
    const settle = () => {
        cancelAnimationFrame(frame.current)
        const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches
        let last = performance.now()

        const tick = (time: number) => {
            const dt = clamp((time - last) / 1000, 0, 0.05)
            last = time
            let moving = false
            floaters.current.forEach((f, id) => {
                if (gesture.current?.origins.has(id)) return
                let resting = true
                for (const key of KEYS) {
                    const offset = f.now[key] - f.target[key]
                    const drive = f.velocity[key] + SPRING * offset
                    const decay = Math.exp(-SPRING * dt)
                    const next = (offset + drive * dt) * decay
                    f.velocity[key] = (f.velocity[key] - SPRING * drive * dt) * decay
                    f.now[key] = f.target[key] + next
                    const tiny = key === "scale" ? 0.001 : 0.05
                    if (Math.abs(next) > tiny || Math.abs(f.velocity[key]) > tiny * 10) resting = false
                }
                if (resting || still) {
                    f.now = { ...f.target }
                    f.velocity = { x: 0, y: 0, scale: 0, rotate: 0 }
                } else {
                    moving = true
                }
                draw(f)
            })
            frame.current = moving ? requestAnimationFrame(tick) : 0
        }
        frame.current = requestAnimationFrame(tick)
    }

    /** Pulls an object's center back onto the canvas if it was left outside. */
    const keepInside = (f: Floater) => {
        if (!f.el.offsetWidth || !canvasRef.current) return
        const canvas = canvasRef.current.getBoundingClientRect()
        const { x, y } = centerOf(f.el)
        const restX = x - f.now.x
        const restY = y - f.now.y
        const margin = 24
        f.target.x = clamp(f.target.x, canvas.left + margin - restX, canvas.right - margin - restX)
        f.target.y = clamp(f.target.y, canvas.top + margin - restY, canvas.bottom - margin - restY)
    }

    useEffect(() => {
        const canvas = canvasRef.current
        if (!canvas) return
        const items = floaters.current
        canvas.querySelectorAll<HTMLElement>("[data-float]").forEach((el) => {
            items.set(el.dataset.float!, {
                el,
                art: el.querySelector<HTMLElement>("[data-art]")!,
                box: el.querySelector<HTMLElement>("[data-box]")!,
                now: pose(),
                velocity: { x: 0, y: 0, scale: 0, rotate: 0 },
                target: pose(),
            })
        })
        const onResize = () => {
            items.forEach((f) => keepInside(f))
            settle()
        }
        window.addEventListener("resize", onResize)
        return () => {
            window.removeEventListener("resize", onResize)
            cancelAnimationFrame(frame.current)
            items.clear()
        }
    }, [])

    const drawLasso = (g: Gesture | null, x = 0, y = 0) => {
        const el = lassoRef.current
        const canvas = canvasRef.current
        if (!el || !canvas) return
        el.hidden = !g
        if (!g) return
        const { left, top } = canvas.getBoundingClientRect()
        el.style.transform = `translate(${Math.min(g.startX, x) - left}px, ${Math.min(g.startY, y) - top}px)`
        el.style.width = `${Math.abs(x - g.startX)}px`
        el.style.height = `${Math.abs(y - g.startY)}px`
    }

    const onPointerDown = (e: ReactPointerEvent<HTMLElement>) => {
        if (e.button !== 0 || gesture.current) return
        tapHandled.current = false
        const target = e.target as HTMLElement
        if (target.closest("a, button, h1")) return
        const el = target.closest<HTMLElement>("[data-float]")
        const id = el?.dataset.float ?? null
        const handleEl = target.closest<HTMLElement>("[data-transform]")
        const handle = handleEl?.dataset.transform as Handle | undefined

        // On touch, a swipe only moves an object that's already selected.
        // Anything else should still scroll the page.
        if (e.pointerType === "touch") {
            if (!id) setSelected(new Set())
            if (!id || !selected.has(id)) return
            tapHandled.current = true
        }

        const g: Gesture = {
            kind: !id ? "lasso" : !handle ? "move" : handle === "rotate" ? "rotate" : "resize",
            pointerId: e.pointerId,
            id,
            startX: e.clientX,
            startY: e.clientY,
            moved: false,
            origins: new Map(),
            diagonal: { x: 0, y: 0 },
            center: { x: 0, y: 0 },
            angle: 0,
            turn: 0,
        }

        const active = id ? floaters.current.get(id) : undefined
        if (id && active) {
            const group = selected.has(id) ? selected : new Set([id])
            group.forEach((member) => {
                const f = floaters.current.get(member)
                if (!f) return
                // Catch it wherever it is, even if it was still settling.
                f.target = { ...f.now }
                f.velocity = { x: 0, y: 0, scale: 0, rotate: 0 }
                g.origins.set(member, { ...f.now })
            })
            active.el.style.zIndex = String(++topLayer.current)
            setSelected(group)

            if (handle && handle !== "rotate") {
                const w = active.el.offsetWidth * active.now.scale * (handle.endsWith("r") ? 1 : -1)
                const h = active.el.offsetHeight * active.now.scale * (handle.startsWith("b") ? 1 : -1)
                const a = (active.now.rotate * Math.PI) / 180
                g.diagonal = { x: w * Math.cos(a) - h * Math.sin(a), y: w * Math.sin(a) + h * Math.cos(a) }
            } else if (handle) {
                g.center = centerOf(active.box)
                g.angle = degreesTo(g.center, e)
            }
        } else {
            setSelected(new Set())
        }

        gesture.current = g
        // Captured by what was pressed, so its cursor and double-clicks still apply.
        const holder = handleEl ?? el ?? e.currentTarget
        holder.setPointerCapture(e.pointerId)
        e.currentTarget.dataset.busy = ""
    }

    const onPointerMove = (e: ReactPointerEvent<HTMLElement>) => {
        const g = gesture.current
        if (!g || g.pointerId !== e.pointerId) return
        const dx = e.clientX - g.startX
        const dy = e.clientY - g.startY
        if (!g.moved && Math.hypot(dx, dy) < (g.kind === "move" || g.kind === "lasso" ? CLICK_SLOP : 1)) return
        g.moved = true

        if (g.kind === "lasso") {
            drawLasso(g, e.clientX, e.clientY)
            return
        }

        if (g.kind === "rotate") {
            // Add up small steps, so turning past 180° doesn't jump backwards.
            const angle = degreesTo(g.center, e)
            g.turn += ((((angle - g.angle + 180) % 360) + 360) % 360) - 180
            g.angle = angle
        }

        const { x: gx, y: gy } = g.diagonal
        const stretch = g.kind === "resize" ? 1 + (dx * gx + dy * gy) / (gx * gx + gy * gy) : 1

        g.origins.forEach((origin, id) => {
            const f = floaters.current.get(id)
            if (!f) return
            if (g.kind === "move") {
                f.now.x = origin.x + dx
                f.now.y = origin.y + dy
            } else if (g.kind === "rotate") {
                const turned = origin.rotate + g.turn
                f.now.rotate = e.shiftKey ? Math.round(turned / ROTATE_SNAP) * ROTATE_SNAP : turned
            } else {
                f.now.scale = clampScale(f, origin.scale * stretch)
                // The opposite corner stays put. Others in the selection grow in place.
                if (id === g.id) {
                    const grown = (f.now.scale / origin.scale - 1) / 2
                    f.now.x = origin.x + gx * grown
                    f.now.y = origin.y + gy * grown
                }
            }
            f.target = { ...f.now }
            draw(f)
        })
    }

    const onPointerUp = (e: ReactPointerEvent<HTMLElement>) => {
        const g = gesture.current
        if (!g || g.pointerId !== e.pointerId) return
        gesture.current = null
        delete e.currentTarget.dataset.busy
        drawLasso(null)

        if (g.kind !== "lasso") {
            if (!g.moved) {
                if (g.kind === "move" && g.id && e.type === "pointerup") onToggle(g.id)
            } else {
                g.origins.forEach((_, id) => {
                    const f = floaters.current.get(id)
                    if (f) keepInside(f)
                })
            }
            settle()
            return
        }

        if (!g.moved) return
        const hits = [...floaters.current].filter(([, f]) => {
            const r = f.art.getBoundingClientRect()
            return r.width > 0 &&
                r.right >= Math.min(g.startX, e.clientX) && r.left <= Math.max(g.startX, e.clientX) &&
                r.bottom >= Math.min(g.startY, e.clientY) && r.top <= Math.max(g.startY, e.clientY)
        })
        setSelected(new Set(hits.map(([id]) => id)))
    }

    const onClick = (e: ReactMouseEvent) => {
        // Presses that began a gesture are handled on pointerup; this is the first tap on touch.
        if ((e.nativeEvent as PointerEvent).pointerType !== "touch" || tapHandled.current) return
        const id = (e.target as HTMLElement).closest<HTMLElement>("[data-float]")?.dataset.float
        if (!id) return
        setSelected(new Set([id]))
        onToggle(id)
    }

    /** Double-click a corner for the original size, or the rotate handle to straighten. */
    const onDoubleClick = (e: ReactMouseEvent) => {
        const handle = (e.target as HTMLElement).closest<HTMLElement>("[data-transform]")?.dataset.transform
        if (!handle) return
        selected.forEach((id) => {
            const f = floaters.current.get(id)
            if (!f) return
            if (handle === "rotate") f.target.rotate = Math.round(f.now.rotate / 360) * 360
            else f.target.scale = 1
        })
        settle()
    }

    return {
        canvasRef,
        lassoRef,
        selected,
        handlers: { onPointerDown, onPointerMove, onPointerUp, onPointerCancel: onPointerUp, onClick, onDoubleClick },
    }
}
