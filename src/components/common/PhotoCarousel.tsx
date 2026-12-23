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

function PhotoCarousel({ slides, label, start = 0 }: { slides: Slide[]; label: string; start?: number }) {
    const trackRef = useRef<HTMLUListElement>(null)
    const [current, setCurrent] = useState(start)

    // The browser does the scrolling and snapping. We only watch which slide is centered.
    useEffect(() => {
        const track = trackRef.current
        if (!track) return
        const items = Array.from(track.children) as HTMLElement[]
        track.scrollLeft = items[start].offsetLeft - (track.clientWidth - items[start].offsetWidth) / 2
        const observer = new IntersectionObserver(
            (entries) =>
                entries.forEach((entry) => {
                    if (entry.isIntersecting) setCurrent(items.indexOf(entry.target as HTMLElement))
                }),
            { root: track, rootMargin: "0px -49% 0px -49%" }
        )
        items.forEach((slide) => observer.observe(slide))
        return () => observer.disconnect()
    }, [start])

    const goTo = (index: number) => {
        const track = trackRef.current
        const slide = track?.children[index] as HTMLElement | undefined
        if (!track || !slide) return
        const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches
        track.scrollTo({
            left: slide.offsetLeft - (track.clientWidth - slide.offsetWidth) / 2,
            behavior: reduce ? "auto" : "smooth",
        })
    }

    return (
        <div className="photos" role="group" aria-roledescription="carousel" aria-label={label}>
            <ul className="photos__track" ref={trackRef} tabIndex={0} aria-label={`${label}, scrollable`}>
                {slides.map(({ image, alt, title, body, focus }, i) => (
                    <li key={image} className="photos__slide" data-active={i === current} onClick={() => i !== current && goTo(i)}>
                        <figure>
                            <img src={image} alt={alt} loading="lazy" draggable="false" style={{ objectPosition: focus }} />
                            <figcaption className="photos__caption">
                                <h3 className="photos__title">{title}</h3>
                                {body && <p>{body}</p>}
                            </figcaption>
                        </figure>
                    </li>
                ))}
            </ul>

            <div className="photos__controls">
                <button type="button" className="photos__arrow" aria-label="Previous photo" disabled={current === 0} onClick={() => goTo(current - 1)}>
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
                            onClick={() => goTo(i)}
                        />
                    ))}
                </div>
                <button type="button" className="photos__arrow" aria-label="Next photo" disabled={current === slides.length - 1} onClick={() => goTo(current + 1)}>
                    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="m9 5 7 7-7 7" /></svg>
                </button>
            </div>
        </div>
    )
}

export default PhotoCarousel
