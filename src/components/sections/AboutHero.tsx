import "../../styles/AboutHero.css"

function AboutHero() {
    return (
        <section className="intro">
            <div className="container">
                <div className="intro__grid">
                    <div className="intro__text">
                        <h1 className="page-title">
                            <span className="ink">About</span> <span className="orange">ACM Design</span>
                        </h1>
                        <p className="about-motto">Form follows function</p>
                        <p className="lead">
                            Our mission is to design, manage, and support the visual identity of ACM at
                            UCLA. We create the club's branding, event banners, and more elements,
                            while also doing workshops to teach UI/UX to the UCLA community.
                        </p>
                    </div>
                    <div className="about-art intro__art">
                        <img src="/images/Fox-Computer.webp" width="1096" height="826" alt="The ACM Design fox drawing a beach scene on a desktop computer" />
                        <div className="about-art__cursor" aria-hidden="true">
                            <img src="/images/fox-cursor.svg" alt="" />
                        </div>
                    </div>
                </div>
                <div className="about-photo">
                    <img src="/images/photos/group.webp" width="2000" height="1307" alt="Fifteen ACM Design members in business attire in front of a carved stone archway at UCLA" />
                </div>
            </div>
        </section>
    )
}

export default AboutHero
