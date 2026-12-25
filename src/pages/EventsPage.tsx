import EventsList from "../components/sections/EventsList"

function EventsPage() {
    return (
        <>
            <section className="intro">
                <div className="container intro__grid">
                    <div className="intro__text">
                        <h1 className="page-title ink">Events</h1>
                        <p className="lead">
                            From hands-on workshops in Figma, Photoshop, and front-end development to
                            speaker panels and quarter-long project tracks, our events are open to all
                            UCLA students—no experience required! Come learn, design, and create with us.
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
