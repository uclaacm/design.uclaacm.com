import type { ReactNode } from "react"
import { Link } from "react-router-dom"
import "../../styles/ClientsPastProjects.css"

interface Project {
    title: string
    client: string
    body: string
    art: ReactNode
    link?: { label: string; to: string }
}

const projects: Project[] = [
    {
        title: "Website Redesign and Development",
        client: "USAC Academic Affairs Commission (AAC)",
        body: "A complete redesign and development of the USAC AAC website, including a new layout, color scheme, and overall user experience.",
        art: <img src="/images/projects/aac-website.webp" width="1549" height="1113" loading="lazy" alt="AAC website showing its internship page" />,
    },
    {
        title: "UX Audit & Redesign",
        client: "Workup",
        body: "A comprehensive UX audit and redesign of the Workup platform, improving user experience and engagement.",
        art: <img src="/images/projects/workup-audit.webp" width="1549" height="1113" loading="lazy" alt="Workup dashboard showing a weekly calendar of AI interviews" />,
    },
    {
        title: "Styleguide",
        client: "ACM at UCLA",
        body: "Logos, colors, and type for ACM and its committees.",
        art: <img src="/images/New-visual-core.svg" width="445" height="445" loading="lazy" alt="" />,
        link: { label: "See the styleguide", to: "/styleguide" },
    },
]

function ClientsPastProjects() {
    return (
        <section className="section section--flush">
            <div className="container">
                <h2 className="section-title ink">Past Projects</h2>
                <ul className="projects">
                    {projects.map(({ title, client, body, art, link }) => (
                        <li key={title} className="project">
                            <div className="frame rise"><div className="project__art">{art}</div></div>
                            <div className="project__text">
                                <p className="project__client">{client}</p>
                                <h3 className="project__title">{title}</h3>
                                <p className="project__body">{body}</p>
                                {link && <Link className="text-link" to={link.to}>{link.label}</Link>}
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    )
}

export default ClientsPastProjects
