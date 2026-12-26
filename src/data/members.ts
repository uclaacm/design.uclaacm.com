export type Team = "design" | "dev" | "all"

export interface Member {
    name: string
    role: string
    /** Sets the placeholder color when there is no headshot. */
    team: Team
    /** 4:5 portrait in /public/images/headshots. Leave out until we have one. */
    photo?: string
}

const headshot = (file: string) => `/images/headshots/${file}.webp`

export const board: Member[] = [
    { name: "Angelina Wu", role: "Co-President", team: "all", photo: headshot("angelina-wu") },
    { name: "Isabelle Chang", role: "Co-President", team: "all", photo: headshot("isabelle-chang") },
    { name: "Lexi Chua", role: "Design Director", team: "design", photo: headshot("lexi-chua") },
    { name: "Matthew Chen", role: "Design Director", team: "design", photo: headshot("matthew-chen") },
    { name: "Derek Hsu", role: "Dev Director", team: "dev", photo: headshot("derek-hsu") },
    { name: "Shogo Toiyama", role: "Dev Director", team: "dev", photo: headshot("shogo-toiyama") },
    { name: "Anthony Navarrez", role: "Marketing Director", team: "all", photo: headshot("anthony-navarrez") },
    { name: "Chelsea Lee", role: "Workshops Director", team: "all", photo: headshot("chelsea-lee") },
    { name: "Jane Oh", role: "Workshops Director", team: "all" },
    { name: "Kay Kim", role: "Workshops Director", team: "all", photo: headshot("kay-kim") },
    { name: "Kiana Cheatham", role: "Workshops Director", team: "all", photo: headshot("kiana-cheatham") },
    { name: "Rica Kotani", role: "Workshops Director", team: "all" },
]

export const officers: Member[] = [
    { name: "Bethany Kim", role: "Senior Advisor", team: "all", photo: headshot("bethany-kim") },
    { name: "Abby Cromwell", role: "Officer", team: "all" },
    { name: "Ellie Huang", role: "Officer", team: "all" },
    { name: "Gokul Nambiar", role: "Officer", team: "all", photo: headshot("gokul-nambiar") },
    { name: "Hillary Nguyen", role: "Officer", team: "all", photo: headshot("hillary-nguyen") },
    { name: "Jeslyn Do", role: "Officer", team: "all", photo: headshot("jeslyn-do") },
    { name: "Kaitlyn Wu", role: "Officer", team: "all", photo: headshot("kaitlyn-wu") },
    { name: "Katrina Yang", role: "Officer", team: "all", photo: headshot("katrina-yang") },
    { name: "Nancy Her", role: "Officer", team: "all", photo: headshot("nancy-her") },
    { name: "Patrick Deng", role: "Officer", team: "all", photo: headshot("patrick-deng") },
    { name: "Remi Nguyen", role: "Officer", team: "all", photo: headshot("remi-nguyen") },
]

export const interns: Member[] = [
    { name: "Alina Wang", role: "Design Intern", team: "design" },
    { name: "Alisha Han", role: "Design Intern", team: "design" },
    { name: "Angela Dang", role: "Design Intern", team: "design" },
    { name: "Anika Huang", role: "Design Intern", team: "design" },
    { name: "Jaewon Yi", role: "Design Intern", team: "design" },
    { name: "Olivia Yoon", role: "Design Intern", team: "design" },
    { name: "Preston Lin", role: "Design Intern", team: "design" },
    { name: "Vianna Nguyen", role: "Design Intern", team: "design" },
    { name: "Zayna Ansari", role: "Design Intern", team: "design" },
    { name: "Abraham Robles Quinteros", role: "Dev Intern", team: "dev" },
    { name: "Justin Vu", role: "Dev Intern", team: "dev" },
    { name: "Maggie Liu", role: "Dev Intern", team: "dev" },
]

export interface AlumniYear {
    year: string
    roles: { role: string; names: string[] }[]
}

export const alumni: AlumniYear[] = [
    {
        year: "2025-26",
        roles: [
            { role: "Co-Presidents", names: ["Bethany Kim", "Coco Li"] },
            { role: "Design Directors", names: ["Ellie Huang", "Angelina Wu"] },
            { role: "Dev Directors", names: ["Jane Oh", "Gokul Nambiar"] },
            { role: "Marketing Director", names: ["Isabelle Chang"] },
            { role: "Workshops Director", names: ["Sonia Teo"] },
            { role: "Officers", names: ["Kaitlyn Wu", "Hillary Nguyen", "Nancy Her"] },
        ],
    },
    {
        year: "2024-25",
        roles: [
            { role: "Co-Presidents", names: ["Tiffany Zheng", "Edward Ng"] },
            { role: "Design Directors", names: ["Stephanie Ton", "Bethany Kim"] },
            { role: "Dev Director", names: ["Coco Li"] },
            { role: "Officers", names: ["Frederick Zhang", "Rose Bonhomme", "Sahithi Lingampalli"] },
        ],
    },
    {
        year: "2023-24",
        roles: [
            { role: "Co-Presidents", names: ["Will Hsieh", "Michael Shi"] },
            { role: "Design Directors", names: ["Victoria Nguyen", "Tiffany Zheng"] },
            { role: "Dev Directors", names: ["Edward Ng", "Frederick Zhang"] },
            { role: "Officers", names: ["Jeremy Baum", "Stephanie Ton"] },
        ],
    },
]
