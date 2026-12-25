import { useEffect, useState } from "react"
import { Link, NavLink, Outlet, useLocation } from "react-router-dom"
import { HeaderBar } from "./Header"
import { EMAIL } from "../../data/site"
import { committees, guideSections } from "../../data/styleguide"
import "../../styles/StyleguideLayout.css"

/** The guidelines section being read: the last one whose top has passed the upper third of the screen. */
function useCurrentSection() {
    const { pathname } = useLocation()
    const [current, setCurrent] = useState("")

    useEffect(() => {
        const update = () => {
            const passed = guideSections.filter(({ id }) => {
                const section = document.getElementById(id)
                return section && section.getBoundingClientRect().top < window.innerHeight / 3
            })
            setCurrent(passed.at(-1)?.id ?? "")
        }
        update()
        window.addEventListener("scroll", update, { passive: true })
        return () => window.removeEventListener("scroll", update)
    }, [pathname])

    return current
}

function GuideNav({ current, onNavigate }: { current: string; onNavigate?: () => void }) {
    return (
        <nav className="guide-nav" aria-label="Styleguide">
            <div>
                <p className="guide-nav__title">Guidelines</p>
                <ul>
                    {guideSections.map(({ id, label }) => (
                        <li key={id}>
                            <Link
                                className="guide-nav__link"
                                to={`/styleguide#${id}`}
                                aria-current={id === current ? "location" : undefined}
                                onClick={onNavigate}
                            >
                                {label}
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
            <div>
                <p className="guide-nav__title">Committees</p>
                <ul>
                    {committees.map(({ slug, name }) => (
                        <li key={slug}>
                            <NavLink className="guide-nav__link" to={`/styleguide/${slug}`} onClick={onNavigate}>
                                <img src={`/assets/logos/${slug}-logo.png`} width="22" height="22" alt="" />
                                {name}
                            </NavLink>
                        </li>
                    ))}
                </ul>
            </div>
        </nav>
    )
}

/** The styleguide works as its own small site: its own header, sidebar, and footer, with a way back. */
function StyleguideLayout() {
    const { pathname } = useLocation()
    const current = useCurrentSection()

    return (
        <>
            <HeaderBar home="/styleguide" homeLabel="ACM Design Styleguide home" section="Styleguide">
                {(close) => (
                    <>
                        <div className="guide-layout__menu"><GuideNav current={current} onNavigate={close} /></div>
                        <Link to="/" className="btn btn--secondary header__join" onClick={close}>Back to ACM Design</Link>
                    </>
                )}
            </HeaderBar>
            <div className="container guide-layout">
                <aside className="guide-layout__side"><GuideNav current={current} /></aside>
                <main id="main" className="guide-layout__main">
                    <div className="page" key={pathname}><Outlet /></div>
                </main>
            </div>
            <footer className="guide-footer">
                <div className="container guide-footer__row">
                    <p>Made by <Link className="text-link" to="/">ACM Design</Link></p>
                    <a className="text-link" href={`mailto:${EMAIL}`}>{EMAIL}</a>
                </div>
            </footer>
        </>
    )
}

export default StyleguideLayout
