import { subMinutes, subHours, subDays } from "date-fns";

import {
  ApprovalSubmission,
  CatalogItem,
  Location,
  PublishRecord,
  Role,
  ScreenStatus,
  Template
} from "@/types/domain";

const now = new Date();

export const roles: Role[] = ["brand_corporate", "brand_it", "franchisee_operator", "super_admin"];

export const templates: Template[] = [
  {
    id: "template-breakfast-main",
    name: "Breakfast Main Board",
    aspectRatio: "16:9",
    version: 12,
    reflowStrategy: "compact_reflow",
    publishedState: "draft",
    zones: [
      {
        id: "zone-grid-1",
        name: "Core Items",
        type: "item_grid",
        locked: true,
        bounds: { x: 4, y: 14, width: 62, height: 76 },
        style: {
          fontFamily: "IBM Plex Sans",
          fontSize: 19,
          fontWeight: 600,
          color: "#0f172a",
          lineHeight: 1.3,
          backgroundColor: "#f8fafc"
        },
        dataBinding: "catalog.breakfast.core"
      },
      {
        id: "zone-feature-1",
        name: "Featured Item",
        type: "featured_item",
        locked: true,
        bounds: { x: 68, y: 14, width: 28, height: 48 },
        style: {
          fontFamily: "Manrope",
          fontSize: 22,
          fontWeight: 700,
          color: "#022c22",
          lineHeight: 1.25,
          backgroundColor: "#ecfeff"
        },
        dataBinding: "catalog.breakfast.featured"
      },
      {
        id: "zone-editable-1",
        name: "Local Banner",
        type: "franchisee_editable",
        locked: false,
        bounds: { x: 68, y: 64, width: 28, height: 26 },
        style: {
          fontFamily: "IBM Plex Sans",
          fontSize: 16,
          fontWeight: 500,
          color: "#164e63",
          lineHeight: 1.2,
          backgroundColor: "#cffafe"
        },
        dataBinding: "location.editable.banner",
        editableConstraints: {
          fontRange: [14, 20],
          colorRange: ["#164e63", "#0f172a", "#1e293b"],
          maxChars: 90,
          allowedMediaTypes: ["text", "image"],
          aspectRatio: "16:9"
        }
      }
    ]
  }
];

const statuses: ScreenStatus[] = ["live", "pending", "out_of_sync", "offline", "active_86", "override_pending"];

function randomStatus(index: number): ScreenStatus {
  return statuses[index % statuses.length];
}

export const locations: Location[] = [
  {
    id: "loc-100",
    name: "Brixton High Street",
    region: "UK-London",
    franchisee: "Blue Fork Ops",
    active86Count: 2,
    lastSyncAt: subMinutes(now, 3).toISOString(),
    screens: [
      {
        id: "scr-100-1",
        name: "Drive Thru 1",
        status: "active_86",
        templateId: "template-breakfast-main",
        lastContentUpdate: subMinutes(now, 6).toISOString(),
        uptimeHours: 203,
        active86ItemIds: ["item-10", "item-11"]
      },
      {
        id: "scr-100-2",
        name: "Front Counter",
        status: "live",
        templateId: "template-breakfast-main",
        lastContentUpdate: subMinutes(now, 8).toISOString(),
        uptimeHours: 980,
        active86ItemIds: []
      }
    ]
  },
  {
    id: "loc-101",
    name: "Manchester Piccadilly",
    region: "UK-North",
    franchisee: "North Peak Foods",
    active86Count: 0,
    lastSyncAt: subMinutes(now, 1).toISOString(),
    screens: [
      {
        id: "scr-101-1",
        name: "Drive Thru Main",
        status: "pending",
        templateId: "template-breakfast-main",
        lastContentUpdate: subMinutes(now, 14).toISOString(),
        uptimeHours: 402,
        active86ItemIds: []
      }
    ]
  },
  {
    id: "loc-102",
    name: "Leeds Riverside",
    region: "UK-North",
    franchisee: "North Peak Foods",
    active86Count: 1,
    lastSyncAt: subMinutes(now, 16).toISOString(),
    screens: [
      {
        id: "scr-102-1",
        name: "Front Counter",
        status: "out_of_sync",
        templateId: "template-breakfast-main",
        lastContentUpdate: subMinutes(now, 40).toISOString(),
        uptimeHours: 44,
        active86ItemIds: ["item-13"]
      }
    ]
  },
  {
    id: "loc-103",
    name: "Bristol Airport",
    region: "UK-South",
    franchisee: "AeroBite Holdings",
    active86Count: 0,
    lastSyncAt: subMinutes(now, 29).toISOString(),
    screens: [
      {
        id: "scr-103-1",
        name: "Gate Concourse",
        status: "offline",
        templateId: "template-breakfast-main",
        lastContentUpdate: subHours(now, 1).toISOString(),
        uptimeHours: 2,
        active86ItemIds: []
      }
    ]
  },
  {
    id: "loc-104",
    name: "Cardiff Central",
    region: "UK-Wales",
    franchisee: "Metro Eats",
    active86Count: 0,
    lastSyncAt: subMinutes(now, 7).toISOString(),
    screens: [
      {
        id: "scr-104-1",
        name: "Lobby Board",
        status: "override_pending",
        templateId: "template-breakfast-main",
        lastContentUpdate: subMinutes(now, 9).toISOString(),
        uptimeHours: 390,
        active86ItemIds: []
      }
    ]
  },
  ...Array.from({ length: 7 }).map((_, index) => ({
    id: `loc-20${index}`,
    name: `Regional Store ${index + 1}`,
    region: index % 2 === 0 ? "UK-North" : "UK-South",
    franchisee: index % 2 === 0 ? "Blue Fork Ops" : "Metro Eats",
    active86Count: index % 3 === 0 ? 1 : 0,
    lastSyncAt: subMinutes(now, 10 + index * 3).toISOString(),
    screens: [
      {
        id: `scr-20${index}-1`,
        name: "Primary Board",
        status: randomStatus(index),
        templateId: "template-breakfast-main",
        lastContentUpdate: subMinutes(now, 12 + index * 4).toISOString(),
        uptimeHours: 100 + index * 14,
        active86ItemIds: index % 3 === 0 ? ["item-10"] : []
      }
    ]
  }))
];

export const catalogItems: CatalogItem[] = [
  {
    id: "item-10",
    name: "Sourdough Breakfast Wrap",
    plu: "PLU-9182",
    dayparts: ["Breakfast"],
    availability: "86",
    priceSource: "pos",
    lastSyncedAt: subMinutes(now, 2).toISOString(),
    tags: ["lto", "high-margin"]
  },
  {
    id: "item-11",
    name: "Cinnamon Oat Latte",
    plu: "PLU-1024",
    dayparts: ["Breakfast", "Lunch"],
    availability: "86",
    priceSource: "pos",
    lastSyncedAt: subMinutes(now, 4).toISOString(),
    tags: ["beverage"]
  },
  {
    id: "item-12",
    name: "Herb Chicken Melt",
    plu: "PLU-2201",
    dayparts: ["Lunch"],
    availability: "available",
    priceSource: "pos",
    lastSyncedAt: subMinutes(now, 3).toISOString(),
    tags: ["core"]
  },
  {
    id: "item-13",
    name: "Charred Veg Bowl",
    plu: "PLU-2209",
    dayparts: ["Lunch", "Dinner"],
    availability: "86",
    priceSource: "pos",
    lastSyncedAt: subMinutes(now, 8).toISOString(),
    tags: ["vegan"]
  },
  {
    id: "item-14",
    name: "Roast Pepper Soup",
    plu: "PLU-3390",
    dayparts: ["Lunch"],
    availability: "available",
    priceSource: "pos",
    lastSyncedAt: subMinutes(now, 5).toISOString(),
    tags: ["seasonal"]
  }
];

export const publishRecords: PublishRecord[] = [
  {
    id: "pub-500",
    mode: "instant",
    targetScope: "All UK locations",
    createdBy: "A. Howard",
    createdAt: subMinutes(now, 22).toISOString(),
    status: "sent"
  },
  {
    id: "pub-499",
    mode: "scheduled",
    targetScope: "UK-North",
    createdBy: "S. Allen",
    createdAt: subHours(now, 2).toISOString(),
    status: "pending"
  },
  {
    id: "pub-498",
    mode: "instant",
    targetScope: "Selected locations (12)",
    createdBy: "A. Howard",
    createdAt: subHours(now, 5).toISOString(),
    status: "rolled_back",
    rollbackOf: "pub-494"
  },
  {
    id: "pub-497",
    mode: "daypart_automatic",
    targetScope: "All UK locations",
    createdBy: "System",
    createdAt: subHours(now, 7).toISOString(),
    status: "sent"
  },
  {
    id: "pub-496",
    mode: "lto_automatic",
    targetScope: "UK-South",
    createdBy: "System",
    createdAt: subDays(now, 1).toISOString(),
    status: "sent"
  }
];

export const approvalSubmissions: ApprovalSubmission[] = [
  {
    id: "app-301",
    locationId: "loc-100",
    zoneId: "zone-editable-1",
    contentType: "text",
    previewData: "2-for-1 breakfast wraps until 9:00am",
    submittedAt: subMinutes(now, 31).toISOString(),
    status: "pending"
  },
  {
    id: "app-300",
    locationId: "loc-104",
    zoneId: "zone-editable-1",
    contentType: "image",
    previewData: "https://images.example.com/banner-300.jpg",
    submittedAt: subHours(now, 4).toISOString(),
    status: "approved",
    reviewerComment: "Fits color and typography guidance."
  }
];
