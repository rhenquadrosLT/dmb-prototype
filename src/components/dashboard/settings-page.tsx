"use client";

import { useSessionStore } from "@/store/session-store";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function SettingsPage() {
  const role = useSessionStore((state) => state.role);

  return (
    <div className="space-y-4">
      <PageHeader
        eyebrow="Settings"
        title="Brand and Access Settings"
        description="RBAC, timezone defaults, and operational preferences for this tenant."
      />
      <Card>
        <CardHeader>
          <CardTitle className="text-sm">Current Session</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm">
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Role</span>
            <span>{role.replaceAll("_", " ")}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Tenant</span>
            <span>Burger Palace UK</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Locale</span>
            <span>en-GB</span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
