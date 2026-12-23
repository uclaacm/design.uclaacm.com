import Portrait from "../common/Portrait"
import { board, interns, officers } from "../../data/members"
import type { Member } from "../../data/members"
import "../../styles/Members.css"

function MemberList({ members }: { members: Member[] }) {
    return (
        <ul className="roster">
            {members.map((member) => (
                <li key={member.name} className="roster__item">
                    <div className="roster__portrait"><Portrait member={member} /></div>
                    <div>
                        <h3 className="roster__name">{member.name}</h3>
                        <p className="roster__role">{member.role}</p>
                    </div>
                </li>
            ))}
        </ul>
    )
}

function Members() {
    return (
        <>
            <section className="section section--flush">
                <div className="container">
                    <h2 className="section-title">
                        <span className="ink">Meet our</span> <span className="orange">board</span>
                    </h2>
                    <ul className="board">
                        {board.map((member) => (
                            <li key={member.name}>
                                <div className="frame"><Portrait member={member} /></div>
                                <h3 className="board__name">{member.name}</h3>
                                <p className="board__role">{member.role}</p>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            <section className="section section--flush">
                <div className="container">
                    <h2 className="section-title">
                        <span className="ink">Meet our</span> <span className="orange">officers</span>
                    </h2>
                    <MemberList members={officers} />
                </div>
            </section>

            <section className="section section--flush">
                <div className="container">
                    <h2 className="section-title">
                        <span className="ink">Meet our</span> <span className="orange">interns</span>
                    </h2>
                    <MemberList members={interns} />
                </div>
            </section>
        </>
    )
}

export default Members
