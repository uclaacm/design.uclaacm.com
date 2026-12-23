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
        `${field("firstName")} ${field("lastName")}`,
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
                        <h2 className="section-title ink">Contact Us</h2>
                        <a className="text-link" href={`mailto:${EMAIL}`}>{EMAIL}</a>
                    </div>

                    <form className="contact__form" onSubmit={handleSubmit}>
                        <label className="contact__field">
                            First name
                            <input type="text" name="firstName" autoComplete="given-name" required />
                        </label>
                        <label className="contact__field">
                            Last name
                            <input type="text" name="lastName" autoComplete="family-name" required />
                        </label>
                        <label className="contact__field contact__field--wide">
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
                            <button type="submit" className="btn btn--primary">Send message</button>
                            <p role="status">
                                {opened
                                    ? "Check your email app and press send there."
                                    : "Opens in your email app."}
                            </p>
                        </div>
                    </form>
                </div>
            </div>
        </section>
    )
}

export default ClientsContact
