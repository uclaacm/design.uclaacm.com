import { LINKS } from "./site"

export interface Resource {
    label: string
    href: string
}

export interface ResourceGroup {
    title: string
    items: Resource[]
}

export const resourceGroups: ResourceGroup[] = [
    {
        title: "Design",
        items: [
            { label: "Figma Help Center", href: "https://help.figma.com/hc/en-us" },
            { label: "Laws of UX", href: "https://lawsofux.com/" },
            { label: "Design Thinking 101 (Nielsen Norman Group)", href: "https://www.nngroup.com/articles/design-thinking/" },
            { label: "WebAIM Contrast Checker", href: "https://webaim.org/resources/contrastchecker/" },
        ],
    },
    {
        title: "Dev",
        items: [
            { label: "Learn web development (MDN)", href: "https://developer.mozilla.org/en-US/docs/Learn_web_development" },
            { label: "React Quick Start", href: "https://react.dev/learn" },
            { label: "Get started with GitHub", href: "https://docs.github.com/en/get-started" },
            { label: "p5.js tutorials", href: "https://p5js.org/tutorials/" },
        ],
    },
    {
        title: "ACM branding",
        items: [
            { label: "ACM at UCLA styleguide", href: LINKS.styleguide },
            { label: "ACM Design assets", href: "https://design.uclaacm.com/committees/design/" },
        ],
    },
]
