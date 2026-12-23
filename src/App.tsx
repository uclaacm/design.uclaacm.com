import { useEffect } from "react"
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom"
import Header from "./components/layout/Header"
import Footer from "./components/layout/Footer"
import HomePage from "./pages/HomePage"
import AboutPage from "./pages/AboutPage"
import EventsPage from "./pages/EventsPage"
import ClientsPage from "./pages/ClientsPage"
import ResourcesPage from "./pages/ResourcesPage"
import NotFoundPage from "./pages/NotFoundPage"

const PAGE_TITLES: Record<string, string> = {
    "/about": "About",
    "/events": "Events",
    "/clients": "Clients",
    "/resources": "Resources",
}

/** New page: start at the top. Link with a #hash: go to that section. */
function ScrollManager() {
    const { pathname, hash, key } = useLocation()
    useEffect(() => {
        const target = hash && document.getElementById(hash.slice(1))
        if (target) target.scrollIntoView()
        else window.scrollTo(0, 0)
    }, [pathname, hash, key])
    useEffect(() => {
        const page = PAGE_TITLES[pathname]
        document.title = page ? `${page} | ACM Design @ UCLA` : "ACM Design @ UCLA"
    }, [pathname])
    return null
}

function App() {
    return (
        <BrowserRouter>
            <ScrollManager />
            <Header />
            <main id="main">
                <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/about" element={<AboutPage />} />
                    <Route path="/events" element={<EventsPage />} />
                    <Route path="/clients" element={<ClientsPage />} />
                    <Route path="/resources" element={<ResourcesPage />} />
                    <Route path="*" element={<NotFoundPage />} />
                </Routes>
            </main>
            <Footer />
        </BrowserRouter>
    )
}

export default App
