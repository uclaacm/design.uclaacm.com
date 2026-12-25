/** Brand colors and files for ACM and its committees. The files are in public/assets. */
export interface Committee {
    slug: string
    name: string
    tagline?: string
    primary: string
    secondary: [string, string, string]
    accent: string
    gradient: [string, string]
}

export const committees: Committee[] = [
    {
        slug: "acm",
        name: "ACM",
        primary: "#1E6CFF",
        secondary: ["#3DA2FF", "#0057FF", "#091BB9"],
        accent: "#3DD0FF",
        gradient: ["#298CFF", "#0F44FF"],
    },
    {
        slug: "w",
        name: "W",
        tagline: "Starting Conversations About Diversity in Tech",
        primary: "#1BC3A9",
        secondary: ["#56E4B1", "#1BC3A9", "#135468"],
        accent: "#3B65F9",
        gradient: ["#03D1C8", "#51F392"],
    },
    {
        slug: "hack",
        name: "Hack",
        tagline: "Move Fast, Build Things",
        primary: "#C960FF",
        secondary: ["#C137D8", "#9C28C5", "#3E2961"],
        accent: "#FF477E",
        gradient: ["#BD00FF", "#FF5F96"],
    },
    {
        slug: "icpc",
        name: "ICPC",
        tagline: "Mastering Algorithms and Competitive Programming",
        primary: "#FF8383",
        secondary: ["#F38F70", "#FF1A6C", "#45385A"],
        accent: "#182862",
        gradient: ["#FF6B6B", "#FF9CE3"],
    },
    {
        slug: "ai",
        name: "AI",
        tagline: "Learning Machine Learning",
        primary: "#28B2FF",
        secondary: ["#35DDF3", "#28B2FF", "#132BD1"],
        accent: "#FF699F",
        gradient: ["#28B2FF", "#2FE6FF"],
    },
    {
        slug: "studio",
        name: "Studio",
        tagline: "Creative Expression through Games and VR",
        primary: "#FB4469",
        secondary: ["#FF8C93", "#E83D3D", "#4C1941"],
        accent: "#FF6CC7",
        gradient: ["#FF3939", "#FF71D7"],
    },
    {
        slug: "cyber",
        name: "Cyber",
        tagline: "Cybersecurity Made Simple",
        primary: "#FFBA44",
        secondary: ["#FFE81A", "#FFDA1A", "#FF8C4C"],
        accent: "#F44D8A",
        gradient: ["#F5B100", "#FFE040"],
    },
    {
        slug: "design",
        name: "Design",
        tagline: "Form Follows Function",
        primary: "#FE8D3C",
        secondary: ["#FFAC30", "#FF7A00", "#522D14"],
        accent: "#1955B3",
        gradient: ["#F97313", "#FFD260"],
    },
    {
        slug: "teachla",
        name: "Teach LA",
        tagline: "Make Coding Accessible",
        primary: "#5EDA12",
        secondary: ["#B0EE00", "#28AA26", "#016D3A"],
        accent: "#09D9C0",
        gradient: ["#50C609", "#BCF223"],
    },
]

/** Sections of the guidelines page, in order. */
export const guideSections = [
    { id: "assets", label: "Assets" },
    { id: "logomarks", label: "Logomarks" },
    { id: "wordmarks", label: "Wordmarks" },
    { id: "compliance", label: "Compliance" },
    { id: "colors", label: "Colors" },
    { id: "typography", label: "Typography" },
    { id: "art", label: "Art" },
]

export interface BrandFile {
    label: string
    src: string
    dark?: boolean
}

const logo = (label: string, file: string, dark = false): BrandFile => ({ label, src: `/assets/logos/${file}`, dark })

export const logomarks = (slug: string) => [
    logo("Primary logomark", `${slug}-logo.png`),
    logo("White logomark", `${slug}-logo-light.png`, true),
    logo("Black logomark", `${slug}-logo-dark.png`),
    logo("Primary logomark (SVG)", `${slug}-logo.svg`),
]

export const wordmarks = (slug: string) =>
    slug === "acm"
        ? [
              logo("Logo wordmark", "acm-logo-wordmark.png"),
              logo("Light logo wordmark", "acm-logo-wordmark-light.png", true),
              logo("Dark logo wordmark", "acm-logo-wordmark-dark.png"),
              logo("Extended wordmark", "acm-logo-wordmark-extended.png"),
              logo("Light extended wordmark", "acm-logo-wordmark-extended-light.png", true),
              logo("Dark extended wordmark", "acm-logo-wordmark-extended-dark.png"),
              logo("Light wordmark", "acm-wordmark-light.png", true),
              logo("Dark wordmark", "acm-wordmark-dark.png"),
          ]
        : [
              logo("Primary wordmark", `${slug}-wordmark-dark-gradient.png`),
              logo("Secondary wordmark", `${slug}-wordmark-light-gradient.png`, true),
              logo("Light wordmark", `${slug}-wordmark-light.png`, true),
              logo("Dark wordmark", `${slug}-wordmark-dark.png`),
              logo("Primary with logomark", `${slug}-logo-wordmark-dark-gradient.png`),
              logo("Secondary with logomark", `${slug}-logo-wordmark-light-gradient.png`, true),
              logo("Light with logomark", `${slug}-logo-wordmark-light.png`, true),
              logo("Dark with logomark", `${slug}-logo-wordmark-dark.png`),
          ]

/** ACM itself has no motif. */
export const motifs = (slug: string) =>
    slug === "acm" ? [] : [logo("Base motif", `${slug}-motif-base.png`), logo("Applied motif", `${slug}-motif-applied.png`)]
