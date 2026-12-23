export interface TrackStep {
    title: string
    summary: string
}

export interface Track {
    id: "design" | "dev"
    name: string
    tagline: string
    when: string
    where: string
    steps: TrackStep[]
}

/** Fall 2026 workshop tracks, as announced on @ucladesign. */
export const tracks: Track[] = [
    {
        id: "design",
        name: "Design Track",
        tagline: "From UI/UX fundamentals to a clickable prototype in Figma.",
        when: "Tuesdays, 6–7pm",
        where: "Boelter 4760",
        steps: [
            {
                title: "Intro to UI/UX",
                summary: "What UI and UX mean, and how to tell when either one is working.",
            },
            {
                title: "Design Thinking",
                summary: "How designers approach a problem to build things people enjoy using.",
            },
            {
                title: "Figma Bootcamp",
                summary: "Hands-on practice with the industry’s favorite design tool.",
            },
            {
                title: "Wireframes",
                summary: "Map out layouts and turn rough ideas into clear blueprints.",
            },
            {
                title: "Intro to Prototyping",
                summary: "Turn static screens into prototypes that feel like a real app.",
            },
        ],
    },
    {
        id: "dev",
        name: "Dev Track",
        tagline: "From your first HTML tag to a React app on GitHub.",
        when: "Wednesdays, 7–8pm",
        where: "Engineering VI, Room 289",
        steps: [
            {
                title: "Intro to Web Dev",
                summary: "How the web works and how to set up your editor.",
            },
            {
                title: "Styling with HTML/CSS",
                summary: "Structure a page with HTML, then make it yours with CSS.",
            },
            {
                title: "Interaction with JS/CSS",
                summary: "Add interactivity and style to your pages.",
            },
            {
                title: "Intro to React",
                summary: "Build your first app with reusable components.",
            },
            {
                title: "Advanced React",
                summary: "Go deeper and build more powerful, real-world apps.",
            },
            {
                title: "Git and GitHub",
                summary: "How developers manage, share, and collaborate on code.",
            },
        ],
    },
]
