"use client";

import Link from "next/link";
import { formatDistanceToNowStrict } from "date-fns";
import { MonitorSmartphone } from "lucide-react";

import { ErrorState, LoadingState } from "@/components/shared/async-state";
import { DataColumn, DataTable } from "@/components/shared/data-table";
import { PageHeader } from "@/components/shared/page-header";
import { StatusPill } from "@/components/shared/status-pill";
import { Button } from "@/components/ui/button";
import { useLocationsQuery } from "@/hooks/queries";
import { Location } from "@/types/domain";

export function ScreensPage() {
  const query = useLocationsQuery();

  if (query.isLoading) {
    return <LoadingState label="Loading location directory..." />;
  }

  if (query.isError || !query.data) {
    return <ErrorState onRetry={() => query.refetch()} label="Unable to load screens directory." />;
  }

  const columns: DataColumn<Location>[] = [
    {
      key: "location",
      header: "Location",
      render: (location) => (
        <div>
          <p className="font-semibold">{location.name}</p>
          <p className="text-xs text-muted-foreground">{location.region}</p>
        </div>
      )
    },
    {
      key: "screens",
      header: "Screens",
      render: (location) => (
        <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
          <MonitorSmartphone className="h-3.5 w-3.5" />
          {location.screens.length}
        </span>
      )
    },
    {
      key: "status",
      header: "Primary Status",
      render: (location) => <StatusPill status={location.screens[0].status} />
    },
    {
      key: "active",
      header: "Active 86",
      render: (location) => location.active86Count
    },
    {
      key: "sync",
      header: "Last Sync",
      render: (location) => (
        <span className="text-xs text-muted-foreground">
          {formatDistanceToNowStrict(new Date(location.lastSyncAt), { addSuffix: true })}
        </span>
      )
    },
    {
      key: "open",
      header: "",
      className: "text-right",
      render: (location) => (
        <Button asChild variant="outline" size="sm">
          <Link href={`/screens/${location.id}`}>Open</Link>
        </Button>
      )
    }
  ];

  return (
    <div className="space-y-4">
      <PageHeader
        eyebrow="Viewer"
        title="Store-Level Screen Directory"
        description="Search locations, monitor board status, and inspect live board rendering per screen."
      />
      <DataTable columns={columns} rows={query.data} getRowKey={(row) => row.id} />
    </div>
  );
}
