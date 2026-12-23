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
                            <span className="ink">Come make things</span> <span className="orange">with us</span>
                        </h2>
                        <p className="lead">Every major and every skill level is welcome. Pick whichever feels easiest.</p>
                        <img src="/images/Fox-Main.svg" className="join__fox" width="575" height="425" loading="lazy" alt="" />
                    </div>

                    <ul className="join__ways">
                        <li>
                            <h3>Say hi on Discord</h3>
                            <p>Meet the team, ask questions, and hear about upcoming workshops.</p>
                            <a className="btn btn--primary" href={LINKS.discord} target="_blank" rel="noopener noreferrer">Join our Discord</a>
                        </li>
                        <li>
                            <h3>Show up to a workshop</h3>
                            <p>They’re beginner-friendly and hands-on. All you need to bring is a laptop.</p>
                            <Link className="btn btn--secondary" to="/events">See events</Link>
                        </li>
                        <li>
                            <h3>Become an intern</h3>
                            <p>ACM’s committees recruit interns together. Check the portal for open applications.</p>
                            <a className="btn btn--secondary" href={LINKS.internship} target="_blank" rel="noopener noreferrer">View internships</a>
                        </li>
                    </ul>
                </div>
            </div>
        </section>
    )
}

export default Join
