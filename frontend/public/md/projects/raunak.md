# Raunak event ticketing and QR check-in

By [Yaduraj Singh](/about)

Raunak is a Next.js event ticketing platform for organizers and attendees. It connects event listings, Cashfree checkout and QR check-in.

## How does Raunak confirm a paid ticket?

Raunak holds ticket inventory during checkout. The Next.js backend checks the Cashfree webhook signature and order state before confirming a booking, with a guard against duplicate confirmations. At entry, staff scan the signed QR code to check whether the ticket has already been used.

## Problem

A successful payment needs to result in one confirmed booking. At the venue, staff also need to know whether the ticket is still valid and whether someone has already used it.

## Engineering approach

- Organizers configure event details, media, ticket prices and inventory, then submit listings for review before publication.
- Attendees can book free tickets or use Cashfree checkout for paid tickets; bookings and inventory are validated by the platform.
- Tickets include a signed admission QR and PDF, with configurable email delivery and optional WhatsApp delivery.
- At the entrance, staff can scan a ticket or look it up manually, with feedback for duplicate, cancelled and refunded tickets.

## Technical decisions

- Keep event publishing behind a review step, while giving organizers a workspace for event setup and booking management.
- Tie entry validation to booking status so staff can identify tickets that cannot be admitted.

## What happens when a callback or scan repeats?

Payment confirmation and event admission are separate decisions. Receiving a payment callback twice should still produce one booking. Scanning the same ticket twice should show staff that the first admission was already recorded.

- [Raunak booking flow and project scope](https://github.com/YadurajManu/raunak#readme)
- [Cashfree webhook signature verification](https://www.cashfree.com/docs/payments/online/webhooks/signature-verification)

## Technology stack

Next.js 16, TypeScript, PostgreSQL, Prisma, Cashfree

## Links

[Open Raunak](https://raunak.yaduraj.me)

[Raunak source code on GitHub](https://github.com/YadurajManu/raunak)

Related case study — [Aarogya Setu hospital software with Prisma](/projects/aarogya-setu)

[All projects](/projects) · [Contact Yaduraj Singh](/contact)
