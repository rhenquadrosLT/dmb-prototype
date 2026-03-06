"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { formatDistanceToNowStrict } from "date-fns";

import { ErrorState, LoadingState } from "@/components/shared/async-state";
import { DataColumn, DataTable } from "@/components/shared/data-table";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { useApprovalsQuery } from "@/hooks/queries";
import { approveSubmission } from "@/services/menuos-service";
import { ApprovalSubmission } from "@/types/domain";

export function ApprovalsPage() {
  const queryClient = useQueryClient();
  const query = useApprovalsQuery();

  const mutation = useMutation({
    mutationFn: approveSubmission,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["approvals"] });
      queryClient.invalidateQueries({ queryKey: ["overview"] });
    }
  });

  if (query.isLoading) {
    return <LoadingState label="Loading approval queue..." />;
  }

  if (query.isError || !query.data) {
    return <ErrorState onRetry={() => query.refetch()} label="Unable to load approvals." />;
  }

  const columns: DataColumn<ApprovalSubmission>[] = [
    { key: "id", header: "Submission", render: (row) => row.id },
    { key: "location", header: "Location", render: (row) => row.locationId },
    { key: "zone", header: "Zone", render: (row) => row.zoneId },
    { key: "type", header: "Type", render: (row) => row.contentType },
    {
      key: "preview",
      header: "Preview",
      render: (row) => <p className="line-clamp-1 max-w-[220px] text-xs text-muted-foreground">{row.previewData}</p>
    },
    {
      key: "time",
      header: "Submitted",
      render: (row) => (
        <span className="text-xs text-muted-foreground">
          {formatDistanceToNowStrict(new Date(row.submittedAt), { addSuffix: true })}
        </span>
      )
    },
    {
      key: "actions",
      header: "",
      className: "text-right",
      render: (row) =>
        row.status === "pending" ? (
          <div className="flex justify-end gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => mutation.mutate({ submissionId: row.id, decision: "rejected", comment: "Needs changes" })}
            >
              Reject
            </Button>
            <Button size="sm" onClick={() => mutation.mutate({ submissionId: row.id, decision: "approved" })}>
              Approve
            </Button>
          </div>
        ) : (
          <span className="text-xs uppercase text-muted-foreground">{row.status}</span>
        )
    }
  ];

  return (
    <div className="space-y-4">
      <PageHeader
        eyebrow="Approvals"
        title="Editable Zone Submissions"
        description="Review and action franchisee submitted content for editable template zones."
      />
      <DataTable columns={columns} rows={query.data} getRowKey={(row) => row.id} />
    </div>
  );
}
