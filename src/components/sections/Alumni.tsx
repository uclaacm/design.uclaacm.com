import { useState } from "react"
import { alumni } from "../../data/members"
import "../../styles/Alumni.css"

function Alumni() {
    const [year, setYear] = useState(alumni[0].year)
    const current = alumni.find((a) => a.year === year)!

    return (
        <section className="section section--flush">
            <div className="container">
                <h2 className="section-title ink">Alumni</h2>
                <div className="alumni__tabs" role="group" aria-label="Choose a school year">
                    {alumni.map((a) => (
                        <button key={a.year} type="button" className="alumni__tab" aria-pressed={a.year === year} onClick={() => setYear(a.year)}>
                            {a.year.replace("-", "–")}
                        </button>
                    ))}
                </div>
                <dl className="alumni__card" key={year}>
                    {current.roles.map(({ role, names }) => (
                        <div key={role}>
                            <dt>{role}</dt>
                            {names.map((name) => <dd key={name}>{name}</dd>)}
                        </div>
                    ))}
                </dl>
            </div>
        </section>
    )
}

export default Alumni
