function ClientsHero() {
    return (
        <section className="intro">
            <div className="container intro__grid">
                <div className="intro__text">
                    <h1 className="page-title ink">Work with Us</h1>
                    <p className="lead">
                        ACM Design partners with student organizations, campus departments, and local
                        nonprofits to deliver thoughtful, human-centered design work — from branding
                        and illustrations to full product experiences. Tell us about your project and
                        our team will be in touch.
                    </p>
                    <a href="#contact" className="btn btn--primary">Contact Us</a>
                </div>
                <img className="intro__art clients-art" src="/images/Client-Project.svg" width="360" height="360" alt="" />
            </div>
        </section>
    )
}

export default ClientsHero
