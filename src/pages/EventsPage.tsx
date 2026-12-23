import EventsList from "../components/sections/EventsList"

function EventsPage() {
    return (
        <>
            <section className="intro">
                <div className="container intro__grid">
                    <div className="intro__text">
                        <h1 className="page-title ink">Events</h1>
                        <p className="lead">
                            Hands-on workshops in Figma, Adobe, and front-end development. Speaker panels.
                            Quarter-long project tracks. All of it is open to every UCLA student, no
                            experience required.
                        </p>
                    </div>
                    <img className="intro__art" src="/images/Fox-Events.svg" width="548" height="415" alt="The ACM Design fox in a tie, teaching Bézier curves at a chalkboard" />
                </div>
            </section>
            <EventsList />
        </>
    )
}

export default EventsPage
