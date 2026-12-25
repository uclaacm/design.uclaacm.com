import { useEffect } from "react"
import { BrowserRouter, Navigate, Outlet, Routes, Route, useLocation, useParams } from "react-router-dom"
import Header from "./components/layout/Header"
import Footer from "./components/layout/Footer"
import StyleguideLayout from "./components/layout/StyleguideLayout"
import HomePage from "./pages/HomePage"
import AboutPage from "./pages/AboutPage"
import EventsPage from "./pages/EventsPage"
import ClientsPage from "./pages/ClientsPage"
import ResourcesPage from "./pages/ResourcesPage"
import StyleguidePage from "./pages/StyleguidePage"
import CommitteeStylePage from "./pages/CommitteeStylePage"
import NotFoundPage from "./pages/NotFoundPage"
import { PAGE_TITLES } from "./data/pages"

/** New page: start at the top. Link with a #hash: go to that section. */
function ScrollManager() {
    const { pathname, hash, key } = useLocation()
    useEffect(() => {
        const target = hash && document.getElementById(hash.slice(1))
        if (target) target.scrollIntoView()
        else window.scrollTo(0, 0)
    }, [pathname, hash, key])
    useEffect(() => {
        document.title = PAGE_TITLES[pathname.replace(/(.)\/$/, "$1")] ?? "ACM Design @ UCLA"
    }, [pathname])
    return null
}

/** Dragging across a link to highlight it shouldn't also follow it. */
function useSelectableLinks() {
    useEffect(() => {
        let x = 0
        let y = 0
        const onDown = (e: PointerEvent) => {
            x = e.clientX
            y = e.clientY
        }
        const onClick = (e: MouseEvent) => {
            const dragged = e.detail > 0 && Math.hypot(e.clientX - x, e.clientY - y) > 4
            if (!dragged || !window.getSelection()?.toString()) return
            e.preventDefault()
            e.stopPropagation()
        }
        document.addEventListener("pointerdown", onDown, true)
        document.addEventListener("click", onClick, true)
        return () => {
            document.removeEventListener("pointerdown", onDown, true)
            document.removeEventListener("click", onClick, true)
        }
    }, [])
}

/** The styleguide used to be the whole site, with committees at /committees/:slug. */
function OldCommitteeLink() {
    const { slug } = useParams()
    return <Navigate to={`/styleguide/${slug}`} replace />
}

/** The main site's header and footer. The page is keyed by path, so each one fades in. */
function SiteLayout() {
    const { pathname } = useLocation()
    return (
        <>
            <Header />
            <main id="main">
                <div className="page" key={pathname}><Outlet /></div>
            </main>
            <Footer />
        </>
    )
}

function App() {
    useSelectableLinks()
    return (
        <BrowserRouter>
            <ScrollManager />
            <Routes>
                <Route element={<SiteLayout />}>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/about" element={<AboutPage />} />
                    <Route path="/events" element={<EventsPage />} />
                    <Route path="/clients" element={<ClientsPage />} />
                    <Route path="/resources" element={<ResourcesPage />} />
                    <Route path="*" element={<NotFoundPage />} />
                </Route>
                <Route path="/styleguide" element={<StyleguideLayout />}>
                    <Route index element={<StyleguidePage />} />
                    <Route path=":slug" element={<CommitteeStylePage />} />
                </Route>
                <Route path="/guidelines" element={<Navigate to="/styleguide" replace />} />
                <Route path="/committees" element={<Navigate to="/styleguide" replace />} />
                <Route path="/committees/:slug" element={<OldCommitteeLink />} />
            </Routes>
        </BrowserRouter>
    )
}

export default App
