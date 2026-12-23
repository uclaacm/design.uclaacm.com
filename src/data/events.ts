export type EventType = "workshop" | "panel" | "track"
export type Quarter = "Fall" | "Winter" | "Spring"

export interface Event {
    id: string
    title: string
    shortDescription: string
    /** Each string is one paragraph in the event dialog. */
    details: string[]
    /** YYYY-MM-DD, Los Angeles time. For a series, the first session. */
    date: string
    /** Last session of a series. Keeps it listed as current until then. */
    endDate?: string
    time: string
    location: string
    quarter: Quarter
    year: number
    academicYear: string
    type: EventType
    src: string
    /** Shown as an RSVP button until the event is over. */
    rsvp?: string
}

export const TYPE_LABELS: Record<EventType, string> = {
    workshop: "Workshop",
    panel: "Speaker event",
    track: "Workshop series",
}

/** Today in Los Angeles as YYYY-MM-DD, so an event stays current all day. */
const today = () => new Date().toLocaleDateString("en-CA", { timeZone: "America/Los_Angeles" })

export const isPast = (e: Event): boolean => (e.endDate ?? e.date) < today()

export function formatDate(date: string, style: "short" | "long" = "short"): string {
    return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", {
        timeZone: "UTC",
        month: style === "long" ? "long" : "short",
        day: "numeric",
        ...(style === "long" && { weekday: "long", year: "numeric" }),
    })
}

const poster = (file: string) => `/images/Events/${file}.webp`

/** Newest first. */
export const events: Event[] = [
    {
        id: "f2026-workshop-tracks",
        title: "Design and Dev Workshop Tracks",
        shortDescription: "Two beginner-friendly series: design on Tuesdays, dev on Wednesdays.",
        details: [
            "Every Tuesday we taught design, from UI/UX fundamentals to prototyping in Figma. Every Wednesday we taught development: web basics, React, Git, and more.",
            "Every session was hands-on, open to everyone, and needed no previous experience. All you had to bring was a laptop.",
        ],
        date: "2026-10-13",
        endDate: "2026-11-18",
        time: "Design 6–7pm, Dev 7–8pm",
        location: "Boelter 4760 and Engineering VI, Room 289",
        quarter: "Fall",
        year: 2026,
        academicYear: "2026-2027",
        type: "track",
        src: poster("F2026-WorkshopTracks"),
    },
    {
        id: "s2026-w8-indesign",
        title: "Print Design with InDesign",
        shortDescription: "Lay out posters, zines, and other print pieces in Adobe InDesign.",
        details: ["An introduction to designing for print, using Adobe InDesign to lay out pages you can hold in your hands."],
        date: "2026-05-21",
        time: "6–8pm",
        location: "Engineering VI, Room 289",
        quarter: "Spring",
        year: 2026,
        academicYear: "2025-2026",
        type: "workshop",
        src: poster("S2026-W8Workshop"),
    },
    {
        id: "s2026-w7-illustrator",
        title: "Brand Design with Illustrator",
        shortDescription: "The strategy behind a visual identity, and how to build one in Illustrator.",
        details: [
            "We covered the strategy behind the visual identities that represent brands, then got to know Adobe Illustrator and the features you need to make your own.",
        ],
        date: "2026-05-14",
        time: "6–8pm",
        location: "Engineering VI, Room 289",
        quarter: "Spring",
        year: 2026,
        academicYear: "2025-2026",
        type: "workshop",
        src: poster("S2026-W7Workshop"),
        rsvp: "https://luma.com/y2wgczdw",
    },
    {
        id: "s2026-w6-frontend",
        title: "Recreate Website and App Frontends",
        shortDescription: "Rebuild a popular site in HTML, CSS, and JavaScript with your own twist.",
        details: [
            "Ever wanted to remake your favorite website or app in your own style? We walked through recreating a popular site’s frontend with HTML, CSS, and JavaScript, step by step.",
        ],
        date: "2026-05-06",
        time: "7–8pm",
        location: "Engineering VI, Room 289",
        quarter: "Spring",
        year: 2026,
        academicYear: "2025-2026",
        type: "workshop",
        src: poster("S2026-W6Workshop"),
        rsvp: "https://luma.com/2dx54qpk",
    },
    {
        id: "s2026-w4-p5js",
        title: "Intro to p5.js",
        shortDescription: "Turn code into art with a beginner-friendly creative coding library.",
        details: [
            "A workshop for creatives who want to turn code into design. We learned to find our way around p5.js and used it to make visuals that move and respond.",
        ],
        date: "2026-04-22",
        time: "7–8pm",
        location: "Engineering VI, Room 289",
        quarter: "Spring",
        year: 2026,
        academicYear: "2025-2026",
        type: "workshop",
        src: poster("S2026-W4Workshop"),
        rsvp: "https://luma.com/470x7bag",
    },
    {
        id: "s2026-w3-cardmaking",
        title: "Digital Cardmaking",
        shortDescription: "Build an animated digital card with HTML and CSS.",
        details: [
            "We set up VS Code, started a project from scratch, and used HTML and CSS to build customized digital cards with animation. All skill levels were welcome.",
        ],
        date: "2026-04-15",
        time: "7–8pm",
        location: "Engineering VI, Room 289",
        quarter: "Spring",
        year: 2026,
        academicYear: "2025-2026",
        type: "workshop",
        src: poster("S2026-W3Workshop"),
        rsvp: "https://luma.com/nt8h0o7t",
    },
    {
        id: "s2026-w2-photoshop",
        title: "Intro to Photoshop",
        shortDescription: "Learn your way around Photoshop and make your first design in it.",
        details: [
            "A first step into design for beginners: how to navigate Photoshop, and how to use its features to create something of your own.",
            "Afterwards we made a boba run to ShareTea.",
        ],
        date: "2026-04-09",
        time: "6–8pm",
        location: "Boelter 8500",
        quarter: "Spring",
        year: 2026,
        academicYear: "2025-2026",
        type: "workshop",
        src: poster("S2026-W2Workshop"),
    },
    {
        id: "s2026-w1-portfolio",
        title: "Build a Standout Design Portfolio",
        shortDescription: "Present your work well and shape a personal brand that feels like you.",
        details: [
            "Our first workshop of spring was about presenting yourself and your skills through a design portfolio: personal branding, finding your style, and making it stand out.",
        ],
        date: "2026-04-02",
        time: "6–8pm",
        location: "Boelter 8500",
        quarter: "Spring",
        year: 2026,
        academicYear: "2025-2026",
        type: "workshop",
        src: poster("S2026-W1Workshop"),
    },
    {
        id: "w2026-ai-design",
        title: "AI x Design Speaker Event",
        shortDescription: "Guest speakers on AI frontend tools, human-centered AI, and XR.",
        details: [
            "Guest speakers talked about AI tools for frontend development, human-centered AI and XR, and human-computer interaction. Then everyone tried it out in a short hands-on segment.",
            "Sponsored by Claude, with a demo, free Claude Pro access, and snacks.",
        ],
        date: "2026-01-29",
        time: "4–6pm",
        location: "Engineering VI, Room 289",
        quarter: "Winter",
        year: 2026,
        academicYear: "2025-2026",
        type: "panel",
        src: poster("W2026-AIxDesign"),
    },
    {
        id: "w2026-projects-track",
        title: "Projects Track",
        shortDescription: "Ten weeks, one PM-led product, from first idea to Figma prototype.",
        details: [
            "A 10-week, beginner-friendly series for going deeper into design. Small teams worked on a full, PM-led product from ideation to prototype.",
            "Weekly two-hour work sessions gave everyone guided time in Figma and a portfolio-ready project, in a supportive, low-commitment setting.",
        ],
        date: "2026-01-07",
        time: "6–8pm",
        location: "MS 5200",
        quarter: "Winter",
        year: 2026,
        academicYear: "2025-2026",
        type: "track",
        src: poster("W2026-ProjectsTrack"),
    },
    {
        id: "f2025-dev-track",
        title: "Dev Workshop Track",
        shortDescription: "HTML and CSS through React, ending with a portfolio you coded yourself.",
        details: [
            "The fundamentals of front-end development, from HTML and CSS to JavaScript and React. By the end of the series, everyone had a fully coded portfolio.",
        ],
        date: "2025-10-15",
        time: "Wednesdays, 6–7pm",
        location: "Boelter 5273",
        quarter: "Fall",
        year: 2025,
        academicYear: "2025-2026",
        type: "track",
        src: poster("F2025-DevTrack"),
    },
    {
        id: "f2025-design-track",
        title: "Design Workshop Track",
        shortDescription: "Wireframes, prototypes, and a website, using Figma and Framer.",
        details: [
            "A new skill every Tuesday for beginners and for designers brushing up on Figma: wireframes, prototypes, and building a website in Framer.",
        ],
        date: "2025-10-14",
        time: "Tuesdays, 7–8pm",
        location: "Engineering VI, Room 289",
        quarter: "Fall",
        year: 2025,
        academicYear: "2025-2026",
        type: "track",
        src: poster("F2025-DesignTrack"),
    },
]
