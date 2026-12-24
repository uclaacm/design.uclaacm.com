import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { EMAIL, LINKS } from "../../data/site"
import "../../styles/Footer.css"

const socials = [
    { label: "Discord", href: LINKS.discord, icon: "/images/DiscordLogo.svg" },
    { label: "Instagram", href: LINKS.instagram, icon: "/images/InstagramLogo.svg" },
    { label: "Email", href: `mailto:${EMAIL}`, icon: "/images/EmailLogo.svg" },
]

/** Loops like the clouds and the floating shapes never end, so people need a way to stop them. */
function MotionToggle() {
    const [paused, setPaused] = useState(() => localStorage.getItem("motion") === "paused")

    useEffect(() => {
        document.documentElement.dataset.motion = paused ? "paused" : "on"
        localStorage.setItem("motion", paused ? "paused" : "on")
    }, [paused])

    return (
        <button type="button" className="footer__motion" onClick={() => setPaused(!paused)}>
            {paused ? "Play animations" : "Pause animations"}
        </button>
    )
}

function Footer() {
    return (
        <footer className="footer">
            <div className="container footer__content">
                <ul className="footer__socials">
                    {socials.map(({ label, href, icon }) => (
                        <li key={label}>
                            <a
                                href={href}
                                aria-label={label}
                                {...(href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
                            >
                                <img src={icon} width="36" height="36" alt="" />
                            </a>
                        </li>
                    ))}
                </ul>
                <a className="footer__email" href={`mailto:${EMAIL}`}>{EMAIL}</a>
                <ul className="footer__links">
                    <li><Link to="/events">Events</Link></li>
                    <li><Link to="/about">About</Link></li>
                    <li><Link to="/clients">Clients</Link></li>
                    <li><Link to="/resources">Resources</Link></li>
                    <li><Link to="/styleguide">Styleguide</Link></li>
                    <li><a href={LINKS.acm}>ACM at UCLA</a></li>
                    <li><MotionToggle /></li>
                </ul>
            </div>

            <div className="footer__scene" aria-hidden="true">
                <img src="/images/cloud1.svg" className="footer__cloud" alt="" />
                <img src="/images/cloud2.svg" className="footer__cloud footer__cloud--late" alt="" />
                <img src="/images/Mountains.svg" className="footer__mountains" width="776" height="276" loading="lazy" alt="" />
                <img src="/images/FooterForeground.svg" className="footer__land" width="1440" height="811" loading="lazy" alt="" />
            </div>
        </footer>
    )
}

export default Footer
