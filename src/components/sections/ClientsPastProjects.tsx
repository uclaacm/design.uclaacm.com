import type { ReactNode } from "react"
import { AuditArt, WebsiteArt } from "../common/ProjectArt"
import { LINKS } from "../../data/site"
import "../../styles/ClientsPastProjects.css"

interface Project {
    title: string
    client: string
    body: string
    art: ReactNode
    link?: { label: string; href: string }
}

const projects: Project[] = [
    {
        title: "Website redesign and development",
        client: "USAC Academic Affairs Commission",
        body: "We redesigned and built the AAC website from the ground up, with a new layout, a new color scheme, and a better experience throughout.",
        art: <WebsiteArt />,
    },
    {
        title: "UX audit and redesign",
        client: "Workup",
        body: "We audited the Workup platform end to end, then redesigned it to be easier and more engaging to use.",
        art: <AuditArt />,
    },
    {
        title: "Brand identity and styleguide",
        client: "ACM at UCLA",
        body: "Our longest-running client is home. We maintain the logomarks, wordmarks, colors, and type for ACM and each of its committees.",
        art: <img src="/images/New-visual-core.svg" width="445" height="445" loading="lazy" alt="" />,
        link: { label: "Browse the styleguide", href: LINKS.styleguide },
    },
]

function ClientsPastProjects() {
    return (
        <section className="section section--flush">
            <div className="container">
                <h2 className="section-title ink">Past projects</h2>
                <ul className="projects">
                    {projects.map(({ title, client, body, art, link }) => (
                        <li key={title} className="project">
                            <div className="frame"><div className="project__art">{art}</div></div>
                            <div className="project__text">
                                <p className="project__client">{client}</p>
                                <h3 className="project__title">{title}</h3>
                                <p className="project__body">{body}</p>
                                {link && <a className="text-link" href={link.href} target="_blank" rel="noopener noreferrer">{link.label}</a>}
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    )
}

export default ClientsPastProjects
