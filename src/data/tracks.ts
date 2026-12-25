export interface Track {
    id: "design" | "dev"
    name: string
    when: string
    where: string
    steps: string[]
}

/** Fall 2026 workshop tracks, as announced on @ucladesign. */
export const tracks: Track[] = [
    {
        id: "design",
        name: "Design Track",
        when: "Tuesdays, 6–7pm",
        where: "Boelter 4760",
        steps: [
            "Intro to UI/UX",
            "Design Thinking",
            "Figma Bootcamp",
            "Wireframes",
            "Intro to Prototyping",
        ],
    },
    {
        id: "dev",
        name: "Dev Track",
        when: "Wednesdays, 7–8pm",
        where: "Engineering VI, Room 289",
        steps: [
            "Intro to Web Dev",
            "Styling with HTML/CSS",
            "Interaction with JS/CSS",
            "Intro to React",
            "Advanced React",
            "Git and GitHub",
        ],
    },
]
