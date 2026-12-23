import { useEffect, useRef } from "react"
import type { MouseEvent } from "react"
import { formatDate, isPast, TYPE_LABELS } from "../../data/events"
import type { Event } from "../../data/events"
import "../../styles/EventDialog.css"

interface EventDialogProps {
    event: Event | null
    open: boolean
    onClose: () => void
}

/** Native <dialog>, so focus trapping, Escape, and the backdrop come from the browser. */
function EventDialog({ event, open, onClose }: EventDialogProps) {
    const ref = useRef<HTMLDialogElement>(null)

    useEffect(() => {
        const dialog = ref.current
        if (!dialog) return
        if (open && !dialog.open) dialog.showModal()
        if (!open && dialog.open) dialog.close()
    }, [open])

    const closeOnBackdrop = (e: MouseEvent) => {
        if (e.target === ref.current) onClose()
    }

    return (
        <dialog ref={ref} className="event-dialog" aria-labelledby="event-dialog-title" onClose={onClose} onClick={closeOnBackdrop}>
            {event && (
                <div className="event-dialog__layout">
                    <img className="event-dialog__poster" src={event.src} width="900" height="1125" alt="" />
                    <div className="event-dialog__body">
                        <p className="event-dialog__kind">
                            {TYPE_LABELS[event.type]}, {event.quarter} {event.year}
                        </p>
                        <h2 className="event-dialog__title" id="event-dialog-title">{event.title}</h2>
                        <dl className="event-dialog__facts">
                            <div>
                                <dt>When</dt>
                                <dd>
                                    {event.endDate
                                        ? `${formatDate(event.date)} to ${formatDate(event.endDate)}, ${event.year}`
                                        : formatDate(event.date, "long")}
                                    <br />
                                    {event.time}
                                </dd>
                            </div>
                            <div>
                                <dt>Where</dt>
                                <dd>{event.location}</dd>
                            </div>
                        </dl>
                        {event.details.map((paragraph) => (
                            <p key={paragraph}>{paragraph}</p>
                        ))}
                        {event.rsvp && !isPast(event) && (
                            <a className="btn btn--primary" href={event.rsvp} target="_blank" rel="noopener noreferrer">RSVP</a>
                        )}
                    </div>
                    <button type="button" className="event-dialog__close" aria-label="Close" onClick={onClose}>
                        <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
                    </button>
                </div>
            )}
        </dialog>
    )
}

export default EventDialog
