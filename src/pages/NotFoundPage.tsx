import { Link } from "react-router-dom"

function NotFoundPage() {
    return (
        <section className="intro">
            <div className="container intro__grid">
                <div className="intro__text">
                    <h1 className="page-title ink">This page isn’t here</h1>
                    <p className="lead">The link may be old, or the address may have a typo.</p>
                    <Link to="/" className="btn btn--primary">Go to the home page</Link>
                </div>
                <img className="intro__art" src="/images/Sleepy-Fox.svg" width="451" height="187" alt="The ACM Design fox, asleep" />
            </div>
        </section>
    )
}

export default NotFoundPage
