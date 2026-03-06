# MenuOS Admin Frontend Prototype

Frontend-only implementation of the MenuOS admin experience based on `PRD/fullstack.md` and `PRD/frontend.md`.

## Stack
- Next.js App Router + TypeScript
- Tailwind CSS + shadcn-style UI primitives
- Zustand for builder cross-pane state and draft persistence
- TanStack Query for async mock service contracts
- Zod for builder constraint validation

## Run
```bash
npm install
npm run dev
```

## Quality Commands
```bash
npm run lint
npm run typecheck
npm run test
```

## Route Map
- `/overview` High-fidelity command center
- `/builder/template-breakfast-main` High-fidelity split editor + live preview
- `/catalog` Catalog shell
- `/screens` Location/screen directory shell
- `/screens/[locationId]` Screen detail with shared preview renderer
- `/publishing` Publish history and actions
- `/approvals` Editable-zone approval workflow
- `/integrations` POS sync/connector health
- `/audit` Activity log shell
- `/settings` Role/session/tenant settings shell

## Frontend-Only Data Model
- Domain types in `src/types/domain.ts`
- Mock fixtures in `src/mocks/domain-data.ts`
- Async service contracts in `src/services/menuos-service.ts`

## Builder Behavior
- Left editor tabs: `Template`, `Zones`, `Styles`, `Rules`, `Publish`
- Right pane uses the shared `BoardRenderer`
- `simulate86` and reflow strategy previews are mocked via service contracts
- Drafts are persisted with Zustand `persist` middleware

## Notes
- No backend integration is included in this milestone.
- Service interfaces are designed to be forward-compatible with real APIs.
