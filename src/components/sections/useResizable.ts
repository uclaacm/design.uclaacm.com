import { useRef, useState } from "react"
import type { KeyboardEvent, PointerEvent } from "react"

const MIN = 0.5
const MAX = 2
const STEP = 0.05

interface Drag {
    pointerId: number
    startX: number
    startY: number
    startScale: number
    /** Half the word's width and its full height at scale 1. */
    halfWidth: number
    height: number
}

/**
 * Drag any corner of "everyone." to scale it, as in a design tool. The word is
 * centered with a fixed top edge, so the bottom corners track the pointer.
 * The size is written to the DOM while dragging and to state when it's done.
 */
export function useResizable() {
    const wordRef = useRef<HTMLSpanElement>(null)
    const scale = useRef(1)
    const drag = useRef<Drag | null>(null)
    const [percent, setPercent] = useState(100)

    const apply = (next: number) => {
        const word = wordRef.current
        if (!word) return
        // Never wider than the space the title has.
        const fit = (word.closest(".container")!.clientWidth / word.offsetWidth) * scale.current
        scale.current = Math.max(MIN, Math.min(next, MAX, Math.max(1, fit)))
        word.style.setProperty("--scale", scale.current.toFixed(3))
    }

    const commit = () => setPercent(Math.round(scale.current * 100))

    const handleProps = (sideX: 1 | -1, sideY: 1 | -1) => ({
        "data-handle": "",
        onPointerDown: (e: PointerEvent<HTMLElement>) => {
            const word = wordRef.current
            if (e.button !== 0 || drag.current || !word) return
            e.preventDefault()
            drag.current = {
                pointerId: e.pointerId,
                startX: e.clientX,
                startY: e.clientY,
                startScale: scale.current,
                halfWidth: word.offsetWidth / 2 / scale.current,
                height: word.offsetHeight / scale.current,
            }
            word.dataset.resizing = ""
            e.currentTarget.setPointerCapture(e.pointerId)
        },
        onPointerMove: (e: PointerEvent<HTMLElement>) => {
            const d = drag.current
            if (!d || d.pointerId !== e.pointerId) return
            const dx = (e.clientX - d.startX) * sideX
            const dy = (e.clientY - d.startY) * sideY
            // Project the drag onto the box's diagonal.
            apply(d.startScale + (dx * d.halfWidth + dy * d.height) / (d.halfWidth ** 2 + d.height ** 2))
        },
        onLostPointerCapture: () => {
            drag.current = null
            delete wordRef.current?.dataset.resizing
            commit()
        },
        onDoubleClick: () => {
            apply(1)
            commit()
        },
    })

    /** One corner is also a slider, so the word can be resized from the keyboard. */
    const sliderProps = {
        role: "slider",
        tabIndex: 0,
        "aria-label": "Resize “everyone.”",
        "aria-valuemin": MIN * 100,
        "aria-valuemax": MAX * 100,
        "aria-valuenow": percent,
        "aria-valuetext": `${percent}%`,
        onKeyDown: (e: KeyboardEvent) => {
            const next = {
                ArrowRight: scale.current + STEP,
                ArrowUp: scale.current + STEP,
                ArrowLeft: scale.current - STEP,
                ArrowDown: scale.current - STEP,
                Home: MIN,
                End: MAX,
            }[e.key]
            if (next === undefined) return
            e.preventDefault()
            apply(next)
            commit()
        },
    }

    return { wordRef, handleProps, sliderProps }
}
