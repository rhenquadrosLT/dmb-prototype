import { ReactNode } from "react";

import { Card, CardContent } from "@/components/ui/card";

interface FilterBarProps {
  children: ReactNode;
}

export function FilterBar({ children }: FilterBarProps) {
  return (
    <Card className="border-none bg-card/90 shadow-sm">
      <CardContent className="flex flex-wrap items-end gap-3 p-4">{children}</CardContent>
    </Card>
  );
}
