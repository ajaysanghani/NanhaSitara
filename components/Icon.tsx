import {
  ArrowLeft,
  ArrowRight,
  Blocks,
  BookOpen,
  Building2,
  HandCoins,
  Heart,
  HeartHandshake,
  Info,
  Landmark,
  MessageCircle,
  MonitorOff,
  Salad,
  School,
  ShieldCheck,
  Sprout,
  Users,
  Wheat,
  type LucideProps,
} from "lucide-react";

const icons = {
  arrowLeft: ArrowLeft,
  arrowRight: ArrowRight,
  blocks: Blocks,
  bookOpen: BookOpen,
  building: Building2,
  handCoins: HandCoins,
  heart: Heart,
  heartHandshake: HeartHandshake,
  info: Info,
  landmark: Landmark,
  message: MessageCircle,
  monitorOff: MonitorOff,
  salad: Salad,
  school: School,
  shield: ShieldCheck,
  sprout: Sprout,
  users: Users,
  wheat: Wheat,
};

export type IconName = keyof typeof icons;

export function Icon({ name, ...props }: { name: IconName } & LucideProps) {
  const Component = icons[name];
  return <Component aria-hidden="true" {...props} />;
}
