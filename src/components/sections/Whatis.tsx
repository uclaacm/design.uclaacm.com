import "../../styles/Whatis.css"

const work = [
    {
        image: "/images/New-visual-core.svg",
        title: "ACM's visual core",
        body: "We create and manage ACM at UCLA's visual identity, including the logos, wordmarks, motifs, banners, and complete visual identities of each committee.",
    },
    {
        image: "/images/Accessible-Design.svg",
        title: "Accessible design education",
        body: "We host a multitude of workshops and events to teach UI/UX design to the UCLA community— no prior experience required!",
    },
    {
        image: "/images/Client-Project.svg",
        title: "Client projects",
        body: "We work with startups, UCLA student organizations, and small businesses to create beautifully designed and scalable interfaces.",
    },
]

function Whatis() {
    return (
        <section className="section">
            <div className="container">
                <div className="whatis__top">
                    <div className="whatis__intro">
                        <h2 className="section-title">
                            <span className="ink">What is</span> <span className="orange">ACM Design?</span>
                        </h2>
                        <p className="lead">
                            Our mission is to make design education more accessible. We design, manage, and support the visual identity of ACM at UCLA, while also doing workshops to teach UI/UX to the UCLA community.
                        </p>
                    </div>
                    <div className="whatis__fox">
                        <img src="/images/Sleepy-Fox.svg" width="451" height="187" loading="lazy" alt="The ACM Design fox, fast asleep" />
                        <span className="whatis__z" aria-hidden="true">z</span>
                        <span className="whatis__z" aria-hidden="true">z</span>
                        <span className="whatis__z" aria-hidden="true">z</span>
                    </div>
                </div>

                <ul className="whatis__work">
                    {work.map(({ image, title, body }) => (
                        <li key={title} className="whatis__item rise">
                            <div className="frame">
                                <div className="whatis__picture">
                                    <img src={image} width="360" height="360" loading="lazy" alt="" />
                                </div>
                            </div>
                            <div>
                                <h3 className="whatis__title">{title}</h3>
                                <p className="whatis__body">{body}</p>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    )
}

export default Whatis
