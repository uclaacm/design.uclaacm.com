import { useEffect, useState } from "react"
import { Link, NavLink } from "react-router-dom"
import "../../styles/Header.css"

const navLinks = [
    { label: "Home", path: "/" },
    { label: "Events", path: "/events" },
    { label: "About", path: "/about" },
    { label: "Clients", path: "/clients" },
    { label: "Resources", path: "/resources" },
]

function Header() {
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
                <Link to="/" className="header__home" onClick={close}>
                    <img src="/images/ACM-Design-Logo.png" width="169" height="36" alt="ACM Design home" />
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

                <nav id="site-nav" className="header__nav" aria-label="Main">
                    <ul className="header__list">
                        {navLinks.map(({ label, path }) => (
                            <li key={path}>
                                <NavLink to={path} end className="header__link" onClick={close}>
                                    {label}
                                </NavLink>
                            </li>
                        ))}
                    </ul>
                    <Link to="/#join" className="btn btn--primary header__join" onClick={close}>
                        Join us
                    </Link>
                </nav>
            </div>
            <div className="header__scrim" onClick={close} />
        </header>
    )
}

export default Header
