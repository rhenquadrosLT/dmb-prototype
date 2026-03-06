"use client";

import Link from "next/link";
import { formatDistanceToNowStrict } from "date-fns";
import { AlertCircle, CheckCircle2, Clock3, Eye, MapPin } from "lucide-react";
import { useMemo, useState } from "react";

import { DataColumn, DataTable } from "@/components/shared/data-table";
import { ErrorState, LoadingState } from "@/components/shared/async-state";
import { FilterBar } from "@/components/shared/filter-bar";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { StatusPill } from "@/components/shared/status-pill";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useOverviewQuery } from "@/hooks/queries";
import { Location, LocationFilters, ScreenStatus } from "@/types/domain";

const statusOptions: Array<ScreenStatus | "all"> = [
  "all",
  "live",
  "pending",
  "out_of_sync",
  "offline",
  "active_86",
  "override_pending"
];

export function OverviewPage() {
  const [filters, setFilters] = useState<LocationFilters>({ status: "all" });
  const overviewQuery = useOverviewQuery(filters);

  const regions = useMemo(() => {
    if (!overviewQuery.data) {
      return [];
    }

    return Array.from(new Set(overviewQuery.data.locations.map((location) => location.region)));
  }, [overviewQuery.data]);

  const columns: DataColumn<Location>[] = [
    {
      key: "name",
      header: "Location",
      render: (location) => (
        <div>
          <p className="font-semibold text-foreground">{location.name}</p>
          <p className="text-xs text-muted-foreground">{location.franchisee}</p>
        </div>
      )
    },
    {
      key: "region",
      header: "Region",
      render: (location) => (
        <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
          <MapPin className="h-3.5 w-3.5" />
          {location.region}
        </span>
      )
    },
    {
      key: "status",
      header: "Status",
      render: (location) => {
        const dominantStatus =
          location.screens.find((screen) => screen.status === "offline")?.status ??
          location.screens.find((screen) => screen.status === "out_of_sync")?.status ??
          location.screens[0].status;

        return <StatusPill status={dominantStatus} />;
      }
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
      key: "86",
      header: "Active 86",
      className: "text-right",
      render: (location) => (
        <span className="inline-flex rounded-full bg-orange-100 px-2 py-0.5 text-xs font-semibold text-orange-800">
          {location.active86Count}
        </span>
      )
    },
    {
      key: "actions",
      header: "Action",
      className: "text-right",
      render: (location) => (
        <Button variant="ghost" size="sm" asChild>
          <Link href={`/screens/${location.id}`}>
            <Eye className="h-3.5 w-3.5" />
            Open
          </Link>
        </Button>
      )
    }
  ];

  if (overviewQuery.isLoading) {
    return <LoadingState label="Loading operations overview..." />;
  }

  if (overviewQuery.isError || !overviewQuery.data) {
    return <ErrorState onRetry={() => overviewQuery.refetch()} label="Unable to load overview metrics." />;
  }

  return (
    <div className="space-y-4">
      <PageHeader
        eyebrow="Operations"
        title="MenuOS Command Center"
        description="Monitor live board health, sync posture, and pending actions across the franchise estate."
        actions={
          <Button size="sm" asChild>
            <Link href="/builder/template-breakfast-main">Open Builder</Link>
          </Button>
        }
      />

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Total Locations"
          value={overviewQuery.data.totalLocations}
          helper="Brand-visible estate"
          icon={MapPin}
        />
        <StatCard
          label="Offline Screens"
          value={overviewQuery.data.offlineScreens}
          helper="No heartbeat > 5 minutes"
          icon={AlertCircle}
        />
        <StatCard
          label="Pending Publishes"
          value={overviewQuery.data.pendingPublishes}
          helper="Awaiting screen acknowledgement"
          icon={Clock3}
        />
        <StatCard
          label="Active 86 Count"
          value={overviewQuery.data.active86Count}
          helper="Items hidden by POS"
          icon={CheckCircle2}
        />
      </div>

      <FilterBar>
        <div className="w-40 space-y-1">
          <Label tone="muted">Region</Label>
          <Select
            value={filters.region ?? "all"}
            onValueChange={(value) =>
              setFilters((current) => ({ ...current, region: value === "all" ? undefined : value }))
            }
          >
            <SelectTrigger>
              <SelectValue placeholder="All regions" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All regions</SelectItem>
              {regions.map((region) => (
                <SelectItem key={region} value={region}>
                  {region}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="w-44 space-y-1">
          <Label tone="muted">Screen status</Label>
          <Select
            value={filters.status ?? "all"}
            onValueChange={(value) => setFilters((current) => ({ ...current, status: value as ScreenStatus | "all" }))}
          >
            <SelectTrigger>
              <SelectValue placeholder="Any status" />
            </SelectTrigger>
            <SelectContent>
              {statusOptions.map((status) => (
                <SelectItem key={status} value={status}>
                  {status.replace(/_/g, " ")}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <Button
          variant={filters.active86Only ? "default" : "outline"}
          size="sm"
          onClick={() => setFilters((current) => ({ ...current, active86Only: !current.active86Only }))}
        >
          Active 86 only
        </Button>
      </FilterBar>

      <div className="grid gap-4 2xl:grid-cols-[minmax(0,1fr)_340px]">
        <DataTable columns={columns} rows={overviewQuery.data.locations} getRowKey={(location) => location.id} />

        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Recent Publish Events</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              {overviewQuery.data.recentPublishes.map((event) => (
                <div key={event.id} className="rounded-md border border-border p-2">
                  <p className="font-medium capitalize">{event.mode.replaceAll("_", " ")}</p>
                  <p className="text-xs text-muted-foreground">{event.targetScope}</p>
                  <p className="text-xs text-muted-foreground">
                    {formatDistanceToNowStrict(new Date(event.createdAt), { addSuffix: true })}
                  </p>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Approval Queue Snapshot</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              {overviewQuery.data.pendingApprovals.length === 0 ? (
                <p className="text-muted-foreground">No pending approvals.</p>
              ) : (
                overviewQuery.data.pendingApprovals.map((approval) => (
                  <div key={approval.id} className="rounded-md border border-border p-2">
                    <p className="font-medium">{approval.id}</p>
                    <p className="text-xs text-muted-foreground">Zone {approval.zoneId}</p>
                    <p className="line-clamp-2 text-xs text-muted-foreground">{approval.previewData}</p>
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
