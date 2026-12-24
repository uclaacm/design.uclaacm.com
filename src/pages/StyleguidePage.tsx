import { Link } from "react-router-dom"
import { AssetTile, Swatch } from "../components/common/BrandAssets"
import { EMAIL } from "../data/site"
import { committees } from "../data/styleguide"
import "../styles/Styleguide.css"

const art = (file: string) => `/assets/partials/${file}`

const sections = [
    ["assets", "Assets"],
    ["logomarks", "Logomarks"],
    ["wordmarks", "Wordmarks"],
    ["compliance", "Compliance"],
    ["colors", "Colors"],
    ["typography", "Typography"],
    ["art", "Art"],
]

interface Example {
    ok: boolean
    src: string
    alt: string
}

const logomarkExamples: Example[] = [
    { ok: true, src: "acmGood01partial.svg", alt: "Blue logomark on a pale background" },
    { ok: true, src: "acmGood02partial.svg", alt: "White logomark on a blue background" },
    { ok: false, src: "acmBad03partial.svg", alt: "Blue logomark on a blue background" },
    { ok: false, src: "acmBad04partial.svg", alt: "White logomark on a pale background" },
]

const wordmarkExamples: Example[] = [
    { ok: true, src: "color-good-01.svg", alt: "Gradient ACM Hack wordmark on a pale background" },
    { ok: true, src: "color-good-02.svg", alt: "White ACM Hack wordmark on a red background" },
    { ok: false, src: "color-bad-01.svg", alt: "Purple gradient wordmark on a purple background" },
    { ok: false, src: "color-bad-02.svg", alt: "Light wordmark on a pale background" },
]

interface Rule {
    src: string
    alt: string
    text: string
}

const uclaRules: Rule[] = [
    {
        src: "rule-ucla-1.webp",
        alt: "OK: the ACM logomark or wordmark with “at UCLA”, or “ACM at UCLA”. Bad: the logomark or wordmark alone, or “UCLA ACM”.",
        text: "All official documents and media facing the general public must use the version followed by “at UCLA”. Non-official materials (e.g. posters, fliers, social media posts) do not need the “at UCLA”.",
    },
    {
        src: "rule-ucla-2.webp",
        alt: "OK: “ACM Design at UCLA”. Bad: “ACM at UCLA Design”.",
        text: "For committees, put “at UCLA” after the full committee name.",
    },
    { src: "rule-ucla-3.webp", alt: "OK: “at UCLA”. Bad: “at ucla”.", text: "“UCLA” must be in all caps." },
]

const acmRules: Rule[] = [
    {
        src: "rule-acm-1.webp",
        alt: "OK: the ACM logomark alone. Bad: the wordmark or logomark with “at UCLA”.",
        text: "Wordmarks are designed to be used on campus. Do not use them in relation to ACM HQ.",
    },
    {
        src: "rule-acm-2.webp",
        alt: "OK: “UCLA” followed by the ACM logomark, or “UCLA ACM”. Bad: the wordmark with “at UCLA”, or “ACM at UCLA”.",
        text: "When creating custom wordmarks or typing it out, use “UCLA ACM”.",
    },
    { src: "rule-acm-3.webp", alt: "OK: “UCLA ACM”. Bad: “UCLA acm”.", text: "“ACM” and “UCLA” should be all caps." },
]

const acm = committees[0]

const palette = [
    {
        title: "Primary Color",
        body: "The primary color is the main identity of the committee. Use it as a base color for UX/UI and graphic design elements, most notably the logomark.",
        swatches: [["Primary", acm.primary]],
    },
    {
        title: "Secondary Colors",
        body: "Secondary colors are slight variations of the primary color. Use them alongside the primary color to add variety to the overall color palette.",
        swatches: acm.secondary.map((color, i) => [`Secondary ${i + 1}`, color]),
    },
    {
        title: "Accent Color",
        body: "Accent colors are used for elements that should be emphasized over others, such as buttons on a webpage.",
        swatches: [["Accent", acm.accent]],
    },
    {
        title: "Gradient",
        body: "Linear gradients are mainly used in wordmarks, as well as specific elements that should be emphasized.",
        swatches: [["Gradient", ...acm.gradient]],
    },
    {
        title: "Monochrome",
        body: "Monochrome colors are used for basic UX/UI elements, such as website backgrounds.",
        swatches: [["Black", "#181818"], ["White", "#FFFFFF"]],
    },
]

const fonts = [
    { src: "westwood-sans.svg", name: "Westwood Sans", use: "Wordmark font", body: "Westwood Sans is a proprietary font made by ACM to be used in wordmarks, and wordmarks only." },
    { src: "poppins.svg", name: "Poppins", use: "Header font", body: "Poppins is used for headers in posters and websites. Text in Poppins should not exceed about a dozen words. For longer phrases, use the body font." },
    { src: "open-sans.svg", name: "Open Sans", use: "Body font", body: "Open Sans is generally used for sentences and paragraphs." },
    { src: "source-code-pro.svg", name: "Source Code Pro", use: "Code font", body: "Source Code Pro is used when writing code." },
]

const artRules = [
    { src: "art01.svg", title: "Vector is the basics", body: "Pixel-based art should rarely, if ever, be used. This makes implementation on digital media easier and speeds up production." },
    { src: "art02.svg", title: "Light theme", body: "ACM branding recommends light theme, and this should be applied to art as well." },
    { src: "art03.svg", title: "Soak it up", body: "The overall color of art should reflect the committee’s color palette, even for things that usually don’t have color." },
    { src: "art04.svg", title: "Bold and brilliant", body: "Do not shy away from using vivid colors, unusual color palettes, etc." },
    { src: "art05.svg", title: "Details", body: "Strike a balance between realism and abstract. Above, the keyboard has detailed bumps, while individual letters are removed to avoid clutter." },
    { src: "art06.svg", title: "Give it depth", body: "Whenever possible, create perception of depth using color, gradients, and/or shadows." },
]

function Examples({ items }: { items: Example[] }) {
    return (
        <ul className="guide__examples">
            {items.map(({ ok, src, alt }) => (
                <li key={src}>
                    <img src={art(src)} width="220" height="176" loading="lazy" alt={alt} />
                    <p className="guide__verdict" data-ok={ok}>{ok ? "OK" : "Bad"}</p>
                </li>
            ))}
        </ul>
    )
}

function Rules({ items }: { items: Rule[] }) {
    return (
        <ul className="guide__rules">
            {items.map(({ src, alt, text }) => (
                <li key={src} className="guide__rule">
                    <div>
                        <p className="guide__rule-key" aria-hidden="true"><span>OK</span><span>Bad</span></p>
                        <img src={art(src)} loading="lazy" alt={alt} />
                    </div>
                    <p>{text}</p>
                </li>
            ))}
        </ul>
    )
}

function StyleguidePage() {
    return (
        <>
            <section className="intro guide__intro">
                <div className="container intro__text">
                    <h1 className="page-title ink">ACM at UCLA Styleguide</h1>
                    <p className="lead">
                        Here you can find information about our branding alongside a collection of resources and assets.
                    </p>
                    <nav aria-label="Styleguide sections">
                        <ul className="guide__jump">
                            {sections.map(([id, label]) => (
                                <li key={id}><Link className="btn btn--secondary" to={`#${id}`}>{label}</Link></li>
                            ))}
                        </ul>
                    </nav>
                </div>
            </section>

            <div className="container section section--flush guide">
                <section id="assets" className="guide__section">
                    <h2 className="section-title">Assets</h2>
                    <p>Pick a committee for its logos, wordmarks, colors, and motifs.</p>
                    <ul className="guide__committees">
                        {committees.map(({ slug, name }) => (
                            <li key={slug}>
                                <Link className="guide__committee" to={`/styleguide/${slug}`}>
                                    <img
                                        src={`/assets/logos/${slug}-logo-wordmark${slug === "acm" ? "" : "-dark-gradient"}.png`}
                                        alt={slug === "acm" ? "ACM at UCLA" : `ACM ${name}`}
                                    />
                                </Link>
                            </li>
                        ))}
                    </ul>
                    <a className="btn btn--primary" href="/assets/downloads/all.zip" download>Download all assets (7 MB)</a>
                </section>

                <section id="logomarks" className="guide__section">
                    <h2 className="section-title">Logomarks</h2>
                    <p>ACM at UCLA logomarks are visual cues of what each committee, and ACM as a whole, does.</p>
                    <h3>Spacing and sizing</h3>
                    <p>
                        Standard logomark images are pre-formatted to meet clearspace requirements. In cases where you need to
                        modify these assets to create custom logomarks, use the following templates to maintain sufficient clearspace.
                    </p>
                    <div className="guide__pair">
                        <div>
                            <AssetTile label="Logomark template" src={art("large-partial-01.svg")} dark />
                            <p>For stand-alone logos.</p>
                        </div>
                        <div>
                            <AssetTile label="Logo and wordmark template" src={art("large-partial-02.png")} dark />
                            <p>For wordmark and logo combos. If no committee name is present, remove the dot and treat the “m” as the rightmost character.</p>
                        </div>
                    </div>
                    <h3>Color</h3>
                    <p>
                        All logos come in two types: light and dark. Make sure to use the version that maintains a color contrast of
                        at least 0.7 between the background and the color of the diamond.
                    </p>
                    <Examples items={logomarkExamples} />
                </section>

                <section id="wordmarks" className="guide__section">
                    <h2 className="section-title">Wordmarks</h2>
                    <p>
                        ACM at UCLA wordmarks are used when the name of the committee has to be clarified. Built using the proprietary
                        Westwood Sans font, they are designed to be legible in large print while staying aligned with ACM’s geometric
                        art style. They can be used alongside the logomark or by themselves.
                    </p>
                    <h3>Spacing and sizing</h3>
                    <div className="guide__pair">
                        <div>
                            <AssetTile label="Logo and wordmark spacing" src={art("spacing-01.svg")} dark />
                            <p>For wordmark and logo combos. This is the same as the template in the Logomarks section.</p>
                        </div>
                        <div>
                            <AssetTile label="Wordmark spacing" src={art("spacing-02.svg")} dark />
                            <p>For stand-alone wordmarks. If no committee name is present, remove the dot and treat the “m” as the rightmost character.</p>
                        </div>
                    </div>
                    <h3>Color</h3>
                    <p>
                        Committee wordmarks, in addition to light and dark versions, have a “basic” version and a gradient version.
                        Whenever possible, use the gradient version. The basic version should be reserved for cases where colors are
                        limited, such as physical merchandise, or when the gradient has a low color contrast compared to the background.
                    </p>
                    <Examples items={wordmarkExamples} />
                    <h3>In type</h3>
                    <p>
                        When typing out wordmarks as text, capitalize ACM as well as the first letter in the second word. The dot
                        should be converted to a space.
                    </p>
                    <table className="guide__table">
                        <thead>
                            <tr><th scope="col">Wordmark</th><th scope="col">In copy</th></tr>
                        </thead>
                        <tbody>
                            {committees.slice(1).map(({ slug, name }) => (
                                <tr key={slug}>
                                    <td><img src={`/assets/logos/${slug}-logo-wordmark-dark-gradient.png`} loading="lazy" alt={`acm.${slug}`} /></td>
                                    <td>ACM {name}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    <p>To add subtitles, use a vertical line with a single space on each side: <strong className="guide__subtitle">ACM Hack | Hackschool Series</strong></p>
                </section>

                <section id="compliance" className="guide__section">
                    <h2 className="section-title">Compliance</h2>
                    <p>In order to comply with UCLA and ACM’s branding policies, there are several rules to follow.</p>
                    <h3>UCLA policies</h3>
                    <p>These rules apply for all activities on campus.</p>
                    <Rules items={uclaRules} />
                    <h3>ACM policies</h3>
                    <p>These rules apply for all activities and materials <strong>directly</strong> dealing with <strong>ACM HQ</strong>.</p>
                    <Rules items={acmRules} />
                </section>

                <section id="colors" className="guide__section">
                    <h2 className="section-title">Colors</h2>
                    <p>
                        ACM at UCLA and each committee have a primary color, three secondary colors, an accent color, and a gradient.
                        Click a color to copy its code.
                    </p>
                    <ul className="guide__palette">
                        {palette.map(({ title, body, swatches }) => (
                            <li key={title} className="guide__palette-row">
                                <div className="guide__swatches">
                                    {swatches.map(([name, ...colors]) => <Swatch key={name} name={name} colors={colors} />)}
                                </div>
                                <div>
                                    <h3>{title}</h3>
                                    <p>{body}</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                    <h3>Ratio</h3>
                    <p>
                        New ACM branding recommends light theme. The chart below shows the recommended ratio of colors. The exact
                        ratios are not specified, to allow flexibility in design.
                    </p>
                    <img
                        className="guide__chart"
                        src={art("ratio-guidelines.svg")}
                        width="1032"
                        height="474"
                        loading="lazy"
                        alt="Mostly white, then the primary color, then the secondary colors, with small amounts of the accent color and black"
                    />
                </section>

                <section id="typography" className="guide__section">
                    <h2 className="section-title">Typography</h2>
                    <p>ACM at UCLA has 4 fonts defined for various uses.</p>
                    <ul className="guide__pair">
                        {fonts.map(({ src, name, use, body }) => (
                            <li key={src} className="guide__card">
                                <img src={art(src)} width="480" height="251" loading="lazy" alt={`${name} sample`} />
                                <h3>{use}</h3>
                                <p>{body}</p>
                            </li>
                        ))}
                    </ul>
                </section>

                <section id="art" className="guide__section">
                    <h2 className="section-title">Art</h2>
                    <p>
                        ACM at UCLA, like many other tech-related organizations, predominantly uses vector-based art. To help it stand
                        out from other organizations, there are several key art directions to follow.
                    </p>
                    <ul className="guide__art">
                        {artRules.map(({ src, title, body }) => (
                            <li key={src} className="guide__card">
                                <img src={art(src)} width="268" height="268" loading="lazy" alt="" />
                                <h3>{title}</h3>
                                <p>{body}</p>
                            </li>
                        ))}
                    </ul>
                </section>

                <section className="guide__section">
                    <h2 className="section-title">Questions?</h2>
                    <p>Email <a className="text-link" href={`mailto:${EMAIL}`}>{EMAIL}</a>.</p>
                </section>
            </div>
        </>
    )
}

export default StyleguidePage
