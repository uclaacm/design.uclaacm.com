import { useEffect, useRef, useState } from "react"
import "../../styles/PhotoCarousel.css"

export interface Slide {
    image: string
    alt: string
    title: string
    body?: string
    /** object-position, for photos whose subject isn't centered. */
    focus?: string
}

/** Index of the slide closest to the center of the track. */
const nearestIndex = (track: HTMLElement) => {
    const distances = Array.from(track.children, (slide) =>
        Math.abs(centerOf(track, slide as HTMLElement) - track.scrollLeft)
    )
    return distances.indexOf(Math.min(...distances))
}

/** Scroll offset that centers a slide in the track. */
const centerOf = (track: HTMLElement, slide: HTMLElement) =>
    slide.offsetLeft - (track.clientWidth - slide.offsetWidth) / 2

function PhotoCarousel({ slides, label, start = 0 }: { slides: Slide[]; label: string; start?: number }) {
    const count = slides.length
    const trackRef = useRef<HTMLUListElement>(null)
    /** Where an in-progress button scroll is headed, so quick clicks add up. */
    const targetRef = useRef<number | null>(null)
    const [current, setCurrent] = useState(start)
    const [loading, setLoading] = useState<"lazy" | "eager">("lazy")

    // The slides are rendered three times. The browser does the scrolling and snapping, and
    // whenever it comes to rest in an outer copy we jump to the same slide in the middle one.
    useEffect(() => {
        const track = trackRef.current
        if (!track) return
        const items = Array.from(track.children) as HTMLElement[]
        track.scrollLeft = centerOf(track, items[count + start])

        const observer = new IntersectionObserver(
            (entries) =>
                entries.forEach((entry) => {
                    if (entry.isIntersecting) setCurrent(items.indexOf(entry.target as HTMLElement) % count)
                }),
            { root: track, rootMargin: "0px -49% 0px -49%" }
        )
        items.forEach((slide) => observer.observe(slide))

        const settle = () => {
            const index = nearestIndex(track)
            // Jumping between copies also ends a scroll. Ignore it if a button scroll is still going.
            if (targetRef.current !== null && targetRef.current !== index) return
            targetRef.current = null
            const middle = count + (index % count)
            if (index !== middle) track.scrollLeft += items[middle].offsetLeft - items[index].offsetLeft
        }

        // Scrolling by hand takes over from a button scroll.
        const takeOver = () => {
            targetRef.current = null
        }
        const inputs = ["wheel", "touchstart", "keydown"] as const
        inputs.forEach((type) => track.addEventListener(type, takeOver, { passive: true }))

        // Older Safari has no scrollend, so wait for scroll events to stop instead.
        let timer: number | undefined
        const settleSoon = () => {
            clearTimeout(timer)
            timer = window.setTimeout(settle, 150)
        }
        const hasScrollEnd = "onscrollend" in window
        if (hasScrollEnd) track.addEventListener("scrollend", settle)
        else track.addEventListener("scroll", settleSoon, { passive: true })

        return () => {
            observer.disconnect()
            clearTimeout(timer)
            inputs.forEach((type) => track.removeEventListener(type, takeOver))
            track.removeEventListener("scrollend", settle)
            track.removeEventListener("scroll", settleSoon)
        }
    }, [start, count])

    /** Scrolls to a position among all three copies. */
    const goTo = (position: number) => {
        const track = trackRef.current
        if (!track) return
        const items = track.children as HTMLCollectionOf<HTMLElement>
        let target = position
        // Many quick clicks can outrun the copies before scrolling settles. Step back one set.
        if (target < 1 || target > count * 3 - 2) {
            const shift = target < 1 ? count : -count
            track.scrollLeft += Math.sign(shift) * (items[count].offsetLeft - items[0].offsetLeft)
            target += shift
        }
        targetRef.current = target
        const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches
        track.scrollTo({ left: centerOf(track, items[target]), behavior: reduce ? "auto" : "smooth" })
    }

    const position = () => targetRef.current ?? (trackRef.current ? nearestIndex(trackRef.current) : count + current)

    const step = (delta: number) => goTo(position() + delta)

    /** Goes to a slide by whichever direction is shorter. */
    const goToSlide = (index: number) => {
        const forward = (index - (position() % count) + count) % count
        step(forward > count / 2 ? forward - count : forward)
    }

    return (
        <div className="photos" role="group" aria-roledescription="carousel" aria-label={label}>
            <ul className="photos__track" ref={trackRef} tabIndex={0} aria-label={`${label}, scrollable`}>
                {[0, 1, 2].map((copy) =>
                    slides.map(({ image, alt, title, body, focus }, i) => (
                        <li
                            key={`${copy}-${image}`}
                            className="photos__slide"
                            // Every copy of the current slide is active, so the jump between copies is invisible.
                            data-active={i === current}
                            aria-hidden={copy !== 1 || undefined}
                            onClick={() => i !== current && goTo(copy * count + i)}
                        >
                            <figure>
                                <img
                                    src={image}
                                    alt={alt}
                                    // Once the carousel is on screen, load every copy so none is blank after a jump.
                                    loading={loading}
                                    onLoad={() => setLoading("eager")}
                                    decoding="sync"
                                    draggable="false"
                                    style={{ objectPosition: focus }}
                                />
                                <figcaption className="photos__caption">
                                    <h3 className="photos__title">{title}</h3>
                                    {body && <p>{body}</p>}
                                </figcaption>
                            </figure>
                        </li>
                    ))
                )}
            </ul>

            <div className="photos__controls">
                <button type="button" className="photos__arrow" aria-label="Previous photo" onClick={() => step(-1)}>
                    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="m15 5-7 7 7 7" /></svg>
                </button>
                <div className="photos__dots">
                    {slides.map(({ title }, i) => (
                        <button
                            key={title}
                            type="button"
                            className="photos__dot"
                            aria-label={`Go to ${title}`}
                            aria-current={i === current}
                            onClick={() => goToSlide(i)}
                        />
                    ))}
                </div>
                <button type="button" className="photos__arrow" aria-label="Next photo" onClick={() => step(1)}>
                    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="m9 5 7 7-7 7" /></svg>
                </button>
            </div>
        </div>
    )
}

export default PhotoCarousel
