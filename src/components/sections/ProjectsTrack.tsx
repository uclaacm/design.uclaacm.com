import { useEffect, useRef } from "react"
import { formatDate, today } from "../../data/events"
import { projectsTrack } from "../../data/projectsTrack"
import "../../styles/ProjectsTrack.css"

/** The wireframe, pen, and connector from the track's poster. */
function Phone() {
    return (
        <div className="ptrack__phone" aria-hidden="true">
            <svg viewBox="0 0 330 440" fill="none">
                <defs>
                    <linearGradient id="ptrack-case" x1="0" y1="1" x2="1" y2="0">
                        <stop stopColor="#ff6a1f" />
                        <stop offset="1" stopColor="#ffac30" />
                    </linearGradient>
                    <linearGradient id="ptrack-screen" x1="0" y1="0" x2="0" y2="1">
                        <stop stopColor="#ffffff" />
                        <stop offset="1" stopColor="#bfe5fb" />
                    </linearGradient>
                    <linearGradient id="ptrack-block" x1="0" y1="0" x2="0" y2="1">
                        <stop stopColor="#f6d5cd" />
                        <stop offset="1" stopColor="#f0e2b8" />
                    </linearGradient>
                </defs>
                <rect x="2" y="2" width="246" height="520" rx="42" fill="url(#ptrack-case)" stroke="#8f8a86" strokeWidth="3" />
                <path d="M16 48a30 30 0 0 1 30-30h18v4a14 14 0 0 0 14 14h94a14 14 0 0 0 14-14v-4h18a30 30 0 0 1 30 30v400H16Z" fill="url(#ptrack-screen)" />
                <rect x="38" y="56" width="174" height="66" rx="12" fill="url(#ptrack-block)" />
                <path d="M54 76h142M54 101h86" stroke="#fff" strokeWidth="13" strokeLinecap="round" />
                <rect x="40" y="146" width="170" height="170" rx="10" fill="url(#ptrack-block)" stroke="#fff" strokeWidth="6" />
                <path d="m43 149 164 164M207 149 43 313" stroke="#fff" strokeWidth="5" />
                <rect x="38" y="340" width="174" height="120" rx="12" fill="url(#ptrack-block)" />
                <path d="M54 364h142M54 389h104" stroke="#fff" strokeWidth="13" strokeLinecap="round" />
                <g className="ptrack__wire">
                    <path className="ptrack__wire-line" pathLength="1" d="M257 156h7a22 22 0 0 1 22 22v99a22 22 0 0 0 22 22h12" />
                    <path className="ptrack__wire-tip" d="m305 283 17 16-17 16" />
                    <circle cx="248" cy="156" r="9" />
                </g>
            </svg>
        </div>
    )
}

function ProjectsTrack() {
    const ref = useRef<HTMLDivElement>(null)
    const { name, summary, when, where, start } = projectsTrack

    // Put the poster together the first time it's seen.
    useEffect(() => {
        const panel = ref.current
        if (!panel) return
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (!entry.isIntersecting) return
                panel.classList.add("ptrack--seen")
                observer.disconnect()
            },
            { threshold: 0.3 }
        )
        observer.observe(panel)
        return () => observer.disconnect()
    }, [])

    return (
        <section className="section section--flush" id="projects-track">
            <div className="container">
                <div className="ptrack" ref={ref}>
                    <div className="ptrack__copy">
                        <h2 className="ptrack__title ink">{name}</h2>
                        <dl className="ptrack__facts">
                            <div>
                                <dt className="visually-hidden">When</dt>
                                <dd>{when}</dd>
                            </div>
                            <div>
                                <dt className="visually-hidden">Where</dt>
                                <dd>{where}</dd>
                            </div>
                        </dl>
                        {start >= today() && (
                            <div className="ptrack__start">
                                <svg className="ptrack__cursor" viewBox="0 0 55 58" aria-hidden="true">
                                    <path d="M4.6 5.3C4.3 4.1 5.6 3.2 6.6 3.7l42.1 22.8c1.1.6 1 2.1-.2 2.5L30 35a1.4 1.4 0 0 0-.8.6L18.8 52.1c-.6 1-2.2.8-2.5-.4Z" />
                                </svg>
                                <p className="ptrack__banner">Starting Week 1 ({formatDate(start)})!</p>
                            </div>
                        )}
                    </div>

                    <div className="ptrack__art">
                        <div className="ptrack__note">
                            <p>{summary}</p>
                            <svg className="ptrack__pen" viewBox="0 0 64 50" fill="none" aria-hidden="true">
                                <path d="M61 3 33 6C18 8 8 18 7 31l-4 5 10 11 6-3c14 2 27-4 33-17L61 3Z" fill="#fff" />
                                <path d="M61 3 32 26" />
                                <circle cx="29" cy="28" r="5" fill="currentColor" />
                            </svg>
                        </div>
                        <Phone />
                    </div>
                </div>
            </div>
        </section>
    )
}

export default ProjectsTrack
