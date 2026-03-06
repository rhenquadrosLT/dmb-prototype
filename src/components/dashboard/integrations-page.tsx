"use client";

import { ErrorState, LoadingState } from "@/components/shared/async-state";
import { PageHeader } from "@/components/shared/page-header";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useSyncHealthQuery } from "@/hooks/queries";
import { canSeeIntegrations } from "@/lib/permissions";
import { useSessionStore } from "@/store/session-store";

export function IntegrationsPage() {
  const role = useSessionStore((state) => state.role);
  const query = useSyncHealthQuery();

  if (!canSeeIntegrations(role)) {
    return (
      <Card>
        <CardContent className="p-6 text-sm text-muted-foreground">
          Current role does not have access to POS integration health.
        </CardContent>
      </Card>
    );
  }

  if (query.isLoading) {
    return <LoadingState label="Loading integration health..." />;
  }

  if (query.isError || !query.data) {
    return <ErrorState onRetry={() => query.refetch()} label="Unable to load connector health." />;
  }

  return (
    <div className="space-y-4">
      <PageHeader
        eyebrow="Integrations"
        title="POS Connector Health"
        description="Connector status, error rates, and sync freshness by integration source."
      />
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm text-muted-foreground">Healthy Locations</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-semibold">{query.data.healthy}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm text-muted-foreground">Degraded Locations</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-semibold">{query.data.degraded}</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-sm">Connector Status</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {query.data.connectors.map((connector) => (
            <div key={connector.name} className="flex flex-wrap items-center justify-between gap-2 rounded-md border p-3 text-sm">
              <div>
                <p className="font-semibold">{connector.name}</p>
                <p className="text-xs text-muted-foreground">Last sync {connector.lastSync}</p>
              </div>
              <div className="flex items-center gap-2">
                <Badge className={connector.status === "healthy" ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"}>
                  {connector.status}
                </Badge>
                <span className="text-xs text-muted-foreground">Error rate {connector.errorRate}%</span>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
