export type Stage = {
  slug: string;
  title: string;
  ages: string;
  analogy: string;
  summary: string;
  milestones: string[];
  parentTips: string[];
};

export const stages: Stage[] = [
  {
    slug: "pre-birth",
    title: "Pre-birth",
    ages: "Conception to birth",
    analogy: "Like a house being built: the foundation and walls come before the rooms are furnished.",
    summary:
      "In about 40 weeks, one cell becomes a baby with a brain, heart, and senses. Most major organs form in the first trimester; the rest grow and mature afterwards.",
    milestones: [
      "Weeks 5–8: heart begins to beat; neural tube (future brain and spine) closes.",
      "Weeks 12–16: fingers and toes form; baby moves, though parents usually can't feel it yet.",
      "Weeks 18–22: baby hears sounds, including the mother's voice and heartbeat.",
      "Weeks 24–28: eyes open; reacts to light and sound; hiccups and sleep cycles appear.",
      "Weeks 32–40: brain grows rapidly; baby practices sucking, swallowing and breathing.",
    ],
    parentTips: [
      "Regular antenatal checkups, a balanced diet, and folic acid support healthy development.",
      "Avoid alcohol, tobacco and unprescribed medicines during pregnancy.",
      "Talking, singing and reading aloud let the baby recognise your voice after birth.",
      "Manage stress and get enough sleep; a calm environment supports growth.",
    ],
  },
  {
    slug: "0-3",
    title: "Infancy",
    ages: "0–3 years",
    analogy: "Like a sponge in a new city: every sight, sound and face is soaked up to learn how the world works.",
    summary:
      "The fastest brain growth of life happens here. Babies learn through their senses, touch and close relationships with caregivers.",
    milestones: [
      "0–3 months: lifts head on tummy time, smiles socially, follows objects with eyes.",
      "4–6 months: rolls over, babbles, reaches for and grasps toys.",
      "7–12 months: sits without support, crawls, says first sounds like 'ma-ma', understands 'no'.",
      "12–18 months: walks, uses a few words, points to show interest, feeds self with a spoon.",
      "18–36 months: runs, climbs stairs, uses two-word then short sentences, begins pretend play.",
    ],
    parentTips: [
      "Respond quickly and warmly to cries; secure attachment builds trust.",
      "Read, sing and name everyday objects; conversation is the best early lesson.",
      "Offer safe floor time for movement and tummy time daily.",
      "Keep screens minimal; real-world talk and play matter more at this age.",
      "Keep routines for sleep and meals; predictability calms toddlers.",
    ],
  },
  {
    slug: "3-6",
    title: "Early Childhood",
    ages: "3–6 years",
    analogy: "Like a young gardener: they plant ideas through play, and friendships and language grow like sprouts.",
    summary:
      "Children gain independence, imagination and social skills. Play is their main way of learning and making sense of feelings.",
    milestones: [
      "3–4 years: speaks in full sentences, takes turns briefly, dresses with help.",
      "4–5 years: tells simple stories, follows 3-step instructions, plays cooperatively.",
      "5–6 years: counts and recognises some letters, writes some letters, handles basic self-care.",
      "Throughout: imagination grows; children ask many 'why' questions and test rules.",
    ],
    parentTips: [
      "Let them play freely; unstructured play builds problem-solving and creativity.",
      "Name feelings ('you're frustrated') to build emotional vocabulary.",
      "Give simple choices and chores to build confidence and responsibility.",
      "Read together daily; ask what they think will happen next.",
    ],
  },
  {
    slug: "6-9",
    title: "Middle Childhood",
    ages: "6–9 years",
    analogy: "Like a builder learning tools: they master skills one by one and enjoy seeing things work.",
    summary:
      "Logical thinking, reading and friendships develop. Children begin to compare themselves with others, so encouragement matters.",
    milestones: [
      "Reading moves from letters to words to short books; writing becomes more fluent.",
      "Understands cause and effect and simple maths like addition and subtraction.",
      "Forms close friendships; learns rules of games and fairness.",
      "Gains hobbies and interests; attention span lengthens to 20–30 minutes.",
    ],
    parentTips: [
      "Praise effort, not only results, to build a growth mindset.",
      "Read aloud together even after they can read alone.",
      "Encourage a few activities (sport, music, art) without over-scheduling.",
      "Talk about friendships and gently help them solve conflicts.",
    ],
  },
  {
    slug: "9-12",
    title: "Late Childhood",
    ages: "9–12 years",
    analogy: "Like a sailor learning the stars: they start navigating on their own, with a compass from home.",
    summary:
      "Abstract thinking begins, identity forms, and peer influence rises. Puberty may start, especially for girls around 9–12.",
    milestones: [
      "Thinks more logically about rules, fairness and consequences.",
      "Reads for longer periods and enjoys complex stories and information.",
      "Physical changes begin; body image and privacy become important.",
      "Peer groups matter more; they may test family rules or copy friends.",
    ],
    parentTips: [
      "Keep communication open; talk about changes in the body before they arrive.",
      "Allow age-appropriate responsibility like managing pocket money or homework.",
      "Know their friends and online activity; talk about safety and respect.",
      "Keep sleep and physical activity steady; they need about 9–12 hours of sleep.",
    ],
  },
  {
    slug: "12-15",
    title: "Early Adolescence",
    ages: "12–15 years",
    analogy: "Like a new engine being tuned: the power surges fast, and the controls take time to catch up.",
    summary:
      "Puberty brings rapid physical, emotional and social change. Identity, independence and self-image are strongly in focus.",
    milestones: [
      "Growth spurts; hormones shift mood and sleep patterns.",
      "Abstract thinking grows; questions about values, fairness and ethics increase.",
      "Seeks independence and privacy; may argue more with parents.",
      "Friendships and romantic interest become significant; peer approval matters.",
    ],
    parentTips: [
      "Stay connected with calm conversations, even when they pull away.",
      "Set clear expectations and explain the reasons behind them.",
      "Watch for signs of stress, low mood or withdrawal and seek help early if needed.",
      "Model healthy screen use, sleep and exercise yourself.",
    ],
  },
  {
    slug: "15-18",
    title: "Late Adolescence",
    ages: "15–18 years",
    analogy: "Like a bird testing its wings: they practise flying on their own while knowing the nest is still there.",
    summary:
      "Teens build a clearer identity, plan for the future and prepare for adult responsibilities such as study, work and relationships.",
    milestones: [
      "Thinks about long-term goals, careers and personal values.",
      "Makes more independent decisions; judgement improves but risk-taking can still rise.",
      "Develops deeper, more stable relationships and understanding of others.",
      "Handles more responsibility: part-time work, managing time, budgeting.",
    ],
    parentTips: [
      "Shift from directing to advising; ask their opinion before deciding.",
      "Discuss safety, relationships, money and online life openly and without judgement.",
      "Support their interests and plans, even when they differ from yours.",
      "Be available for emotional support; mental health matters as much as grades.",
    ],
  },
];

export function getStage(slug: string): Stage | undefined {
  return stages.find((stage) => stage.slug === slug);
}
