import { Boxes, Clapperboard, FileClock, LayoutDashboard, Plug, ScrollText, Settings, Shapes, Tv } from "lucide-react";

export const dashboardNavigation = [
  { href: "/overview", label: "Overview", icon: LayoutDashboard },
  { href: "/builder/template-breakfast-main", label: "Builder", icon: Shapes },
  { href: "/catalog", label: "Catalog", icon: Boxes },
  { href: "/screens", label: "Screens", icon: Tv },
  { href: "/publishing", label: "Publishing", icon: Clapperboard },
  { href: "/approvals", label: "Approvals", icon: FileClock },
  { href: "/integrations", label: "Integrations", icon: Plug },
  { href: "/audit", label: "Audit", icon: ScrollText },
  { href: "/settings", label: "Settings", icon: Settings }
];
