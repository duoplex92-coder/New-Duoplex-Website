import {
  BadgeDollarSign,
  Clapperboard,
  ClipboardCheck,
  Cloud,
  Code2,
  Compass,
  Cpu,
  Film,
  Layout,
  Megaphone,
  Palette,
  PenTool,
  Rocket,
  Search,
  Server,
  ShoppingCart,
  Store,
  Target,
  TrendingUp,
  Wand2,
  type LucideIcon,
} from "lucide-react";

export const serviceIcons = {
  "content-design": PenTool,
  "ui-ux-design": Layout,
  "motion-design": Film,
  "ai-design-automation": Wand2,
  "frontend-engineering": Code2,
  "backend-automation": Server,
  "ai-agents-llm": Cpu,
  "cloud-security": Cloud,
  "paid-traffic": Megaphone,
  "funnel-optimization": Target,
  "creative-motion": Clapperboard,
  "ecommerce-growth": ShoppingCart,
  "amazon-account-management": Store,
  "amazon-listing-optimization": Search,
  "amazon-ppc": BadgeDollarSign,
  "amazon-launch-growth": Rocket,
  design: Palette,
  development: Code2,
  "marketing-growth": TrendingUp,
  "amazon-growth": Store,
  compass: Compass,
  clipboard: ClipboardCheck,
  rocket: Rocket,
} as const;

export type ServiceIconName = keyof typeof serviceIcons;

export function getServiceIcon(name: ServiceIconName | string): LucideIcon {
  return serviceIcons[name as ServiceIconName] ?? Layout;
}
