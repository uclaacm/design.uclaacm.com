import { useEffect, useRef } from "react"
import { tracks } from "../../data/tracks"
import "../../styles/Tracks.css"

function Tracks() {
    const ref = useRef<HTMLDivElement>(null)

    // Fill in the diamonds, one step after another, the first time they're seen.
    useEffect(() => {
        const panels = ref.current?.querySelectorAll(".track")
        if (!panels) return
        const observer = new IntersectionObserver(
            (entries) =>
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return
                    entry.target.classList.add("track--seen")
                    observer.unobserve(entry.target)
                }),
            { threshold: 0.35 }
        )
        panels.forEach((panel) => observer.observe(panel))
        return () => observer.disconnect()
    }, [])

    return (
        <section className="section section--flush" id="tracks">
            <div className="container">
                <div className="tracks__head">
                    <h2 className="section-title ink">Start from zero, finish with something real</h2>
                    <p className="lead">
                        Every fall we run two hands-on workshop series. Come to one session or all of
                        them. Just bring a laptop.
                    </p>
                </div>

                <div className="tracks__grid" ref={ref}>
                    {tracks.map((track) => (
                        <article key={track.id} className={`track track--${track.id}`}>
                            <header className="track__head">
                                <h3 className="track__name">{track.name}</h3>
                                <p>{track.tagline}</p>
                            </header>
                            <ol className="track__steps">
                                {track.steps.map((step, i) => (
                                    <li key={step.title} className="track__step" style={{ "--i": i } as React.CSSProperties}>
                                        <h4 className="track__step-title">{step.title}</h4>
                                        <p className="track__step-body">{step.summary}</p>
                                    </li>
                                ))}
                            </ol>
                            <p className="track__meta">
                                Fall 2026 met {track.when}, in {track.where}.
                            </p>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Tracks
