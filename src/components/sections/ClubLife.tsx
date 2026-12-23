import PhotoCarousel from "../common/PhotoCarousel"
import type { Slide } from "../common/PhotoCarousel"

const slides: Slide[] = [
    {
        image: "/images/photos/potluck.webp",
        alt: "A table covered in pasta, cinnamon rolls, grapes, roasted vegetables, and a charcuterie board",
        title: "Potluck night",
        body: "Pasta, cinnamon rolls, and a charcuterie board with excellent layout and hierarchy.",
        focus: "50% 75%",
    },
    {
        image: "/images/photos/team-night.webp",
        alt: "About twenty ACM Design members squeezed together for a photo under yellow and blue streamers",
        title: "The team",
        body: "Streamers up, everyone in frame. The people behind the workshops, posters, and pixels.",
        focus: "50% 70%",
    },
    {
        image: "/images/photos/ai-x-design.webp",
        alt: "A full classroom watching a speaker present at the AI x Design event",
        title: "AI x Design",
        body: "A Claude-sponsored event with guest speakers on AI frontend tools, human-centered AI, and XR.",
        focus: "50% 72%",
    },
    {
        image: "/images/photos/retreat.webp",
        alt: "The team in front of the Hidden Valley trail sign at Joshua Tree",
        title: "Winter retreat",
        body: "Away from our screens and among the rocks at Joshua Tree.",
        focus: "50% 70%",
    },
    {
        image: "/images/photos/projects-track.webp",
        alt: "Students presenting at the front of a lecture hall",
        title: "Projects Track",
        body: "Ten weeks, small teams, and a PM-led product taken from first idea to prototype.",
        focus: "50% 62%",
    },
    {
        image: "/images/photos/big-little.webp",
        alt: "Three members laughing with gift baskets at big-little reveal",
        title: "Big-little reveal",
        body: "Game night, gift baskets, and new interns finding out who their Bigs are for the year.",
    },
    {
        image: "/images/photos/picnic.webp",
        alt: "Members sitting on picnic blankets in the sun at Janss Steps",
        title: "Janss picnic",
        body: "Winter finals week, handled the sensible way: blankets, snacks, and sun at Janss Steps.",
        focus: "50% 75%",
    },
]

function ClubLife() {
    return (
        <section className="section section--flush">
            <div className="container club-life__head">
                <h2 className="section-title ink">Events and projects</h2>
            </div>
            <PhotoCarousel slides={slides} label="Photos from ACM Design" start={1} />
        </section>
    )
}

export default ClubLife
