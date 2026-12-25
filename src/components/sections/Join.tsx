import { Link } from "react-router-dom"
import { LINKS } from "../../data/site"
import "../../styles/Join.css"

function Join() {
    return (
        <section className="section section--flush" id="join">
            <div className="container">
                <div className="join">
                    <div className="join__intro">
                        <h2 className="section-title">
                            <span className="ink">Join</span> <span className="orange">Us</span>
                        </h2>
                        <img src="/images/Fox-Main.svg" className="join__fox" width="575" height="425" loading="lazy" alt="" />
                    </div>

                    <ul className="join__ways">
                        <li><a className="row-link" href={LINKS.discord} target="_blank" rel="noopener noreferrer">Join our Discord</a></li>
                        <li><Link className="row-link" to="/events">Come to an event</Link></li>
                        <li><a className="row-link" href={LINKS.internship} target="_blank" rel="noopener noreferrer">Apply for an internship</a></li>
                    </ul>
                </div>
            </div>
        </section>
    )
}

export default Join
