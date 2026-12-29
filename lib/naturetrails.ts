import type { EnquiryType } from "@/lib/enquiry";

export const NATURE_TRAILS_PATH = "/naturetrails";

/** Phone habits, and what the forest offers instead. */
export const swaps = [
  { from: "Notifications", to: "A langur's alarm call, and everyone going quiet" },
  { from: "Scrolling", to: "Reading fresh tracks in the mud" },
  { from: "Group chats", to: "An hour of walking and talking with your parents" },
];

export type Sky = "dawn" | "morning" | "day" | "noon" | "dusk" | "night";

/** An example day. Real timings depend on the park and the season. */
export const day: { time: string; sky: Sky; title: string; text: string }[] = [
  {
    time: "5:30 am",
    sky: "dawn",
    title: "Phones off, shoes on",
    text: "Every phone goes into the bag, parents' too. The forest is loudest at first light.",
  },
  {
    time: "6:30 am",
    sky: "morning",
    title: "Into the national park",
    text: "Look for deer, birds, tracks and, with luck, a tiger. Whoever stays quietest sees the most.",
  },
  {
    time: "10:00 am",
    sky: "day",
    title: "The trek",
    text: "Walk a permitted trail at the pace of the slowest person. Teens take turns to lead.",
  },
  {
    time: "1:00 pm",
    sky: "noon",
    title: "Lunch in the shade",
    text: "Everyone serves someone else. All the waste goes back in the bag.",
  },
  {
    time: "4:30 pm",
    sky: "dusk",
    title: "Twenty quiet minutes",
    text: "Pick a spot, sit still and write or draw what you notice. Then share one thing with your family.",
  },
  {
    time: "7:30 pm",
    sky: "night",
    title: "Stars and stories",
    text: "Parents tell a story from when they were young. Teens find the first constellation.",
  },
];

export type Specimen = "pugmark" | "banyan" | "langur" | "termite" | "leaf" | "stars";

export const lessons: { specimen: Specimen; title: string; see: string; learn: string }[] = [
  {
    specimen: "pugmark",
    title: "Pugmarks",
    see: "A print in the dust shows who passed and which way they went.",
    learn: "Look closely before you decide.",
  },
  {
    specimen: "langur",
    title: "Alarm calls",
    see: "When a langur spots a tiger from the treetops, its call warns the deer below.",
    learn: "Look out for each other.",
  },
  {
    specimen: "banyan",
    title: "The banyan",
    see: "Its hanging roots reach the ground and become new trunks that hold the tree up.",
    learn: "Those you support will support you.",
  },
  {
    specimen: "termite",
    title: "Termite mounds",
    see: "Tiny insects build a tower taller than you, one mouthful of soil at a time.",
    learn: "Small efforts add up.",
  },
  {
    specimen: "leaf",
    title: "Fallen leaves",
    see: "Last year's leaves are this year's soil. The forest has no dustbin.",
    learn: "Waste nothing.",
  },
  {
    specimen: "stars",
    title: "A dark sky",
    see: "Away from city lights, you see stars whose light set out before you were born.",
    learn: "Stay curious. Stay humble.",
  },
];

export const reasons: { figure: string; title: string; text: string; ref: number }[] = [
  {
    figure: "120 minutes",
    title: "Trekking builds body and mind",
    text: "In a survey of nearly 20,000 people in England, those who spent at least two hours a week in nature were more likely to report good health and wellbeing.",
    ref: 1,
  },
  {
    figure: "20 minutes",
    title: "Families grow closer",
    text: "In a small study, mothers and daughters got along better after a 20-minute walk among trees than after the same walk in a shopping mall.",
    ref: 2,
  },
  {
    figure: "5 days",
    title: "Faces beat screens",
    text: "After five days at an outdoor camp without screens, preteens improved more at reading other people's emotions than classmates who stayed at school.",
    ref: 3,
  },
];

export const references: { text: string; source: string; href: string }[] = [
  {
    text: "Spending at least 120 minutes a week in nature is associated with good health and wellbeing",
    source: "White et al., Scientific Reports, 2019",
    href: "https://doi.org/10.1038/s41598-019-44097-3",
  },
  {
    text: "Mother–daughter walks in an arboretum and a mall (27 pairs)",
    source: "Izenstark and Ebata, University of Illinois, 2017",
    href: "https://www.eurekalert.org/news-releases/858985",
  },
  {
    text: "Five days at outdoor education camp without screens improves preteen skills with nonverbal emotion cues",
    source: "Uhls et al., Computers in Human Behavior, 2014",
    href: "https://doi.org/10.1016/j.chb.2014.05.036",
  },
  {
    text: "Do experiences with nature promote learning?",
    source: "Kuo, Barnes and Jordan, Frontiers in Psychology, 2019",
    href: "https://doi.org/10.3389/fpsyg.2019.00305",
  },
  {
    text: "No mobile phones on Corbett safaris",
    source: "Free Press Journal",
    href: "https://www.freepressjournal.in/amp/india/uttarakhand-news-no-mobile-phones-on-corbett-safaris-as-park-enforces-supreme-court-order",
  },
];

export type GroupScene = "school" | "society" | "friends";

export const groups: { scene: GroupScene; type: EnquiryType; title: string; text: string; cta: string }[] = [
  {
    scene: "school",
    type: "schools",
    title: "Via school",
    text: "Classmates and their parents, outside the classroom together.",
    cta: "Plan with my school",
  },
  {
    scene: "society",
    type: "localities",
    title: "Via housing society",
    text: "Neighbours who share a lift, now sharing a trail.",
    cta: "Plan with my society",
  },
  {
    scene: "friends",
    type: "parents",
    title: "Via friend circle",
    text: "A few families who already know each other. The easiest way to start.",
    cta: "Plan with my friends",
  },
];

export const packing = [
  "Closed shoes you have already walked in",
  "Clothes in greens and browns",
  "A cap and a light rain layer",
  "A refillable water bottle",
  "A notebook and pencil",
  "Any medicines you need",
];
