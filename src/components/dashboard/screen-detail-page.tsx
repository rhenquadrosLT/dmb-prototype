"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { ErrorState, LoadingState } from "@/components/shared/async-state";
import { BoardRenderer } from "@/components/shared/board-renderer";
import { PageHeader } from "@/components/shared/page-header";
import { RightPreviewPanel } from "@/components/shared/right-preview-panel";
import { StatusPill } from "@/components/shared/status-pill";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useLocationQuery, useTemplateQuery } from "@/hooks/queries";

interface ScreenDetailPageProps {
  locationId: string;
}

export function ScreenDetailPage({ locationId }: ScreenDetailPageProps) {
  const locationQuery = useLocationQuery(locationId);

  const templateId = locationQuery.data?.screens[0]?.templateId;
  const templateQuery = useTemplateQuery(templateId ?? "");

  if (locationQuery.isLoading || (templateId && templateQuery.isLoading)) {
    return <LoadingState label="Loading screen detail..." />;
  }

  if (locationQuery.isError || !locationQuery.data) {
    return <ErrorState onRetry={() => locationQuery.refetch()} label="Location not found." />;
  }

  const location = locationQuery.data;
  const firstScreen = location.screens[0];

  return (
    <div className="space-y-4">
      <PageHeader
        eyebrow="Screen Detail"
        title={location.name}
        description="Live rendered board view and operational screen metadata."
        actions={
          <Button asChild variant="outline" size="sm">
            <Link href="/screens">
              <ArrowLeft className="h-4 w-4" />
              Back to Directory
            </Link>
          </Button>
        }
      />

      <div className="grid gap-4 xl:grid-cols-[380px_minmax(0,1fr)]">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Screen Metadata</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Screen</span>
              <span>{firstScreen.name}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Status</span>
              <StatusPill status={firstScreen.status} />
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Template</span>
              <span>{firstScreen.templateId}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Uptime</span>
              <span>{firstScreen.uptimeHours}h</span>
            </div>
            <div className="space-y-1 pt-2">
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Active 86</p>
              {firstScreen.active86ItemIds.length === 0 ? (
                <p className="text-xs text-muted-foreground">No active 86 items.</p>
              ) : (
                firstScreen.active86ItemIds.map((itemId) => (
                  <p key={itemId} className="rounded-md bg-orange-100 px-2 py-1 text-xs text-orange-700">
                    {itemId}
                  </p>
                ))
              )}
            </div>
          </CardContent>
        </Card>

        <RightPreviewPanel title="Live Screen Preview" subtitle="Same renderer as builder preview">
          {templateQuery.data ? (
            <BoardRenderer template={templateQuery.data} unavailableItemIds={firstScreen.active86ItemIds} />
          ) : (
            <p className="text-sm text-muted-foreground">No template data available.</p>
          )}
        </RightPreviewPanel>
      </div>
    </div>
  );
}
