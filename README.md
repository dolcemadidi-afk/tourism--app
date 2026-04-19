# DesertOps SaaS

Modern multi-tenant SaaS web application for tourism activity companies that need to organize bookings, transport, staff coordination, and customer follow-up from one operational command center.

## What is included

- Marketing landing page that explains the tourism operations SaaS concept
- Dedicated workspace routes for overview, bookings, team, drivers, reviews, and company settings
- Responsive dashboard UI designed for desktop managers and mobile staff and drivers
- Multi-tenant Prisma schema modeling strict company-level data separation
- Mock operational data that demonstrates bookings, transport, tasks, alerts, and review automation
- Tenant-aware API routes for workspace summary, bookings, tasks, drivers, reviews, and company profile

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Prisma schema for PostgreSQL

## Local setup

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Product direction

The experience is designed as an operational command center:

- Managers see the entire day at a glance
- Staff see only the tasks and notes they need
- Drivers see pickups, routes, and transport status
- Super admins monitor companies, plans, and platform health

## Main routes

- `/` marketing entry page
- `/workspace` daily operations overview
- `/workspace/bookings` booking and activity board
- `/workspace/team` team coordination and task flow
- `/workspace/drivers` driver and transport dashboard
- `/workspace/reviews` customer follow-up and review automation
- `/workspace/company` tenant branding and SaaS controls

## Demo API routes

- `GET /api/session`
- `GET /api/companies/:companyId/overview`
- `GET, POST /api/companies/:companyId/bookings`
- `PATCH /api/companies/:companyId/bookings/:bookingId/status`
- `GET, POST /api/companies/:companyId/tasks`
- `PATCH /api/companies/:companyId/tasks/:taskId/status`
- `GET /api/companies/:companyId/drivers`
- `GET /api/companies/:companyId/reviews`
- `GET /api/companies/:companyId/company`

Use demo headers to simulate tenant-scoped access:

```bash
x-demo-company-id: cmp-desert-wings
x-demo-role: manager
```

Supported demo roles are `manager`, `staff`, `driver`, and `super_admin`.

## Multi-tenant security model

- Every business record is scoped to `companyId`
- Users belong to exactly one tenant except platform-level super admins
- Roles determine access to queries, actions, and dashboard sections
- Bookings, tasks, drivers, reviews, reminders, and notifications are tenant-owned

## Suggested next implementation steps

1. Add authentication with company-scoped sessions and route guards.
2. Connect Prisma to PostgreSQL and add row-level policies if using Supabase.
3. Add server actions or API routes for bookings, tasks, assignments, and follow-up automation.
4. Integrate WhatsApp, SMS, and email providers for post-activity messaging.
5. Add real-time driver updates and optional GPS tracking.
6. Replace the in-memory repository with Prisma-backed persistence and authenticated sessions.
