import { LINKS } from "./site"

export interface Resource {
    label: string
    href: string
    description: string
}

export interface ResourceGroup {
    title: string
    intro: string
    items: Resource[]
}

export const resourceGroups: ResourceGroup[] = [
    {
        title: "Learn design",
        intro: "Good companions to the Design Track.",
        items: [
            { label: "Figma Help Center", href: "https://help.figma.com/hc/en-us", description: "Official guides to Figma, from your first frame to prototypes." },
            { label: "Laws of UX", href: "https://lawsofux.com/", description: "The psychology behind interfaces, one short principle at a time." },
            { label: "Design Thinking 101", href: "https://www.nngroup.com/articles/design-thinking/", description: "Nielsen Norman Group on the process behind good products." },
            { label: "WebAIM Contrast Checker", href: "https://webaim.org/resources/contrastchecker/", description: "Check that people can read your text on your background." },
        ],
    },
    {
        title: "Learn to build",
        intro: "Good companions to the Dev Track.",
        items: [
            { label: "Learn web development", href: "https://developer.mozilla.org/en-US/docs/Learn_web_development", description: "MDN’s free course in HTML, CSS, and JavaScript." },
            { label: "React Quick Start", href: "https://react.dev/learn", description: "The official introduction to components, props, and state." },
            { label: "Get started with GitHub", href: "https://docs.github.com/en/get-started", description: "Set up Git and share your first project." },
            { label: "p5.js tutorials", href: "https://p5js.org/tutorials/", description: "Make art and animation with code, no background needed." },
        ],
    },
    {
        title: "Use our brand",
        intro: "For anyone making something with ACM’s name on it.",
        items: [
            { label: "ACM at UCLA styleguide", href: LINKS.styleguide, description: "Logomarks, wordmarks, colors, and type for all of ACM." },
            { label: "ACM Design assets", href: "https://design.uclaacm.com/committees/design/", description: "Download our own logos and copy our color values." },
        ],
    },
]
