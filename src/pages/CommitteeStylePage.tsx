import { Link, useParams } from "react-router-dom"
import { AssetTile, Swatch } from "../components/common/BrandAssets"
import { committees, logomarks, motifs, wordmarks } from "../data/styleguide"
import NotFoundPage from "./NotFoundPage"
import "../styles/Styleguide.css"

function CommitteeStylePage() {
    const { slug } = useParams()
    const index = committees.findIndex((c) => c.slug === slug)
    if (index < 0) return <NotFoundPage />

    const committee = committees[index]
    const previous = committees.at(index - 1)!
    const next = committees[(index + 1) % committees.length]
    const { name, tagline, primary, secondary, accent, gradient } = committee
    const patterns = motifs(committee.slug)

    return (
        <>
            <section className="intro guide__intro">
                <div className="container intro__text">
                    <Link className="text-link guide__small-nav" to="/styleguide">Styleguide</Link>
                    <h1 className="page-title ink">{committee.slug === "acm" ? "ACM at UCLA" : `ACM ${name}`}</h1>
                    {tagline && <p className="lead">{tagline}</p>}
                    <a className="btn btn--primary" href={`/assets/downloads/${committee.slug}-assets.zip`} download>
                        Download all {name} assets
                    </a>
                </div>
            </section>

            <div className="container section section--flush guide">
                <section className="guide__section">
                    <h2 className="section-title">Logomarks</h2>
                    <ul className="guide__assets">
                        {logomarks(committee.slug).map((file) => <li key={file.src}><AssetTile {...file} /></li>)}
                    </ul>
                </section>

                <section className="guide__section">
                    <h2 className="section-title">Wordmarks</h2>
                    <ul className="guide__assets">
                        {wordmarks(committee.slug).map((file) => <li key={file.src}><AssetTile {...file} /></li>)}
                    </ul>
                </section>

                <section className="guide__section">
                    <h2 className="section-title">Colors</h2>
                    <p>Click a color to copy its code.</p>
                    <div className="guide__colors">
                        <Swatch name="Primary" colors={[primary]} />
                        {secondary.map((color, i) => <Swatch key={i} name={`Secondary ${i + 1}`} colors={[color]} />)}
                        <Swatch name="Accent" colors={[accent]} />
                        <Swatch name="Gradient" colors={gradient} />
                    </div>
                </section>

                {patterns.length > 0 && (
                    <section className="guide__section">
                        <h2 className="section-title">Motif</h2>
                        <ul className="guide__pair">
                            {patterns.map((file) => <li key={file.src}><AssetTile {...file} /></li>)}
                        </ul>
                    </section>
                )}

                <nav className="guide__pager" aria-label="More committees">
                    <Link className="btn btn--secondary" to={`/styleguide/${previous.slug}`}>
                        <span aria-hidden="true">←</span><span className="visually-hidden">Previous: </span>{previous.name}
                    </Link>
                    <Link className="btn btn--secondary" to={`/styleguide/${next.slug}`}>
                        <span className="visually-hidden">Next: </span>{next.name}<span aria-hidden="true">→</span>
                    </Link>
                </nav>
            </div>
        </>
    )
}

export default CommitteeStylePage
