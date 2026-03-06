# MenuOS — Enterprise Menu Design & Management Platform
### Product Requirements Document · v1.0 · March 2026
**Status:** In Review · **Owner:** Product Team

---

## Table of Contents

1. [Executive Summary](#1-executive-summary)
2. [Problem Statement](#2-problem-statement)
3. [Goals & Success Metrics](#3-goals--success-metrics)
4. [Users & Personas](#4-users--personas)
5. [Scope](#5-scope)
6. [Data Model & Tenancy Architecture](#6-data-model--tenancy-architecture)
7. [Feature Requirements](#7-feature-requirements)
8. [Non-Functional Requirements](#8-non-functional-requirements)
9. [System Architecture](#9-system-architecture)
10. [Roles & Permissions](#10-roles--permissions)
11. [POS Integrations](#11-pos-integrations)
12. [Phased Roadmap](#12-phased-roadmap)
13. [Open Questions](#13-open-questions)
14. [Glossary](#14-glossary)

---

## 1. Executive Summary

MenuOS is a cloud-native, enterprise-grade Menu Design and Content Management System built for multi-brand restaurant operators and their franchise networks. It provides a single source of truth for menu content, pricing, and availability — synchronised in real time with Point-of-Sale (POS) systems and distributed to digital menu boards at every franchisee location.

The platform is built around three core truths:

- **The POS owns pricing and availability.** MenuOS never allows manual price entry or item availability overrides that conflict with the POS state.
- **Corporate owns the design.** Brand teams control layout, typography, imagery, and structure. Franchisees control only the content zones explicitly delegated to them.
- **Every screen is observable.** Corporate and brand teams can see the live state of every screen at every franchisee location from a single dashboard.

> **Core Value Proposition:** One platform for every brand to design, publish, and dynamically manage digital menu boards across their entire franchise estate — with pricing and availability driven live from the POS.

---

## 2. Problem Statement

### 2.1 Current State Pain Points

Multi-brand restaurant operators with franchise networks face a specific and costly set of menu management failures today:

- **Price drift across channels** — POS prices diverge from what is displayed on digital menu boards, creating guest trust issues and potential legal exposure at the franchisee level.
- **Manual 86 processes** — when an item is unavailable, staff must call or message each location to update boards manually. Guests frequently order items that cannot be fulfilled.
- **No layout control at scale** — franchisees or local vendors make unauthorised design changes, eroding brand consistency across hundreds of locations.
- **No remote visibility** — brand corporate teams have no way to see what a specific franchisee's boards are displaying right now.
- **Slow campaign deployment** — launching an LTO across a franchise network requires coordinating updates across disconnected systems, taking days or weeks.
- **Franchisee confusion** — operators don't know which content they are and are not permitted to change, leading to compliance issues and support burden.

### 2.2 The Franchise-Specific Problem

The franchisee relationship creates a unique tension: franchisees own their physical locations and have legitimate local content needs, but brand integrity requires that corporate retain design and content control. No current solution handles this boundary well — tools are either too restrictive (franchisees game around them) or too permissive (brand consistency breaks down).

MenuOS resolves this by introducing **locked zones** and **editable zones** within every layout template, with brand corporate defining exactly which zones franchisees can touch and what they can put in them.

---

## 3. Goals & Success Metrics

### 3.1 Product Goals

1. Establish the POS as the single source of truth for pricing and item availability across all franchise locations.
2. Give brand corporate teams full design control over digital menu board layouts, with franchisee editing confined to explicitly delegated zones.
3. Provide real-time, corporate-level visibility into what every screen at every franchisee location is currently displaying.
4. Support complex multi-brand, multi-daypart, and LTO menu structures within a single platform.
5. Deliver sub-60-second propagation of item unavailability (86) events from POS to on-screen display.
6. Reduce time-to-publish for menu changes from days to under 30 minutes.

### 3.2 Key Success Metrics

| Metric | Baseline | Target (12 months) |
|---|---|---|
| Time to publish a menu change across all franchise locations | 3–5 days | < 30 minutes |
| Price accuracy: POS vs. displayed board price | ~85% | > 99.9% |
| 86 sync latency (POS event → screen update) | Manual / hours | < 60 seconds |
| Corporate visibility into franchisee screen state | 0% | 100% of locations |
| Layout compliance rate (boards match brand template) | ~70% | > 99% |
| Time-to-launch for LTO campaigns | 2–4 weeks | < 3 business days |
| Franchisee support tickets related to menu content | — | –60% |

---

## 4. Users & Personas

### 4.1 Brand Corporate Menu Manager
**Who:** Works within a single brand's marketing or operations team. Owns the menu strategy, catalog, design standards, and publishing calendar for their brand.

**Needs:** Design and publish layouts, manage the master catalog, launch LTOs, enforce brand compliance.

**Pain points:** No centralised tool; changes are slow, inconsistent, and require IT involvement. Cannot see what franchisees' boards actually look like.

---

### 4.2 Brand IT / Integration Administrator
**Who:** Technical owner of the POS connection and platform configuration for a brand.

**Needs:** Configure and monitor POS connectors, manage sync health, configure screen assignments, manage user accounts for their brand.

**Pain points:** Every POS integration is bespoke. No unified health dashboard. Changes to POS mappings are opaque.

---

### 4.3 Franchisee Operator
**Who:** Owns and operates one or more franchise locations under a brand. Accountable for day-to-day operations and local guest experience.

**Needs:** View their stores' live board states, understand what they can and cannot edit, manage their designated content zones (e.g. local specials, store hours), and receive timely updates from the brand.

**Pain points:** Unclear boundaries between locked and editable content. No visibility into whether their boards are in sync. Cannot easily see what customers are seeing right now.

---

### 4.4 Platform Super-Admin *(if platform operator tier applies)*
**Who:** Technical or commercial team that manages the MenuOS platform across all brands.

**Needs:** Onboard new brands, manage brand-level tenancy and billing isolation, monitor platform health across all brands, access cross-brand analytics.

**Pain points:** No unified view across brands. Brand onboarding is manual and time-consuming.

---

## 5. Scope

### 5.1 In Scope — MVP

- POS integration for pricing sync and real-time item availability (86) updates
- Master menu catalog per brand: items, categories, modifiers, combos, LTO flags, daypart assignments
- Visual menu board designer with locked/editable zone model
- Franchisee content zone management (local specials, store hours, promotional banners)
- Automatic item reflow when 86'd items are hidden from the board
- Multi-brand tenancy with full data isolation between brands
- Multi-daypart menu scheduling
- Corporate publish: instant, scheduled, and targeted (all locations / selected locations)
- Store-level screen viewer — live preview of every franchisee board
- Role-based access control: Super-Admin, Brand Corporate, Brand IT, Franchisee Operator
- Audit log for all content changes and publish events
- Sync health dashboard per brand and per location

### 5.2 Out of Scope — MVP

- Kiosk, online ordering, and mobile app channels (digital menu boards only in MVP)
- Store manager / regional manager authorship flows (corporate-only publishing model in MVP)
- Nutritional / allergen calculation engine (manual data entry; third-party integration Phase 2)
- Delivery aggregator integrations (DoorDash, Uber Eats) — Phase 2
- AI-assisted menu copy or image generation — Phase 2
- Menu engineering / profitability analytics — Phase 2
- Hardware provisioning and device management

---

## 6. Data Model & Tenancy Architecture

### 6.1 Hierarchy

```
Platform
└── Brand  (e.g. "Burger Palace", "Taco Town")
    ├── Catalog
    │   ├── Menu
    │   │   ├── Daypart (Breakfast / Lunch / Dinner / Late Night)
    │   │   │   └── Category
    │   │   │       ├── Item
    │   │   │       │   └── Modifier Group → Modifier
    │   │   │       └── Combo / Bundle
    │   └── Asset Library (images, logos, fonts, colour palettes)
    ├── Layout Templates
    │   ├── Zones (Locked) — corporate-controlled
    │   └── Zones (Editable) — franchisee-controlled
    └── Franchise Network
        └── Franchisee
            └── Location
                └── Screen(s)
                    └── Assigned Layout Template
                        └── Live Published State
```

### 6.2 Brand Tenancy

Each brand is a fully isolated tenant within MenuOS. Isolation applies to:

- Catalog data (items, categories, modifiers, pricing from POS)
- Asset libraries (imagery, fonts, brand colours)
- Layout templates and published content
- User accounts and RBAC
- POS connector configuration
- Audit logs and analytics

Brands cannot access or reference each other's data. A platform super-admin role exists above the brand level for platform management and brand onboarding, but cannot access brand content without explicit escalation permission.

### 6.3 Screen Assignment Model

Each physical screen at a franchisee location is registered in MenuOS and assigned:

- A **layout template** (defined and locked by brand corporate)
- A **daypart schedule** (corporate default, overridable by brand)
- A **POS connection** (inherited from the location's store record)
- An **editable zone configuration** (which zones the franchisee can populate)

One location may have multiple screens, each with a different template assignment (e.g. a drive-through board vs. an indoor board).

---

## 7. Feature Requirements

### 7.1 POS Integration

#### 7.1.1 Pricing Sync

MenuOS treats the POS as the authoritative and sole source of all item and modifier pricing. Prices are read-only within MenuOS.

- Bi-directional sync on a configurable schedule (target: price changes visible in MenuOS within 5 minutes of POS update)
- Prices displayed in MenuOS with a `Source: POS` label and last-synced timestamp
- Manual price entry is disabled at all user roles — there are no exceptions
- Alerts triggered when a price sync fails, a price discrepancy is detected, or a PLU in the catalog has no matching POS record
- Support for multi-tier pricing where the POS exposes it (e.g. dine-in vs. counter pricing)

> **Design Principle:** Pricing is owned entirely by the POS. MenuOS never allows overrides. This ensures compliance, eliminates dual-entry, and makes MenuOS a trusted display layer rather than a competing record.

#### 7.1.2 Item Availability — 86 Management

When kitchen staff mark an item as unavailable in the POS, MenuOS receives this event and propagates it to all connected digital menu boards automatically.

- Availability events sync from POS within **< 60 seconds** (target SLA)
- 86'd items are **immediately hidden** from the live menu board display — no manual intervention required
- When the item is re-enabled in the POS, it is automatically restored on all boards
- The layout engine **reflows remaining items** to fill the space left by the hidden item (see Section 7.3.3)
- All 86 events are logged with timestamp, item, location, and duration for operational reporting
- Brand corporate can view a live "unavailability dashboard" showing which items are currently 86'd across all locations

#### 7.1.3 POS Connector Architecture

- Plugin-based connector model: one connector per POS system, swappable without platform changes
- **Phase 1 connectors:** Oracle MICROS, NCR Aloha, Toast, PAR Brink
- Connector SDK published for proprietary or custom POS systems
- Each location maps to exactly one POS connection; one POS connection can serve multiple locations at the same franchisee
- Brand IT admins manage credentials, sync schedules, and field mappings via the admin console
- Sync health dashboard: per-location last sync time, error rate, alert status

---

### 7.2 Menu Catalog Management

#### 7.2.1 Master Catalog

The master catalog is the brand-owned repository of all menu content. It is the data source that populates every published layout.

- Hierarchical structure: Menu > Daypart > Category > Item > Modifier Group > Modifier
- Per-item record: name, description, image, dietary/allergen tags, PLU/SKU (POS mapping), LTO flag, active date range, daypart assignment, availability flag (from POS)
- Modifier groups: required vs. optional, min/max selection, nested modifiers
- Combo/bundle configuration with component-level modifier inheritance
- Full version history on every catalog record
- Bulk import/export via CSV and API

#### 7.2.2 LTO Management

- Items can be flagged as Limited Time Offers with a defined active date range
- LTO items are automatically added to boards when their start date is reached and removed when the end date passes — no manual action required
- LTO items can be pre-loaded into layouts in a "pending" state, going live automatically at launch date
- LTO performance (impressions, 86 frequency) tracked in analytics

#### 7.2.3 Daypart Menus

- Menus switch automatically based on time-of-day and day-of-week schedules
- Daypart schedules set at brand level with location-level overrides permitted (e.g. a 24-hour location extends Late Night)
- Preview mode: view any location's board at any simulated time/day combination
- Daypart transitions are animated on-screen (configurable: cut, fade, slide)

---

### 7.3 Visual Menu Board Designer

#### 7.3.1 Layout Editor

A visual, template-based editor for brand corporate teams to design how menu boards look across the franchise estate.

- Canvas editor with configurable aspect ratios: 16:9 landscape (primary), 9:16 portrait, 4:3
- Zone-based layout model: each canvas is divided into named zones
- Zone types: item grid, featured item panel, promotional banner, video/animation slot, text zone, clock/weather widget, franchisee editable zone
- Brand asset library: upload and manage logos, fonts (web-safe + uploaded), colour palettes, background images
- Typography controls: font, size, weight, colour, line height — per zone
- Item display settings per zone: show/hide price, show/hide calories, show/hide description, image vs. text-only mode
- Transition animations: per-zone and board-level (cut, fade, scroll, slide)
- Template versioning: save drafts, compare versions, promote to live

#### 7.3.2 Locked vs. Editable Zones

This is the core mechanism for managing brand control vs. franchisee flexibility.

**Locked Zones** — defined, designed, and populated by brand corporate. Franchisees see these zones in their board preview but cannot modify them. Includes: item grids driven by the master catalog, promotional banners, brand identity zones.

**Editable Zones** — brand corporate defines the zone dimensions, position, formatting constraints (font, colour range, max character count, image aspect ratio), and permitted content types. Franchisees can populate these zones within those constraints. Examples:

| Editable Zone Type | What Franchisee Can Do | What Is Locked |
|---|---|---|
| Local Specials | Add items not in master catalog (pending brand approval) | Zone dimensions, font, colour palette, price format |
| Promotional Banner | Upload an approved image or choose from a local asset library | Zone size, aspect ratio, approved image formats |
| Store Hours | Enter opening/closing times per day | Font, layout, label text |
| Custom Text | Enter short-form text (e.g. "Welcome to [Location Name]") | Font, size, colour, max character count |

Brand corporate defines editable zone permissions per template. A template can have zero editable zones (fully locked) or multiple.

#### 7.3.3 86 Reflow Engine

When an item is hidden due to an 86 event, the board cannot display a blank space — that looks broken to guests. The reflow engine handles this automatically.

- Each item grid zone has a defined **reflow strategy** set by brand corporate at template design time
- **Reflow strategies:**
  - *Compact reflow:* remaining items redistribute evenly within the zone grid
  - *Backfill:* a designated backup item (defined in the catalog per slot) fills the vacant position
  - *Category collapse:* if all items in a category are 86'd, the entire category section collapses and remaining categories reflow
- Reflow is computed at the edge (Screen Agent) using the reflow rules embedded in the published layout manifest — no round-trip to the server required
- Brand corporate can preview reflow behaviour in the designer by simulating 86 scenarios
- Reflow changes are not treated as a "publish event" — they are dynamic rendering rules applied locally

---

### 7.4 Store-Level Screen Viewer

This is a first-class feature, not an afterthought. Brand corporate and franchise operators need to see exactly what is on every screen right now.

#### 7.4.1 Location Directory

- Full directory of all franchisee locations for a brand, searchable and filterable by: region, franchisee, screen status, sync status, active 86s
- Per-location summary card: location name, address, number of screens, overall status indicator, last sync timestamp, active 86 count

#### 7.4.2 Screen Detail View

Drilling into a location shows all registered screens, each with:

- **Live preview** — renders the current published content exactly as the customer-facing screen displays it, using the same rendering engine as the physical board
- **Screen metadata** — template assigned, last content update, Screen Agent version, device uptime
- **Active 86 list** — items currently hidden at this location with time elapsed since 86
- **Editable zone state** — current franchisee content in each editable zone
- **Sync status indicator** (see below)

#### 7.4.3 Screen Status Model

| Status | Meaning | Action |
|---|---|---|
| ✅ Live | Screen is online and displaying current published content | None |
| 🟡 Pending | A publish has been sent; screen has not yet confirmed receipt | Monitor; alert if > 10 min |
| 🔴 Out of Sync | Screen content does not match current published state | Auto-alert to Brand IT |
| ⚫ Offline | Screen Agent has not communicated for > 5 minutes | Auto-alert to Brand IT |
| 🟠 86 Active | Screen is live but one or more items are currently hidden | Visible to brand and franchisee |
| 🔵 Override | A franchisee editable zone has content pending brand approval | Visible to brand corporate |

#### 7.4.4 Access Scope

- **Brand Corporate / IT:** can view all locations and screens within their brand
- **Franchisee Operator:** can view only their own locations and screens
- **Platform Super-Admin:** can view across all brands (read-only for content)

---

### 7.5 Publishing

#### 7.5.1 Publish Modes

| Mode | Description | Who |
|---|---|---|
| Instant Publish | Change goes live immediately at all targeted locations | Brand Corporate |
| Scheduled Publish | Change queued for a specific date and time | Brand Corporate |
| Daypart Automatic | Menu switches automatically per daypart schedule | System (no manual trigger) |
| LTO Automatic | Item appears/disappears per LTO active date range | System (no manual trigger) |
| Franchisee Zone Submit | Franchisee submits editable zone content for brand approval | Franchisee Operator |

#### 7.5.2 Publish Targets

- All locations for a brand
- Selected locations (individual multi-select)
- Filtered locations (e.g. all locations in a region, all locations with a specific POS connector)

#### 7.5.3 Publish Records & Rollback

- Every publish action creates an immutable deployment record: publisher, timestamp, target scope, content snapshot
- One-click rollback to any previous published state, scoped to specific locations or brand-wide
- Rollback is itself a publish event and creates its own deployment record

#### 7.5.4 Franchisee Zone Approval Workflow

1. Franchisee submits content for an editable zone (local special, promotional image, store hours)
2. Brand Corporate receives an in-app notification with a preview of the submitted content
3. Brand Corporate approves (content goes live on franchisee's board) or rejects (with required comment)
4. Franchisee receives notification of outcome
5. All submissions, approvals, and rejections are recorded in the audit log

---

## 8. Non-Functional Requirements

| Category | Requirement |
|---|---|
| **Availability** | 99.9% uptime for CMS platform; 99.99% for content delivery to screens |
| **Scalability** | Support 50+ brands, 10,000+ locations, 50,000+ screens, 500,000+ catalog items |
| **86 Sync Latency** | POS unavailability event → screen update: < 60 seconds |
| **Price Sync Latency** | POS price change → MenuOS display: < 5 minutes |
| **Security** | SOC 2 Type II. TLS 1.3 in transit, AES-256 at rest |
| **Auth** | SSO via SAML 2.0 / OIDC. MFA required for Corporate and IT roles |
| **Tenancy Isolation** | Brand data is fully isolated at the database and API layer; no cross-brand data leakage |
| **Audit** | Immutable audit log for all content changes, publishes, approvals, and user actions. Retained 2 years |
| **Performance** | CMS UI loads in < 2s. Screen preview renders in < 3s. Reflow computed at edge in < 500ms |
| **Disaster Recovery** | RPO: 1 hour. RTO: 4 hours. Daily automated backups, geo-redundant |
| **API** | RESTful API with OpenAPI spec. Webhooks for publish events, 86 events, sync status changes |
| **Localisation** | Multi-timezone, multi-currency support. UI in English, French, Spanish (Phase 1) |

---

## 9. System Architecture

### 9.1 Component Overview

| Component | Description |
|---|---|
| **MenuOS Web App** | React SPA. Menu designer, catalog manager, screen viewer, publishing console, admin settings. Brand-scoped by session. |
| **API Gateway** | Auth, rate limiting, brand-scoped request routing to internal services |
| **Catalog Service** | Manages master catalog per brand. Versioning, hierarchy, POS PLU mapping |
| **POS Integration Service** | Plugin connectors per POS. Manages sync jobs, price ingestion, 86 event streams |
| **Layout Service** | Stores and versions layout templates. Manages zone definitions, lock/editable configuration |
| **Publishing Engine** | Manages publish schedules, LTO automation, daypart switching, deployment records, rollback |
| **Reflow Manifest Generator** | Computes and packages reflow rules into the layout manifest published to Screen Agents |
| **CDN / Edge Delivery** | Distributes published content manifests to Screen Agents globally with low latency |
| **Screen Agent** | Lightweight process on in-store screen hardware. Polls CDN, applies reflow rules locally, reports heartbeat and sync status |
| **Approval Service** | Manages franchisee zone submission workflow, notifications, and approval state |
| **Analytics Service** | Ingests screen telemetry, 86 events, publish events. Powers dashboards and exports |
| **Notification Service** | In-app, email, and webhook notifications for workflow events, sync alerts, and 86 summaries |

### 9.2 86 Event Flow

```
POS System
  └─► POS Integration Service  (event received, normalised to MenuOS schema)
        └─► Catalog Service      (item availability flag updated)
              └─► Publishing Engine  (automatic content push triggered)
                    └─► CDN           (updated manifest distributed)
                          └─► Screen Agent  (manifest received, reflow rules applied)
                                └─► Physical Screen  (item hidden, layout reflows)
                                      └─► Analytics Service  (event logged)
                                            └─► Screen Viewer  (status updated in real time)
```

**End-to-end target latency: < 60 seconds from POS event to screen update.**

---

## 10. Roles & Permissions

| Permission | Super-Admin | Brand Corporate | Brand IT | Franchisee |
|---|---|---|---|---|
| Onboard / configure brands | ✓ | ✗ | ✗ | ✗ |
| View master catalog | ✓ | ✓ | ✓ (read) | ✓ (read) |
| Edit master catalog | ✓ | ✓ | ✗ | ✗ |
| Design layout templates | ✓ | ✓ | ✗ | ✗ |
| Define locked / editable zones | ✓ | ✓ | ✗ | ✗ |
| Publish to all locations (instant) | ✓ | ✓ | ✗ | ✗ |
| Publish to all locations (scheduled) | ✓ | ✓ | ✗ | ✗ |
| Submit editable zone content | ✓ | ✓ | ✗ | ✓ |
| Approve franchisee zone submissions | ✓ | ✓ | ✗ | ✗ |
| View all screens (own brand) | ✓ | ✓ | ✓ | Own locations only |
| View screens (cross-brand) | ✓ (read) | ✗ | ✗ | ✗ |
| Configure POS connectors | ✓ | ✗ | ✓ | ✗ |
| Manage user accounts | ✓ (all) | ✓ (brand) | ✓ (brand) | ✓ (own) |
| View audit log | ✓ | ✓ | ✓ | ✓ (own locations) |
| View 86 dashboard | ✓ | ✓ | ✓ | ✓ (own locations) |

---

## 11. POS Integrations

### 11.1 Phase 1 Connectors

| POS System | Integration Method | Data Supported |
|---|---|---|
| Oracle MICROS | REST API + Webhook | Pricing, availability, catalog sync |
| NCR Aloha | REST API + Polling | Pricing, availability |
| Toast | Toast API (REST + Events) | Pricing, availability, modifier pricing |
| PAR Brink | REST API | Pricing, availability |
| Custom / Proprietary | Connector SDK | Via custom connector implementation |

### 11.2 Connector Requirements

- Each connector implements a standard interface: `authenticate()`, `syncCatalog()`, `syncPricing()`, `streamAvailability()`
- Connectors are independently deployable — a failure in one brand's connector does not affect others
- Brand IT admins configure credentials, polling intervals, and field mappings without engineering involvement
- All sync operations are logged; failed syncs trigger alerts and are automatically retried with exponential backoff

---

## 12. Phased Roadmap

| Phase | Timeline | Key Deliverables |
|---|---|---|
| **Phase 0 — Foundation** | Months 1–2 | Core infrastructure, multi-brand tenancy, auth/RBAC, catalog data model, POS connector framework, Screen Agent skeleton |
| **Phase 1 — MVP** | Months 3–5 | Master catalog CRUD, POS integration (pricing + 86), basic menu board designer (locked zones), 86 hide + reflow, screen viewer, corporate instant + scheduled publishing |
| **Phase 2 — Franchise** | Months 6–8 | Editable zones, franchisee approval workflow, dayparting, LTO automation, advanced reflow strategies, platform super-admin tier, analytics dashboard |
| **Phase 3 — Intelligence** | Months 9–12 | AI-assisted menu copy, menu engineering analytics, LTO performance reporting, multi-channel expansion (kiosk, online ordering), delivery aggregator integrations |

---

## 13. Open Questions

| # | Question | Owner | Priority |
|---|---|---|---|
| 1 | Should franchisee local specials require brand approval before going live on the board, or can they go live immediately within the formatting constraints? | Brand / Legal | Pre-Phase 2 |
| 2 | Can a franchisee-submitted local special item ever be promoted into the brand master catalog? If so, what is the workflow? | Product / Brand | Pre-Phase 2 |
| 3 | What is the exact reflow strategy default? Should brand corporate always configure this per template, or should there be a sensible platform default? | Product / Design | Pre-Phase 1 |
| 4 | Does the platform super-admin tier apply? If yes, is billing isolated per brand from day one? | Commercial / Engineering | Pre-Phase 0 |
| 5 | Should 86 events from MenuOS ever write back to the POS, or is MenuOS always a downstream consumer of POS availability state? | Product / Ops | Pre-Phase 1 |
| 6 | What is the maximum acceptable 86-to-screen latency from an operational SLA perspective? < 60 seconds is the current target — confirm with franchise operations teams. | Ops | Pre-Phase 1 |
| 7 | Which POS system should be prioritised for the first connector build given the current franchise estate distribution? | IT / Product | Pre-Phase 0 |

---

## 14. Glossary

| Term | Definition |
|---|---|
| **86 / 86'd** | Restaurant industry term for an item that is currently unavailable — sold out, out of stock, or otherwise unable to be fulfilled. |
| **Brand Tenant** | A single restaurant brand (e.g. "Burger Palace") operating as an isolated tenant within the MenuOS platform, with its own catalog, users, and estate. |
| **CMS** | Content Management System — software for creating, managing, and publishing digital content. |
| **Dayparting** | Dividing a restaurant's operating hours into time-based segments (Breakfast, Lunch, Dinner, Late Night), each serving a different menu. |
| **Editable Zone** | A zone within a layout template that brand corporate has delegated to franchisees to populate, within defined formatting and content constraints. |
| **Layout Manifest** | The compiled, publish-ready package sent to a Screen Agent, containing all content, reflow rules, and daypart schedules for a screen. |
| **Locked Zone** | A zone within a layout template that only brand corporate can populate. Franchisees cannot modify its content. |
| **LTO** | Limited Time Offer — a promotional menu item available for a defined date range, after which it is automatically removed from display. |
| **PLU** | Price Look-Up code — the unique identifier assigned to a menu item in the POS system, used to map POS records to MenuOS catalog items. |
| **POS** | Point of Sale — the system used to process orders and transactions. The authoritative source of pricing and item availability in MenuOS. |
| **Reflow** | The automatic redistribution of visible menu items within a layout zone when one or more items are hidden due to an 86 event. |
| **Screen Agent** | A lightweight software process running on in-store screen hardware. Receives layout manifests from the CDN, applies reflow rules locally, and reports sync status to MenuOS. |
| **Zone** | A defined rectangular region within a layout template assigned a type, content source, and locked or editable status. |