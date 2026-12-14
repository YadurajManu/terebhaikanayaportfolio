# Aarogya Setu hospital software with Prisma

By [Yaduraj Singh](/about)

A multi-tenant hospital application for appointments, patient records, billing and department queues. The demo uses the name Aarogya360.

## How are hospital records separated?

The application stores records for multiple hospitals in shared PostgreSQL tables. Tenant boundaries apply to rows, while roles determine which actions a user can take. Prisma handles database access and Redis holds queue state.

## Problem

Hospitals need to manage appointments, queues and billing without mixing records between organizations. Staff and patients also need different permissions within each hospital.

## Engineering approach

- Designed a 6-tier RBAC matrix from scratch (super-admin → patient).
- Multi-tenant Postgres with Prisma — schema-per-tenant evaluated, settled on row-level isolation.
- Redis for queue state, session, and rate-limit. NextAuth for sessions.
- Self-hosted on a Linux VPS behind Nginx with auto-renew SSL via Certbot.
- GitHub Actions → Docker Compose deploy on push to main.

## Technical decisions

- Chose Prisma over raw SQL for type-safety across 9 modules.
- Picked self-hosted over Vercel — cost predictability + SSH debug access.
- OPD/IPD queue logic kept stateful in Redis — sub-100ms updates.

## Technology stack

Next.js 14, TypeScript, Prisma, PostgreSQL, Redis, Docker

## Links

[Open Aarogya Setu](https://arogya.yaduraj.me)

Related case study — [Raunak event ticketing and QR check-in](/projects/raunak)

[All projects](/projects) · [Contact Yaduraj Singh](/contact)
