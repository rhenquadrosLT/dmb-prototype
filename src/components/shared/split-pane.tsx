import { ReactNode } from "react";

import { cn } from "@/lib/utils";

interface SplitPaneProps {
  left: ReactNode;
  right: ReactNode;
  className?: string;
}

export function SplitPane({ left, right, className }: SplitPaneProps) {
  return (
    <div className={cn("grid gap-4 xl:grid-cols-[minmax(0,1fr)_minmax(420px,560px)]", className)}>
      <div className="min-w-0">{left}</div>
      <div className="min-w-0">{right}</div>
    </div>
  );
}
