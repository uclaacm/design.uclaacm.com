import type { PointerEvent } from "react"
import "../../styles/Whatis.css"

const PARALLAX = 12

const work = [
    {
        image: "/images/New-visual-core.svg",
        title: "ACM's visual core",
        body: "We create and manage ACM at UCLA's visual identity, including the logos, wordmarks, motifs, banners, and complete visual identities of each committee.",
    },
    {
        image: "/images/Accessible-Design.svg",
        title: "Accessible design education",
        body: "We host a multitude of workshops and events to teach UI/UX design to the UCLA community— no prior experience required!",
    },
    {
        image: "/images/Client-Project.svg",
        title: "Client projects",
        body: "We work with startups, UCLA student organizations, and small businesses to create beautifully designed and scalable interfaces.",
    },
]

/** Shift the picture against the pointer for a little depth. */
function tilt(e: PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const box = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - box.left) / box.width - 0.5
    const y = (e.clientY - box.top) / box.height - 0.5
    const img = e.currentTarget.querySelector("img")!
    img.style.transform = `scale(1.1) translate(${-x * PARALLAX * 2}px, ${-y * PARALLAX * 2}px)`
}

function untilt(e: PointerEvent<HTMLDivElement>) {
    e.currentTarget.querySelector("img")!.style.transform = ""
}

function Whatis() {
    return (
        <section className="section">
            <div className="container">
                <div className="whatis__top">
                    <div className="whatis__intro">
                        <h2 className="section-title">
                            <span className="ink">What is</span> <span className="orange">ACM Design?</span>
                        </h2>
                        <p className="lead">
                            Our mission is to design, manage, and support the visual identity of ACM at
                            UCLA. We create the club's branding, event banners, and more elements,
                            while also doing workshops to teach UI/UX to the UCLA community.
                        </p>
                    </div>
                    <div className="whatis__fox">
                        <img src="/images/Sleepy-Fox.svg" width="451" height="187" loading="lazy" alt="The ACM Design fox, fast asleep" />
                        <span className="whatis__z" aria-hidden="true">z</span>
                        <span className="whatis__z" aria-hidden="true">z</span>
                        <span className="whatis__z" aria-hidden="true">z</span>
                    </div>
                </div>

                <ul className="whatis__work">
                    {work.map(({ image, title, body }) => (
                        <li key={title} className="whatis__item rise">
                            <div className="frame" onPointerMove={tilt} onPointerLeave={untilt}>
                                <div className="whatis__picture">
                                    <img src={image} width="360" height="360" loading="lazy" alt="" />
                                </div>
                            </div>
                            <div>
                                <h3 className="whatis__title">{title}</h3>
                                <p className="whatis__body">{body}</p>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    )
}

export default Whatis
