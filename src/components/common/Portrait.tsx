import type { Member } from "../../data/members"
import "../../styles/Portrait.css"

const initials = (name: string) => {
    const parts = name.split(" ")
    return parts[0][0] + parts[1][0]
}

/** A headshot, or a diamond with the member's initials until we have one. */
function Portrait({ member }: { member: Member }) {
    if (member.photo) {
        return <img className="portrait" src={member.photo} width="640" height="800" loading="lazy" alt={member.name} />
    }
    return (
        <span className={`portrait portrait--blank portrait--${member.team}`} aria-hidden="true">
            <span className="portrait__mark">
                <span>{initials(member.name)}</span>
            </span>
        </span>
    )
}

export default Portrait
