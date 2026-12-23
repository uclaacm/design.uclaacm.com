import { Link } from "react-router-dom"

function NotFoundPage() {
    return (
        <section className="intro">
            <div className="container intro__grid">
                <div className="intro__text">
                    <h1 className="page-title ink">Page not found</h1>
                    <Link to="/" className="btn btn--primary">Go home</Link>
                </div>
                <img className="intro__art" src="/images/Sleepy-Fox.svg" width="451" height="187" alt="The ACM Design fox, asleep" />
            </div>
        </section>
    )
}

export default NotFoundPage
