import type { IconName } from "@/components/Icon";

export type AudienceId = "parents" | "villages" | "schools" | "localities" | "donors" | "government";

export type Audience = {
  id: AudienceId;
  icon: IconName;
  role: string;
  goal: string;
  analogy: string;
  actions: string[];
  focusStages: string[];
};

export const audiences: Audience[] = [
  {
    id: "parents",
    icon: "users",
    role: "Parents & carers",
    goal: "A happy, healthy child at home",
    analogy: "You are the child's first school and first playground, open every day.",
    actions: [
      "Know what to expect at each age, so small worries don't become big ones.",
      "Talk, read and play daily; it builds the brain more than any toy or screen.",
      "Keep up with checkups, vaccines and good food from pregnancy onwards.",
      "Listen to your child's feelings and keep conversations open as they grow.",
    ],
    focusStages: ["pre-birth", "0-3", "3-6", "6-9", "9-12", "12-15", "15-18"],
  },
  {
    id: "villages",
    icon: "wheat",
    role: "Village leaders",
    goal: "A Child Friendly Village",
    analogy: "A village is like a big family courtyard: every adult keeps an eye on every child.",
    actions: [
      "Make sure every pregnancy is registered and every birth is recorded.",
      "Track Anganwadi attendance, vaccination and nutrition for under-6s.",
      "Get every child into school and keep them there; act on dropouts early.",
      "Stand firm against child marriage and child labour.",
      "Hold a regular Bal Sabha so children can tell the panchayat what they need.",
    ],
    focusStages: ["pre-birth", "0-3", "3-6", "6-9", "9-12", "12-15", "15-18"],
  },
  {
    id: "schools",
    icon: "school",
    role: "School leaders",
    goal: "A Child Friendly School",
    analogy: "A good school is like a greenhouse: the right warmth and safety let every plant grow at its own pace.",
    actions: [
      "Make the campus safe: no corporal punishment, a clear child-protection policy.",
      "Keep clean water and separate, working toilets for girls and boys.",
      "Spot learning, health or emotional difficulties early and support the child.",
      "Make time for play, sport, arts and a real student voice in decisions.",
      "Partner with parents through regular, friendly meetings.",
    ],
    focusStages: ["3-6", "6-9", "9-12", "12-15", "15-18"],
  },
  {
    id: "localities",
    icon: "building",
    role: "City locality leaders",
    goal: "A Child Friendly Locality",
    analogy: "A neighbourhood should work like a safe playground with a few streets in it, not the other way round.",
    actions: [
      "Create safe parks, play areas and walkable routes to school.",
      "Improve street lighting and traffic safety near schools and homes.",
      "Support crèches and day care for working parents.",
      "Make sure residents know to call 1098 (Childline) or 112 if a child is at risk.",
      "Invite children and teens to share ideas at ward and society meetings.",
    ],
    focusStages: ["0-3", "3-6", "6-9", "9-12", "12-15", "15-18"],
  },
  {
    id: "donors",
    icon: "handCoins",
    role: "Donors & CSR partners",
    goal: "Funding that reaches every child",
    analogy: "Funding a childhood is like watering a tree at its roots: the earlier and steadier it comes, the stronger the tree grows.",
    actions: [
      "Fund the early years first: pregnancy and ages 0–6 give the highest return of any stage.",
      "Back proven, community-led programmes and fund them for several years, not one season.",
      "Pay for the unglamorous essentials: Anganwadi kits, toilets, reading material, trained workers.",
      "Ask for simple outcome data, such as anaemia rates or Grade 3 reading levels, and share it openly.",
      "Work with panchayats, schools and the government system, not around them.",
    ],
    focusStages: ["pre-birth", "0-3", "3-6", "6-9", "9-12", "12-15", "15-18"],
  },
  {
    id: "government",
    icon: "landmark",
    role: "Government leaders",
    goal: "A Child Friendly District",
    analogy: "Government is the irrigation canal: it carries help to every field, but only if each channel is kept open.",
    actions: [
      "Make sure every child is covered by ICDS, school meals and full immunisation, with no gaps.",
      "Review simple district dashboards every month: births registered, anaemia, stunting, enrolment, dropouts.",
      "Fill vacancies for Anganwadi workers, ASHAs, ANMs and teachers, and train them well.",
      "Enforce laws against child marriage and child labour, and keep Childline 1098 well staffed.",
      "Put children in the budget: track spending on children across departments each year.",
    ],
    focusStages: ["pre-birth", "0-3", "3-6", "6-9", "9-12", "12-15", "15-18"],
  },
];

export function getAudience(id: string): Audience | undefined {
  return audiences.find((a) => a.id === id);
}
