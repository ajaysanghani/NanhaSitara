import type { IconName } from "@/components/Icon";
import type { AudienceId } from "@/lib/audiences";

export type Programme = {
  slug: string;
  icon: IconName;
  title: string;
  tagline: string;
  ageLabel: string;
  analogy: string;
  summary: string;
  stages: string[];
  why: string[];
  practices: string[];
  roles: Partial<Record<AudienceId, string>>;
  note?: string;
};

export const programmes: Programme[] = [
  {
    slug: "nutrition-for-mothers",
    icon: "salad",
    title: "Nutrition for Mothers",
    tagline: "Strong mothers, strong beginnings.",
    ageLabel: "Pregnancy to age 2",
    analogy: "A mother's diet is the first meal a child ever eats: it is the soil the seed grows in.",
    summary:
      "The first 1,000 days, from conception to a child's second birthday, shape lifelong health. This programme helps families and communities make sure mothers eat well, stay free of anaemia and are supported to breastfeed.",
    stages: ["pre-birth", "0-3"],
    why: [
      "The first 1,000 days shape a child's growth, immunity and brain development for life.",
      "Anaemia in pregnancy raises the risk of low birth weight and premature birth.",
      "Good nutrition while breastfeeding protects both mother and baby.",
    ],
    practices: [
      "Eat a varied plate every day: grains, pulses, vegetables, fruit, milk or curd, and eggs, fish or meat if you eat them.",
      "Take iron-folic acid and calcium tablets as prescribed during antenatal care.",
      "Have haemoglobin and weight checked at every antenatal visit.",
      "Eat a little extra and rest more; avoid alcohol and tobacco completely.",
      "Breastfeed within the first hour of birth and exclusively for six months, and keep eating well while you do.",
    ],
    roles: {
      parents: "Share meals and chores so the mother eats well and rests.",
      villages: "Track take-home rations, IFA tablets and anaemia checks with the Anganwadi worker and ASHA.",
      schools: "Teach adolescents about nutrition and anaemia, years before they become parents.",
      localities: "Run nutrition camps and support breastfeeding spaces at workplaces and markets.",
      donors: "Fund nutrition kits, anaemia screening and training for ASHAs and Anganwadi workers.",
      government: "Keep take-home rations, IFA supply and PMMVY payments reaching every pregnant woman on time.",
    },
    note: "General guidance only. Follow your doctor's or ANM's advice for your own pregnancy.",
  },
  {
    slug: "garbha-sanskar",
    icon: "sprout",
    title: "Garbha Sanskar",
    tagline: "A calm, caring pregnancy.",
    ageLabel: "Pregnancy",
    analogy: "Like tending a lamp in a quiet room: a steady, peaceful setting helps the flame burn bright.",
    summary:
      "Garbha Sanskar is India's tradition of caring for the mind and spirit during pregnancy. We focus on the parts modern care also supports: low stress, healthy routines, bonding with the baby and strong family support.",
    stages: ["pre-birth"],
    why: [
      "Long-term high stress in pregnancy is linked with poorer outcomes for mother and baby.",
      "From around 18–20 weeks babies hear sounds, and after birth they recognise their mother's voice.",
      "Family support during pregnancy lowers the risk of maternal depression.",
    ],
    practices: [
      "Talk, sing, read or play gentle music for the baby every day.",
      "Practise slow breathing, meditation or prayer to stay calm.",
      "Do prenatal yoga or daily walks, only with your doctor's approval.",
      "Keep regular sleep and meal times, with fresh, home-cooked food.",
      "Involve the father and family: share joy, not pressure.",
    ],
    roles: {
      parents: "Set aside a calm time each day to connect with the baby together.",
      villages: "Hold group sessions for pregnant women with the ASHA and elders, alongside antenatal checkups.",
      localities: "Offer community spaces for prenatal yoga and expecting-parent circles.",
      donors: "Support group antenatal sessions and counselling for mothers at risk of depression.",
      government: "Add stress and mental-health screening to routine antenatal checkups.",
    },
    note: "Garbha Sanskar complements medical antenatal care. It never replaces checkups, scans or a doctor's advice.",
  },
  {
    slug: "mobile-mukt-childhood",
    icon: "monitorOff",
    title: "Mobile Mukt Childhood",
    tagline: "Real play over screen time.",
    ageLabel: "0–18, especially under 6",
    analogy: "A phone is like sugar: a little at the right age is fine, but it can never replace a real meal.",
    summary:
      "Children grow through talk, touch, movement and play. This programme helps families, schools and communities keep early childhood screen-free and teach older children balanced digital habits.",
    stages: ["0-3", "3-6", "6-9", "9-12", "12-15", "15-18"],
    why: [
      "Young children learn language best from face-to-face conversation, not from screens.",
      "The WHO advises no sedentary screen time for children under two, and no more than an hour a day for ages 2–4.",
      "Heavy screen use is linked with poorer sleep, less physical activity and weaker attention.",
    ],
    practices: [
      "No screens under two; under one hour a day of good content for ages 2–5, watched together.",
      "Keep meals, bedrooms and the hour before bed phone-free for everyone.",
      "Swap screen time for outdoor play, books, music and small household tasks.",
      "Agree a family media plan with older children instead of banning everything.",
      "Parents go first: put your phone away when your child is talking to you.",
    ],
    roles: {
      parents: "Model it: phone down at meals and whenever your child talks to you.",
      villages: "Declare daily mobile-free hours and open playgrounds and libraries for children.",
      schools: "Keep classrooms phone-free and teach safe, balanced digital habits.",
      localities: "Run phone-free play streets and weekend hobby clubs.",
      donors: "Fund playgrounds, toy libraries and community reading spaces as real alternatives to screens.",
      government: "Issue clear screen-time guidance for Anganwadis and schools, and keep public play spaces open.",
    },
  },
  {
    slug: "foundational-learning",
    icon: "blocks",
    title: "Foundational Learning",
    tagline: "Every child reading and counting by age 8.",
    ageLabel: "3–9 years",
    analogy: "Reading and numbers are the foundation of a house: everything built later stands on them.",
    summary:
      "Children who read with understanding and handle basic numbers by Grade 3 keep learning for life. This programme brings home, school and community together around simple, play-based foundational literacy and numeracy.",
    stages: ["3-6", "6-9"],
    why: [
      "Children who can't read with understanding by Grade 3 often fall further behind every year.",
      "India's NEP 2020 treats ages 3–8 as the foundational stage, and the NIPUN Bharat mission aims for reading and maths skills by the end of Grade 3.",
      "Play-based early learning builds language, number sense and confidence together.",
    ],
    practices: [
      "Read aloud daily in the child's home language and talk about the pictures.",
      "Use everyday counting: steps, rotis, coins, sharing fruit.",
      "Play rhymes, songs, puzzles and building games.",
      "Ask the teacher what your child can read and count now, and what comes next.",
      "Celebrate small progress; never shame mistakes.",
    ],
    roles: {
      parents: "Spend 15 minutes a day on stories and counting games.",
      villages: "Check whether every Grade 3 child can read a short text, and run reading camps for those who can't yet.",
      schools: "Teach at the child's level, assess simply and often, and use play-based materials.",
      localities: "Open community reading corners and volunteer storytelling sessions.",
      donors: "Fund graded books in local languages, teaching materials and teacher training.",
      government: "Run regular foundational learning assessments under NIPUN Bharat and act on the results.",
    },
  },
  {
    slug: "conscious-parenting",
    icon: "heartHandshake",
    title: "Conscious Parenting",
    tagline: "Calm, connected, consistent.",
    ageLabel: "All ages",
    analogy: "Be the thermostat, not the thermometer: set the calm temperature instead of reacting to it.",
    summary:
      "Conscious parenting means noticing our own reactions and responding to children with warmth and clear limits. It strengthens the parent–child bond and teaches children to manage their own emotions.",
    stages: ["pre-birth", "0-3", "3-6", "6-9", "9-12", "12-15", "15-18"],
    why: [
      "Warm, responsive relationships are the strongest protection for a child's mental health.",
      "Harsh punishment builds fear and aggression; it rarely teaches the lesson we intend.",
      "Children learn to manage emotions by watching how the adults around them manage theirs.",
    ],
    practices: [
      "Pause before reacting: breathe, then respond.",
      "Connect before you correct: get down to the child's level and name the feeling.",
      "Set clear, kind limits and hold them consistently.",
      "Repair after conflict: say sorry when you get it wrong.",
      "Look after yourself; a calm parent needs rest and support too.",
    ],
    roles: {
      parents: "Notice one trigger this week and practise a calm response to it.",
      villages: "Start parent circles through self-help groups or Anganwadi meetings.",
      schools: "Use positive discipline in class and run parenting workshops at PTMs.",
      localities: "Host parenting talks and peer-support groups in community halls.",
      donors: "Fund trained parenting facilitators and peer-support groups in villages and slums.",
      government: "Build parenting guidance into home visits by Anganwadi workers and ASHAs.",
    },
  },
];

export function getProgramme(slug: string): Programme | undefined {
  return programmes.find((p) => p.slug === slug);
}

export function programmesForStage(stageSlug: string): Programme[] {
  return programmes.filter((p) => p.stages.includes(stageSlug));
}

export function programmesForAudience(id: AudienceId): Programme[] {
  return programmes.filter((p) => p.roles[id]);
}
