import { useState } from "react"
import { Link } from "react-router-dom"
import { useFloaters } from "./useFloaters"
import "../../styles/HeroSection.css"

/** Objects around the fox. Click one with an `alt` image to flip its state. */
const objects = [
    { id: "toggle-a", src: "/images/Button-On.svg", alt: "/images/Button-Off.svg" },
    { id: "toggle-b", src: "/images/Button-Off.svg", alt: "/images/Button-On.svg" },
    { id: "swatch-a", src: "/images/Pantone-Head.svg" },
    { id: "check-a", src: "/images/Unchecked-Box.svg", alt: "/images/Checked-Box.svg" },
    { id: "check-b", src: "/images/Checked-Box.svg", alt: "/images/Unchecked-Box.svg" },
    { id: "swatch-b", src: "/images/Pantone.svg" },
    { id: "slider", src: "/images/Scroll-Design.svg" },
]

function HeroSection() {
    const [flipped, setFlipped] = useState<ReadonlySet<string>>(new Set())

    const toggle = (id: string) =>
        setFlipped((prev) => {
            const next = new Set(prev)
            if (!next.delete(id)) next.add(id)
            return next
        })

    const { canvasRef, lassoRef, selected, handlers } = useFloaters(toggle)

    return (
        <section className="hero" ref={canvasRef} {...handlers}>
            <div className="container hero__copy">
                <h1 className="hero__title">
                    <span className="ink">Design education, for</span>{" "}
                    <span className="hero__word">
                        <span className="hero__word-reveal">
                            <span className="orange">everyone.</span>
                            <span className="hero__box" aria-hidden="true" />
                        </span>
                        <span className="hero__cursor" aria-hidden="true">
                            <img src="/images/Cursor.svg" alt="" draggable="false" />
                        </span>
                    </span>
                </h1>
                <p className="lead hero__lead">
                    We’re UCLA’s student design committee. We teach free UI/UX and front-end
                    workshops, and you don’t need any experience to join in.
                </p>
                <div className="hero__actions">
                    <Link to="/#join" className="btn btn--primary">Join ACM Design</Link>
                    <Link to="/events" className="btn btn--secondary">See our workshops</Link>
                </div>
            </div>

            <div className="hero__stage">
                <img
                    src="/images/Hero-Fox-Bg.svg"
                    className="hero__fox"
                    width="684"
                    height="584"
                    alt="ACM Design’s fox mascot stretching, its tail drawn with pen tool handles"
                    draggable="false"
                />
                {objects.map(({ id, src, alt }) => (
                    <div
                        key={id}
                        data-float={id}
                        data-selected={selected.has(id)}
                        className={`float float--${id}`}
                        aria-hidden="true"
                    >
                        <div className="float__bob">
                            <img src={alt && flipped.has(id) ? alt : src} alt="" draggable="false" />
                        </div>
                    </div>
                ))}
            </div>

            <div className="hero__lasso" ref={lassoRef} hidden />
        </section>
    )
}

export default HeroSection
