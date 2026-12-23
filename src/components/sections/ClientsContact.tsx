import { useState } from "react"
import type { FormEvent } from "react"
import { EMAIL } from "../../data/site"
import "../../styles/ClientsContact.css"

/** There's no backend, so the form writes an email for the visitor to send. */
function buildMailto(form: FormData): string {
    const field = (name: string) => String(form.get(name) ?? "").trim()
    const body = [
        field("message"),
        "",
        field("name"),
        field("organization"),
    ].join("\n").trim()
    return `mailto:${EMAIL}?subject=${encodeURIComponent(field("subject"))}&body=${encodeURIComponent(body)}`
}

function ClientsContact() {
    const [opened, setOpened] = useState(false)

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        window.location.href = buildMailto(new FormData(e.currentTarget))
        setOpened(true)
    }

    return (
        <section className="section section--flush" id="contact">
            <div className="container">
                <div className="contact">
                    <div className="contact__intro">
                        <h2 className="section-title ink">Tell us about your project</h2>
                        <p className="lead">
                            What are you making, who is it for, and when do you need it? A few
                            sentences is plenty to start.
                        </p>
                        <p>
                            Or write to us at <a className="text-link" href={`mailto:${EMAIL}`}>{EMAIL}</a>.
                        </p>
                    </div>

                    <form className="contact__form" onSubmit={handleSubmit}>
                        <label className="contact__field">
                            Name
                            <input type="text" name="name" autoComplete="name" required />
                        </label>
                        <label className="contact__field">
                            Organization (optional)
                            <input type="text" name="organization" autoComplete="organization" />
                        </label>
                        <label className="contact__field contact__field--wide">
                            Subject
                            <input type="text" name="subject" required />
                        </label>
                        <label className="contact__field contact__field--wide">
                            Message
                            <textarea name="message" rows={6} required />
                        </label>
                        <div className="contact__field--wide contact__actions">
                            <button type="submit" className="btn btn--primary">Write the email</button>
                            <p role="status">
                                {opened
                                    ? "Your email app should have a draft ready. Press send there to reach us."
                                    : "Opens a draft in your email app, ready to send."}
                            </p>
                        </div>
                    </form>
                </div>
            </div>
        </section>
    )
}

export default ClientsContact
