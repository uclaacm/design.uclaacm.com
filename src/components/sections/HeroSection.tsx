import { useState } from "react"
import { useFloaters } from "./useFloaters"
import { useResizable } from "./useResizable"
import "../../styles/HeroSection.css"

/**
 * Objects around the fox. Each can be moved, resized and rotated.
 * Click one with an `alt` image to flip its state.
 */
const objects = [
    { id: "toggle-a", src: "/images/Button-On.svg", alt: "/images/Button-Off.svg" },
    { id: "toggle-b", src: "/images/Button-Off.svg", alt: "/images/Button-On.svg" },
    { id: "swatch-a", src: "/images/Pantone-Head.svg" },
    { id: "check-a", src: "/images/Unchecked-Box.svg", alt: "/images/Checked-Box.svg" },
    { id: "check-b", src: "/images/Checked-Box.svg", alt: "/images/Unchecked-Box.svg" },
    { id: "swatch-b", src: "/images/Pantone.svg" },
    { id: "slider", src: "/images/Scroll-Design.svg" },
]

const corners = ["tl", "tr", "bl", "br"]

function HeroSection() {
    const [flipped, setFlipped] = useState<ReadonlySet<string>>(new Set())

    const toggle = (id: string) =>
        setFlipped((prev) => {
            const next = new Set(prev)
            if (!next.delete(id)) next.add(id)
            return next
        })

    const { wordRef, handleProps, sliderProps } = useResizable()
    const { canvasRef, lassoRef, selected, handlers } = useFloaters(toggle)

    return (
        <section className="hero" ref={canvasRef} {...handlers}>
            <div className="container hero__copy">
                {/* Named by its two phrases, so the resize handle isn't read as part of the heading. */}
                <h1 className="hero__title" aria-labelledby="hero-line hero-word">
                    <span className="hero__line"><span className="ink" id="hero-line">Design education, for</span></span>
                    <span className="hero__word" ref={wordRef}>
                        <span className="hero__word-reveal">
                            <span className="orange" id="hero-word">everyone.</span>
                            <span className="hero__box">
                                <span className="hero__handle hero__handle--tl" {...handleProps(-1, -1)} />
                                <span className="hero__handle hero__handle--tr" {...handleProps(1, -1)} />
                                <span className="hero__handle hero__handle--bl" {...handleProps(-1, 1)} />
                                <span className="hero__handle hero__handle--br" {...handleProps(1, 1)} {...sliderProps} />
                            </span>
                        </span>
                        <span className="hero__cursor" aria-hidden="true">
                            <img src="/images/Cursor.svg" alt="" draggable="false" />
                        </span>
                    </span>
                </h1>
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
                            <div className="float__art" data-art>
                                <img key={String(flipped.has(id))} src={alt && flipped.has(id) ? alt : src} alt="" draggable="false" />
                            </div>
                            <div className="float__box" data-box>
                                <span className="float__rotate" data-transform="rotate" />
                                {corners.map((corner) => (
                                    <span key={corner} className={`hero__handle hero__handle--${corner}`} data-transform={corner} />
                                ))}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="hero__lasso" ref={lassoRef} hidden />
        </section>
    )
}

export default HeroSection
