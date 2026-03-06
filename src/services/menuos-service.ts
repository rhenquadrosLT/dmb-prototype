import { isAfter } from "date-fns";

import { sleep } from "@/lib/utils";
import {
  approvalSubmissions,
  catalogItems,
  locations,
  publishRecords,
  templates
} from "@/mocks/domain-data";
import {
  ApprovalDecisionPayload,
  ApprovalSubmission,
  Location,
  LocationFilters,
  OverviewData,
  UpdateTemplatePayload,
  ZoneSubmissionPayload
} from "@/types/domain";

const BASE_LATENCY_MS = 240;

const templateDrafts = new Map(templates.map((template) => [template.id, structuredClone(template)]));
let submissionRecords = [...approvalSubmissions];

const FAILURE_SIMULATION = {
  shouldFail: false
};

function maybeFail() {
  if (FAILURE_SIMULATION.shouldFail) {
    throw new Error("Simulated network failure");
  }
}

function matchesFilters(location: Location, filters: LocationFilters = {}): boolean {
  const statusMatch =
    !filters.status || filters.status === "all" || location.screens.some((screen) => screen.status === filters.status);
  const regionMatch = !filters.region || location.region === filters.region;
  const activeMatch = !filters.active86Only || location.active86Count > 0;

  return statusMatch && regionMatch && activeMatch;
}

export async function getOverview(filters: LocationFilters = {}): Promise<OverviewData> {
  await sleep(BASE_LATENCY_MS);
  maybeFail();

  const filtered = locations.filter((location) => matchesFilters(location, filters));
  const totalLocations = filtered.length;
  const offlineScreens = filtered.flatMap((loc) => loc.screens).filter((screen) => screen.status === "offline").length;

  return {
    totalLocations,
    offlineScreens,
    pendingPublishes: publishRecords.filter((record) => record.status === "pending").length,
    active86Count: filtered.reduce((total, location) => total + location.active86Count, 0),
    locations: filtered,
    recentPublishes: publishRecords.slice(0, 4),
    pendingApprovals: submissionRecords.filter((submission) => submission.status === "pending")
  };
}

export async function getTemplate(templateId: string) {
  await sleep(BASE_LATENCY_MS);
  maybeFail();

  const template = templateDrafts.get(templateId);
  if (!template) {
    throw new Error(`Template ${templateId} not found`);
  }

  return structuredClone(template);
}

export async function updateTemplateDraft(payload: UpdateTemplatePayload) {
  await sleep(BASE_LATENCY_MS + 100);
  maybeFail();

  templateDrafts.set(payload.templateId, structuredClone(payload.draft));

  return templateDrafts.get(payload.templateId)!;
}

export async function simulate86(templateId: string, itemIds: string[]) {
  await sleep(BASE_LATENCY_MS - 80);
  maybeFail();

  const template = templateDrafts.get(templateId);
  if (!template) {
    throw new Error(`Template ${templateId} not found`);
  }

  return {
    templateId,
    itemIds,
    impactedZones: template.zones.filter((zone) => zone.type === "item_grid").map((zone) => zone.id),
    reflowStrategy: template.reflowStrategy
  };
}

export async function getLocations(filters: LocationFilters = {}) {
  await sleep(BASE_LATENCY_MS);
  maybeFail();

  return locations.filter((location) => matchesFilters(location, filters));
}

export async function getLocation(locationId: string) {
  await sleep(BASE_LATENCY_MS);
  maybeFail();

  const location = locations.find((candidate) => candidate.id === locationId);

  if (!location) {
    throw new Error(`Location ${locationId} not found`);
  }

  return location;
}

export async function getCatalogItems() {
  await sleep(BASE_LATENCY_MS);
  maybeFail();

  return catalogItems;
}

export async function getPublishRecords() {
  await sleep(BASE_LATENCY_MS);
  maybeFail();

  return publishRecords;
}

export async function getApprovals() {
  await sleep(BASE_LATENCY_MS);
  maybeFail();

  return submissionRecords;
}

export async function submitZoneContent(payload: ZoneSubmissionPayload): Promise<ApprovalSubmission> {
  await sleep(BASE_LATENCY_MS + 180);
  maybeFail();

  const submission: ApprovalSubmission = {
    id: `app-${Math.floor(Math.random() * 900 + 100)}`,
    locationId: payload.locationId,
    zoneId: payload.zoneId,
    contentType: payload.contentType,
    previewData: payload.previewData,
    submittedAt: new Date().toISOString(),
    status: "pending"
  };

  submissionRecords = [submission, ...submissionRecords];
  return submission;
}

export async function approveSubmission(payload: ApprovalDecisionPayload): Promise<ApprovalSubmission> {
  await sleep(BASE_LATENCY_MS);
  maybeFail();

  const existing = submissionRecords.find((submission) => submission.id === payload.submissionId);
  if (!existing) {
    throw new Error(`Submission ${payload.submissionId} not found`);
  }

  const updated: ApprovalSubmission = {
    ...existing,
    status: payload.decision,
    reviewerComment: payload.comment
  };

  submissionRecords = submissionRecords.map((submission) =>
    submission.id === payload.submissionId ? updated : submission
  );

  return updated;
}

export async function getSyncHealth() {
  await sleep(BASE_LATENCY_MS);

  const staleCutoff = new Date(Date.now() - 10 * 60 * 1000);

  const healthy = locations.filter((location) => isAfter(new Date(location.lastSyncAt), staleCutoff)).length;
  const degraded = locations.length - healthy;

  return {
    healthy,
    degraded,
    connectors: [
      { name: "Toast", status: "healthy", errorRate: 0.2, lastSync: "2m ago" },
      { name: "NCR Aloha", status: "degraded", errorRate: 4.8, lastSync: "13m ago" },
      { name: "PAR Brink", status: "healthy", errorRate: 0.4, lastSync: "4m ago" },
      { name: "Oracle MICROS", status: "healthy", errorRate: 0.1, lastSync: "1m ago" }
    ]
  };
}

export function setFailureSimulation(shouldFail: boolean) {
  FAILURE_SIMULATION.shouldFail = shouldFail;
}
