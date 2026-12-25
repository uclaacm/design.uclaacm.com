import { useState } from "react"
import type { FormEvent } from "react"
import { EMAIL } from "../../data/site"
import "../../styles/ClientsContact.css"

/**
 * There's no backend, so FormSubmit (formsubmit.co) emails each submission to EMAIL.
 * Each site address needs activating once: the first submission from it sends an
 * activation email to that inbox instead of the message.
 */
const ENDPOINT = `https://formsubmit.co/ajax/${EMAIL}`

type Status = "idle" | "sending" | "sent" | "error"

async function sendMessage(form: FormData): Promise<void> {
    const field = (name: string) => String(form.get(name) ?? "").trim()
    const organization = field("organization")

    const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
            name: `${field("firstName")} ${field("lastName")}`,
            email: field("email"), // also becomes the Reply-To address
            ...(organization && { organization }),
            message: field("message"),
            _subject: field("subject"),
            _template: "table",
            _honey: field("_honey"),
        }),
        // FormSubmit can take over 20 seconds to reply to a message it did receive
        signal: AbortSignal.timeout(60_000),
    })
    // FormSubmit can report a failure in the body of a 200 response
    const result = await res.json()
    if (!res.ok || String(result.success) !== "true") {
        throw new Error(result.message ?? `FormSubmit returned ${res.status}`)
    }
}

function ClientsContact() {
    const [status, setStatus] = useState<Status>("idle")

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        if (status === "sending") return
        const form = e.currentTarget
        setStatus("sending")
        try {
            await sendMessage(new FormData(form))
            form.reset()
            setStatus("sent")
        } catch (error) {
            console.error("Contact form failed to send:", error)
            setStatus("error")
        }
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
                        {/* Hidden from people; bots that fill it in get ignored */}
                        <input type="text" name="_honey" tabIndex={-1} autoComplete="off" hidden />
                        <label className="contact__field">
                            First name
                            <input type="text" name="firstName" autoComplete="given-name" required />
                        </label>
                        <label className="contact__field">
                            Last name
                            <input type="text" name="lastName" autoComplete="family-name" required />
                        </label>
                        <label className="contact__field contact__field--wide">
                            Email
                            <input type="email" name="email" autoComplete="email" required />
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
                            <button
                                type="submit"
                                className="btn btn--primary"
                                aria-disabled={status === "sending"}
                            >
                                {status === "sending" ? "Sending…" : "Send message"}
                            </button>
                            <p role="status">
                                {status === "sent" && "Thanks! Your message was sent."}
                                {status === "error" && (
                                    <>
                                        Your message didn't send. Try again, or email{" "}
                                        <a className="text-link" href={`mailto:${EMAIL}`}>{EMAIL}</a>.
                                    </>
                                )}
                            </p>
                        </div>
                    </form>
                </div>
            </div>
        </section>
    )
}

export default ClientsContact
