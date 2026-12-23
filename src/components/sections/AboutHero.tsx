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
                        <p className="about-motto">Form follows function.</p>
                        <p className="lead">
                            Our mission is to design, manage, and support the visual identity of ACM at
                            UCLA. We make the club’s branding, event banners, and everything in between,
                            and we teach UI/UX and front-end to the UCLA community along the way.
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
                    <img src="/images/photos/group.webp" width="2000" height="776" alt="ACM members gathered on the brick steps of a UCLA building" />
                </div>
            </div>
        </section>
    )
}

export default AboutHero
