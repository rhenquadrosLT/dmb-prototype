"use client";

import { formatDistanceToNowStrict } from "date-fns";

import { ErrorState, LoadingState } from "@/components/shared/async-state";
import { DataColumn, DataTable } from "@/components/shared/data-table";
import { PageHeader } from "@/components/shared/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useCatalogItemsQuery } from "@/hooks/queries";
import { CatalogItem } from "@/types/domain";

export function CatalogPage() {
  const query = useCatalogItemsQuery();

  if (query.isLoading) {
    return <LoadingState label="Loading catalog..." />;
  }

  if (query.isError || !query.data) {
    return <ErrorState onRetry={() => query.refetch()} label="Unable to load catalog." />;
  }

  const columns: DataColumn<CatalogItem>[] = [
    { key: "id", header: "ID", render: (item) => item.id },
    {
      key: "name",
      header: "Item",
      render: (item) => (
        <div>
          <p className="font-medium">{item.name}</p>
          <p className="text-xs text-muted-foreground">PLU: {item.plu}</p>
        </div>
      )
    },
    {
      key: "dayparts",
      header: "Dayparts",
      render: (item) => (
        <div className="flex flex-wrap gap-1">
          {item.dayparts.map((daypart) => (
            <Badge key={daypart} variant="secondary" className="text-[10px]">
              {daypart}
            </Badge>
          ))}
        </div>
      )
    },
    {
      key: "availability",
      header: "Availability",
      render: (item) => (
        <Badge
          className={item.availability === "86" ? "bg-orange-100 text-orange-700" : "bg-emerald-100 text-emerald-700"}
        >
          {item.availability}
        </Badge>
      )
    },
    {
      key: "synced",
      header: "Last Sync",
      render: (item) => (
        <span className="text-xs text-muted-foreground">
          {formatDistanceToNowStrict(new Date(item.lastSyncedAt), { addSuffix: true })}
        </span>
      )
    }
  ];

  return (
    <div className="space-y-4">
      <PageHeader
        eyebrow="Catalog"
        title="Master Menu Catalog"
        description="Brand-owned source of truth for dayparts, categories, and POS-mapped item metadata."
        actions={
          <>
            <Button variant="outline" size="sm">
              Import CSV
            </Button>
            <Button size="sm">New Item</Button>
          </>
        }
      />
      <DataTable columns={columns} rows={query.data} getRowKey={(item) => item.id} />
    </div>
  );
}
