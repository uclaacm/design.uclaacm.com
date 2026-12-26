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
export const today = () => new Date().toLocaleDateString("en-CA", { timeZone: "America/Los_Angeles" })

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
        shortDescription: "Design on Tuesdays, dev on Wednesdays.",
        details: ["Design on Tuesdays, dev on Wednesdays. Bring a laptop."],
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
        title: "Print Design with InDesign Workshop",
        shortDescription: "Learn how to use Adobe InDesign.",
        details: ["Learn how to use Adobe InDesign."],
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
        title: "Brand Design with Illustrator Workshop",
        shortDescription: "Learn about brand design strategy and how to navigate Adobe Illustrator to create visual identities.",
        details: [
            "Learn about brand design while learning how to use Adobe Illustrator! 🎨🖌️",
            "Come learn about the strategy behind the visual identity that represents brands. Also learn how to navigate Adobe Illustrator and how to use its features! 💫",
            "🧡 RSVP: https://luma.com/y2wgczdw",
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
        title: "Recreate Website & App Frontends Workshop",
        shortDescription: "Learn HTML, CSS, and JavaScript by recreating popular website frontends with your own stylistic twist.",
        details: [
            "Have you ever wanted to recreate your favorite website or app and add your own stylistic twist? 🌟",
            "Come to our workshop and learn how to use HTML, CSS, and JavaScript. We will guide you through how to recreate an existing popular websites Frontend. 💻",
            "🧡 RSVP: https://luma.com/2dx54qpk",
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
        title: "Intro to p5.js Workshop",
        shortDescription: "Learn to create stunning generative visuals with p5.js, a beginner-friendly creative coding library.",
        details: [
            "Happy week 4!! 🧡",
            "Are you a creative who wants to turn code into design? Come to our p5.js workshop and learn to create stunning visuals.",
            "In this beginner friendly workshop you will learn how to navigate and use P5.js. This is a great and easy tool for bringing your design to life and adding interactivity! ✨💫",
            "🧡 RSVP: https://luma.com/470x7bag",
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
        title: "Digital Cardmaking Workshop",
        shortDescription: "Learn HTML and CSS to build your own customized animated digital cards in VS Code.",
        details: [
            "Are you interested in learning HTML and CSS to make cool animated cards? 💌",
            "Come to our workshop and learn how to navigate VS Code. We will teach you how to make a project and create your own customized digital cards. All skill levels welcome!! 💻",
            "🧡 RSVP: https://luma.com/nt8h0o7t",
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
        title: "Intro to Photoshop Workshop",
        shortDescription: "Break into design with a hands-on intro to Photoshop and learn to create your own designs from scratch.",
        details: [
            "Happy week 2! Come join us for an intro to design with Photoshop workshop! 📸",
            "This is a great way for beginners to break into design. In this workshop, you will learn how to navigate Photoshop and how to use its features to create your own designs. 🎨",
            "Also join us for a ShareTea boba run social after the workshop at 8PM!! 🧋",
            "🧡 RSVP w/ Luma, link in bio!",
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
        shortDescription: "Learn how to present your skills through a professionally developed portfolio and shape your personal brand.",
        details: [
            "Do you want a strong portfolio that stands out? 🌟 Want to learn how to brand yourself? Join us for our first workshop of the spring 🌸",
            "Learn how to best present yourself and your skills through a professionally developed design portfolio. Learn about personal branding and shape your unique style. Open to all skill levels!!!",
            "🧡 Excited to see you all!",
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
        shortDescription: "Hear from guest speakers on AI tools for frontend development, human-centered AI, and human-computer interaction.",
        details: [
            "Interested in the intersection between AI and Design?",
            "Come hear from guest speakers about AI tools for frontend development, human-centered AI and XR, and human-computer interaction.",
            "Afterwards, you'll get the chance to apply what you've learned in a short hands-on segment.",
            "Featuring a demo, free Claude Pro access, and snacks by Claude Code!",
            "RSVP: tinyurl.com/acm-ai-design",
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
        shortDescription: "A beginner-friendly 10-week series where you build a full PM-led product from ideation to Figma prototype.",
        details: [
            "🎨 Introducing ACM Design's Projects Track! This 10-week, beginner-friendly series is a chance for you to dive deeper into design by working on a full, PM-led product from ideation to prototype 💻",
            "You'll collaborate in small teams during weekly 2-hour work sessions 👫, gain guided experience in Figma, and walk away with a portfolio-ready project—all in a supportive and low-commitment environment.",
            "This is perfect for anyone who's enjoyed our workshops and wants to take the next step in design. 🤩 🧡",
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
        shortDescription: "Learn front-end fundamentals from HTML/CSS to React and walk away with a fully coded portfolio.",
        details: [
            "Curious about front-end development? 💻✨ Want to bring your designs to life through code? Join ACM Design for our Dev Workshop Series! 🚀",
            "Perfect for those who want to learn the fundamentals of front-end development, from HTML and CSS to JavaScript and React. 🌐 By the end of the series, you'll have a fully coded portfolio as your finished product! 🤩",
            "💡 Starts October 15 — no previous coding experience needed!",
            "We can't wait to see you there! 🧡",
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
        shortDescription: "Learn UX/UI design and Figma skills—from wireframes to prototypes—with no prior experience needed.",
        details: [
            "Are you a beginner learning UX/UI design? 🤔 Or maybe, you're a designer trying to refresh your Figma skills! Join ACM Design as we jump start our Design Workshop Series this week! 🎨💫",
            "Learn how to use Figma for creating wireframes and prototypes and Framer for building a website! You'll be picking up a new skill every Tuesday, with no prior experience necessary. 🧘‍♀️",
            "Starts October 14 — completely beginner friendly!",
            "Mark your calendars, we'll see you there! 🧡",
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
