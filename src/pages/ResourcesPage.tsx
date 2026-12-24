import { Link } from "react-router-dom"
import { resourceGroups } from "../data/resources"
import "../styles/ResourcesPage.css"

function ResourcesPage() {
    return (
        <>
            <section className="intro resources__intro">
                <div className="container intro__text">
                    <h1 className="page-title ink">Resources</h1>
                </div>
            </section>
            <div className="container section section--flush resources">
                {resourceGroups.map(({ title, items }) => (
                    <section key={title} className="resources__group">
                        <h2 className="resources__title">{title}</h2>
                        <ul>
                            {items.map(({ label, href }) => (
                                <li key={label}>
                                    {href.startsWith("/") ? (
                                        <Link className="row-link" to={href}>{label}</Link>
                                    ) : (
                                        <a className="row-link" href={href} target="_blank" rel="noopener noreferrer">
                                            {label}
                                        </a>
                                    )}
                                </li>
                            ))}
                        </ul>
                    </section>
                ))}
            </div>
        </>
    )
}

export default ResourcesPage
