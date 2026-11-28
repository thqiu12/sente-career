import {
  Buildings,
  ChartBar,
  Desktop,
  GameController,
  Gear,
  ShoppingBag,
  Truck,
} from "@phosphor-icons/react/dist/ssr";

const icons = {
  monitor: Desktop,
  gear: Gear,
  chart: ChartBar,
  truck: Truck,
  bag: ShoppingBag,
  building: Buildings,
  game: GameController,
};

export function IndustryIcon({ name, className }: { name: string; className?: string }) {
  const Icon = icons[name as keyof typeof icons] ?? Buildings;
  return <Icon size={30} weight="light" className={className} aria-hidden />;
}
