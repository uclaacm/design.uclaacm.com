import { useEffect, useState } from "react"
import type { ReactNode } from "react"
import { Link, NavLink } from "react-router-dom"
import "../../styles/Header.css"

const navLinks = [
    { label: "Home", path: "/" },
    { label: "Events", path: "/events" },
    { label: "About", path: "/about" },
    { label: "Clients", path: "/clients" },
    { label: "Resources", path: "/resources" },
    { label: "Styleguide", path: "/styleguide" },
]

interface HeaderBarProps {
    home: string
    homeLabel: string
    /** Shown next to the logo, for a part of the site with its own header. */
    section?: string
    /** The nav, given a function that closes the mobile menu. */
    children: (close: () => void) => ReactNode
}

/** Logo, nav, and the menu that holds the nav on small screens. */
export function HeaderBar({ home, homeLabel, section, children }: HeaderBarProps) {
    const [open, setOpen] = useState(false)
    const close = () => setOpen(false)

    useEffect(() => {
        if (!open) return
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") setOpen(false)
        }
        window.addEventListener("keydown", onKey)
        return () => window.removeEventListener("keydown", onKey)
    }, [open])

    return (
        <header className="header" data-open={open}>
            <a className="header__skip" href="#main">Skip to content</a>
            <div className="container header__bar">
                <Link to={home} className="header__home" aria-label={homeLabel} onClick={close}>
                    <img src="/images/ACM-Design-Logo.png" width="169" height="36" alt="" />
                    {section && <span className="header__section">{section}</span>}
                </Link>

                <button
                    type="button"
                    className="header__toggle"
                    aria-expanded={open}
                    aria-controls="site-nav"
                    aria-label={open ? "Close menu" : "Open menu"}
                    onClick={() => setOpen(!open)}
                >
                    <span className="header__toggle-line" />
                    <span className="header__toggle-line" />
                </button>

                <div id="site-nav" className="header__nav">{children(close)}</div>
            </div>
            <div className="header__scrim" onClick={close} />
        </header>
    )
}

function Header() {
    return (
        <HeaderBar home="/" homeLabel="ACM Design home">
            {(close) => (
                <>
                    <nav aria-label="Main">
                        <ul className="header__list">
                            {navLinks.map(({ label, path }) => (
                                <li key={path}>
                                    <NavLink to={path} end className="header__link" onClick={close}>
                                        {label}
                                    </NavLink>
                                </li>
                            ))}
                        </ul>
                    </nav>
                    <Link to="/#join" className="btn btn--primary header__join" onClick={close}>
                        Join Us
                    </Link>
                </>
            )}
        </HeaderBar>
    )
}

export default Header
