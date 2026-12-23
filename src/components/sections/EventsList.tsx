import { useState } from "react"
import EventDialog from "../common/EventDialog"
import { events, formatDate, isPast } from "../../data/events"
import type { Event } from "../../data/events"
import { LINKS } from "../../data/site"
import "../../styles/EventsList.css"

const ALL = "All"

function EventCard({ event, onOpen }: { event: Event; onOpen: (event: Event) => void }) {
    return (
        <li>
            <button type="button" className="event-card" onClick={() => onOpen(event)} aria-haspopup="dialog">
                <span className="frame">
                    <img className="event-card__poster" src={event.src} width="900" height="1125" loading="lazy" alt="" />
                </span>
                <span className="event-card__text">
                    <span className="event-card__date">{formatDate(event.date)}, {event.date.slice(0, 4)}</span>
                    <span className="event-card__title">{event.title}</span>
                    <span className="event-card__summary">{event.shortDescription}</span>
                </span>
            </button>
        </li>
    )
}

function EventsList() {
    const [year, setYear] = useState(ALL)
    const [shown, setShown] = useState<Event | null>(null)
    const [open, setOpen] = useState(false)

    const upcoming = events.filter((e) => !isPast(e)).reverse()
    const past = events.filter(isPast)
    const years = [ALL, ...new Set(past.map((e) => e.academicYear))]
    const visible = past.filter((e) => year === ALL || e.academicYear === year)

    // `shown` outlives `open` so the content stays put while the dialog fades out.
    const openEvent = (event: Event) => {
        setShown(event)
        setOpen(true)
    }

    return (
        <>
            <section className="section section--flush">
                <div className="container">
                    <h2 className="section-title ink">Coming up</h2>
                    {upcoming.length > 0 ? (
                        <ul className="events-grid">
                            {upcoming.map((event) => <EventCard key={event.id} event={event} onOpen={openEvent} />)}
                        </ul>
                    ) : (
                        <div className="events-empty">
                            <img src="/images/Sleepy-Fox.svg" width="451" height="187" alt="" />
                            <div className="events-empty__text">
                                <h3>Nothing on the calendar yet</h3>
                                <p>We’re between events. New workshops are announced on Instagram, so follow along to catch the next one.</p>
                                <a className="btn btn--primary" href={LINKS.instagram} target="_blank" rel="noopener noreferrer">Follow @ucladesign</a>
                            </div>
                        </div>
                    )}
                </div>
            </section>

            <section className="section section--flush">
                <div className="container">
                    <div className="events-past__head">
                        <h2 className="section-title ink">Past events</h2>
                        <div className="events-filter" role="group" aria-label="Filter by school year">
                            {years.map((y) => (
                                <button key={y} type="button" className="events-filter__option" aria-pressed={y === year} onClick={() => setYear(y)}>
                                    {y.replace(/-20/, "–")}
                                </button>
                            ))}
                        </div>
                    </div>
                    <ul className="events-grid">
                        {visible.map((event) => <EventCard key={event.id} event={event} onOpen={openEvent} />)}
                    </ul>
                </div>
            </section>

            <EventDialog event={shown} open={open} onClose={() => setOpen(false)} />
        </>
    )
}

export default EventsList
