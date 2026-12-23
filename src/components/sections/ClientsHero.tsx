function ClientsHero() {
    return (
        <section className="intro">
            <div className="container intro__grid">
                <div className="intro__text">
                    <h1 className="page-title ink">Work with us</h1>
                    <p className="lead">
                        We partner with student organizations, campus departments, startups, and local
                        nonprofits on thoughtful, human-centered design, from branding and
                        illustration to full product experiences.
                    </p>
                    <a href="#contact" className="btn btn--primary">Tell us about your project</a>
                </div>
                <img className="intro__art clients-art" src="/images/Client-Project.svg" width="360" height="360" alt="" />
            </div>
        </section>
    )
}

export default ClientsHero
