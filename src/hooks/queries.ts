"use client";

import { useQuery } from "@tanstack/react-query";

import {
  getApprovals,
  getCatalogItems,
  getLocation,
  getLocations,
  getOverview,
  getPublishRecords,
  getSyncHealth,
  getTemplate
} from "@/services/menuos-service";
import { LocationFilters } from "@/types/domain";

export function useOverviewQuery(filters: LocationFilters) {
  return useQuery({
    queryKey: ["overview", filters],
    queryFn: () => getOverview(filters)
  });
}

export function useTemplateQuery(templateId: string) {
  return useQuery({
    queryKey: ["template", templateId],
    queryFn: () => getTemplate(templateId),
    enabled: Boolean(templateId)
  });
}

export function useLocationsQuery(filters: LocationFilters = {}) {
  return useQuery({
    queryKey: ["locations", filters],
    queryFn: () => getLocations(filters)
  });
}

export function useLocationQuery(locationId: string) {
  return useQuery({
    queryKey: ["location", locationId],
    queryFn: () => getLocation(locationId)
  });
}

export function useCatalogItemsQuery() {
  return useQuery({
    queryKey: ["catalog-items"],
    queryFn: getCatalogItems
  });
}

export function usePublishRecordsQuery() {
  return useQuery({
    queryKey: ["publish-records"],
    queryFn: getPublishRecords
  });
}

export function useApprovalsQuery() {
  return useQuery({
    queryKey: ["approvals"],
    queryFn: getApprovals
  });
}

export function useSyncHealthQuery() {
  return useQuery({
    queryKey: ["sync-health"],
    queryFn: getSyncHealth
  });
}
