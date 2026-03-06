import { ReactNode } from "react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface RightPreviewPanelProps {
  title?: string;
  subtitle?: string;
  controls?: ReactNode;
  children: ReactNode;
  pulse?: boolean;
}

export function RightPreviewPanel({
  title = "Live Preview",
  subtitle = "Rendered with production board engine",
  controls,
  children,
  pulse = false
}: RightPreviewPanelProps) {
  return (
    <Card className="sticky top-20 border-none bg-card shadow-[0_12px_35px_-20px_rgba(8,47,73,0.55)]">
      <CardHeader className="space-y-3 border-b border-border/60 pb-3">
        <div className="flex items-center justify-between gap-3">
          <div>
            <CardTitle className="text-base font-semibold">{title}</CardTitle>
            <p className="text-xs text-muted-foreground">{subtitle}</p>
          </div>
          {controls}
        </div>
      </CardHeader>
      <CardContent className="p-4">
        <div className={pulse ? "animate-preview-pulse" : undefined}>{children}</div>
      </CardContent>
    </Card>
  );
}
