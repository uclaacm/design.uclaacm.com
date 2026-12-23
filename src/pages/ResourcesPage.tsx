import { resourceGroups } from "../data/resources"
import "../styles/ResourcesPage.css"

function ResourcesPage() {
    return (
        <>
            <section className="intro resources__intro">
                <div className="container intro__text">
                    <h1 className="page-title ink">Resources</h1>
                    <p className="lead">
                        Missed a workshop, or want to keep going after one? These are free places to
                        learn, plus everything you need to use ACM’s brand.
                    </p>
                </div>
            </section>
            <div className="container section section--flush resources">
                {resourceGroups.map(({ title, intro, items }) => (
                    <section key={title} className="resources__group">
                        <div className="resources__head">
                            <h2>{title}</h2>
                            <p>{intro}</p>
                        </div>
                        <ul>
                            {items.map(({ label, href, description }) => (
                                <li key={label}>
                                    <a className="resource" href={href} target="_blank" rel="noopener noreferrer">
                                        <span className="resource__label">{label}</span>
                                        <span className="resource__body">{description}</span>
                                    </a>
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
