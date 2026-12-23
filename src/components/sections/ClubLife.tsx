import PhotoCarousel from "../common/PhotoCarousel"
import type { Slide } from "../common/PhotoCarousel"

const slides: Slide[] = [
    {
        image: "/images/photos/potluck.webp",
        alt: "A table covered in pasta, cinnamon rolls, grapes, roasted vegetables, and a charcuterie board",
        title: "Potluck",
        body: "A team potluck with homemade pasta, cinnamon rolls, and plenty to share!",
        focus: "50% 75%",
    },
    {
        image: "/images/photos/team-night.webp",
        alt: "About twenty ACM Design members squeezed together for a photo under yellow and blue streamers",
        title: "The team",
        body: "The people behind ACM Design, all squeezed into one photo!",
        focus: "50% 70%",
    },
    {
        image: "/images/photos/ai-x-design.webp",
        alt: "A full classroom watching a speaker present at the AI x Design event",
        title: "AI x Design Event",
        body: "In this Claude-sponsored event, we hosted guest speakers who spoke about AI tools for frontend development, human-centered AI and XR, and human-computer interaction.",
        focus: "50% 72%",
    },
    {
        image: "/images/photos/retreat.webp",
        alt: "The team in front of the Hidden Valley trail sign at Joshua Tree",
        title: "Winter Retreat",
        body: "Our amazing winter retreat at Joshua Tree.",
        focus: "50% 70%",
    },
    {
        image: "/images/photos/projects-track.webp",
        alt: "Students presenting at the front of a lecture hall",
        title: "Projects Track",
        body: "In this 10-week-long series, members worked through PM-led product projects.",
        focus: "50% 62%",
    },
    {
        image: "/images/photos/big-little.webp",
        alt: "Three members laughing with gift baskets at big-little reveal",
        title: "Big-Little Reveal",
        body: "Our super fun big-little reveal night during winter quarter, pairing our new interns with their Bigs for the year. Shoutout to Beth for letting us use her apartment to host a game night and our reveal celebration.",
    },
    {
        image: "/images/photos/picnic.webp",
        alt: "Members sitting on picnic blankets in the sun at Janss Steps",
        title: "Janss Picnic",
        body: "Destressing during finals week winter quarter with a team picnic at Janss Steps.",
        focus: "50% 75%",
    },
]

function ClubLife() {
    return (
        <section className="section section--flush">
            <div className="container club-life__head">
                <h2 className="section-title ink">Events and Projects</h2>
            </div>
            <PhotoCarousel slides={slides} label="Photos from ACM Design" start={1} />
        </section>
    )
}

export default ClubLife
