export type Role = "super_admin" | "brand_corporate" | "brand_it" | "franchisee_operator";

export type ScreenStatus = "live" | "pending" | "out_of_sync" | "offline" | "active_86" | "override_pending";

export type AspectRatio = "16:9" | "9:16" | "4:3";

export type ZoneType =
  | "item_grid"
  | "featured_item"
  | "promo_banner"
  | "video_slot"
  | "text_zone"
  | "clock_weather"
  | "franchisee_editable";

export type ReflowStrategy = "compact_reflow" | "backfill" | "category_collapse";

export interface EditableConstraints {
  fontRange: [number, number];
  colorRange: string[];
  maxChars: number;
  allowedMediaTypes: Array<"image" | "text" | "video">;
  aspectRatio?: AspectRatio;
}

export interface ZoneStyle {
  fontFamily: string;
  fontSize: number;
  fontWeight: number;
  color: string;
  lineHeight: number;
  backgroundColor: string;
}

export interface ZoneBounds {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface Zone {
  id: string;
  name: string;
  type: ZoneType;
  locked: boolean;
  bounds: ZoneBounds;
  style: ZoneStyle;
  dataBinding: string;
  editableConstraints?: EditableConstraints;
}

export interface Template {
  id: string;
  name: string;
  aspectRatio: AspectRatio;
  version: number;
  zones: Zone[];
  reflowStrategy: ReflowStrategy;
  publishedState: "draft" | "published";
}

export interface CatalogItem {
  id: string;
  name: string;
  plu: string;
  dayparts: string[];
  availability: "available" | "86";
  priceSource: "pos";
  lastSyncedAt: string;
  tags: string[];
}

export interface Screen {
  id: string;
  name: string;
  status: ScreenStatus;
  templateId: string;
  lastContentUpdate: string;
  uptimeHours: number;
  active86ItemIds: string[];
}

export interface Location {
  id: string;
  name: string;
  region: string;
  franchisee: string;
  screens: Screen[];
  active86Count: number;
  lastSyncAt: string;
}

export interface PublishRecord {
  id: string;
  mode: "instant" | "scheduled" | "daypart_automatic" | "lto_automatic" | "franchisee_zone_submit";
  targetScope: string;
  createdBy: string;
  createdAt: string;
  status: "sent" | "pending" | "failed" | "rolled_back";
  rollbackOf?: string;
}

export interface ApprovalSubmission {
  id: string;
  locationId: string;
  zoneId: string;
  contentType: "text" | "image";
  previewData: string;
  submittedAt: string;
  status: "pending" | "approved" | "rejected";
  reviewerComment?: string;
}

export interface OverviewData {
  totalLocations: number;
  offlineScreens: number;
  pendingPublishes: number;
  active86Count: number;
  locations: Location[];
  recentPublishes: PublishRecord[];
  pendingApprovals: ApprovalSubmission[];
}

export interface LocationFilters {
  region?: string;
  status?: ScreenStatus | "all";
  active86Only?: boolean;
}

export interface UpdateTemplatePayload {
  templateId: string;
  draft: Template;
}

export interface ZoneSubmissionPayload {
  locationId: string;
  zoneId: string;
  contentType: "text" | "image";
  previewData: string;
}

export interface ApprovalDecisionPayload {
  submissionId: string;
  decision: "approved" | "rejected";
  comment?: string;
}
