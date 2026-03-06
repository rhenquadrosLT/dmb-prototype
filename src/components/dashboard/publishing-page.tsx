"use client";

import { formatDistanceToNowStrict } from "date-fns";

import { ErrorState, LoadingState } from "@/components/shared/async-state";
import { DataColumn, DataTable } from "@/components/shared/data-table";
import { PageHeader } from "@/components/shared/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { usePublishRecordsQuery } from "@/hooks/queries";
import { canPublishAll } from "@/lib/permissions";
import { useSessionStore } from "@/store/session-store";
import { PublishRecord } from "@/types/domain";

export function PublishingPage() {
  const role = useSessionStore((state) => state.role);
  const query = usePublishRecordsQuery();

  if (query.isLoading) {
    return <LoadingState label="Loading publish timeline..." />;
  }

  if (query.isError || !query.data) {
    return <ErrorState onRetry={() => query.refetch()} label="Unable to load publishing records." />;
  }

  const columns: DataColumn<PublishRecord>[] = [
    { key: "id", header: "ID", render: (row) => row.id },
    {
      key: "mode",
      header: "Mode",
      render: (row) => <span className="capitalize">{row.mode.replaceAll("_", " ")}</span>
    },
    { key: "scope", header: "Target", render: (row) => row.targetScope },
    { key: "user", header: "Publisher", render: (row) => row.createdBy },
    {
      key: "created",
      header: "Created",
      render: (row) => (
        <span className="text-xs text-muted-foreground">
          {formatDistanceToNowStrict(new Date(row.createdAt), { addSuffix: true })}
        </span>
      )
    },
    {
      key: "status",
      header: "Status",
      render: (row) => (
        <Badge
          variant="secondary"
          className={
            row.status === "failed"
              ? "bg-red-100 text-red-700"
              : row.status === "pending"
                ? "bg-amber-100 text-amber-700"
                : "bg-emerald-100 text-emerald-700"
          }
        >
          {row.status}
        </Badge>
      )
    }
  ];

  return (
    <div className="space-y-4">
      <PageHeader
        eyebrow="Publishing"
        title="Deployment Timeline"
        description="Track instant and scheduled publishes, automated daypart events, and rollback history."
        actions={
          <>
            <Button variant="outline" size="sm" disabled={!canPublishAll(role)}>
              Schedule Publish
            </Button>
            <Button size="sm" disabled={!canPublishAll(role)}>
              Instant Publish
            </Button>
          </>
        }
      />
      {!canPublishAll(role) ? (
        <p className="text-xs text-muted-foreground">Current role can view publish history but cannot trigger publish.</p>
      ) : null}
      <DataTable columns={columns} rows={query.data} getRowKey={(row) => row.id} />
    </div>
  );
}
