# Yaduraj Singh

Yaduraj Singh studies computer science at Gautam Buddha University. He built Fleet OS for container deployment and Raunak for event ticketing.

B.Tech in Computer Science and Engineering (Artificial Intelligence) at Gautam Buddha University, expected 2028. Open to software engineering internships and junior roles.

[About Yaduraj](/about) · [Browse projects](/projects) · [Download résumé (PDF)](/Resume_Web.pdf) · [Contact](/contact)

## Research and publication

[Development of a Real-Time Multi Modal Sensor for Field Based Microplastic Detection](https://ieeexplore.ieee.org/document/11469066/)

Yaduraj Singh co-authored this 2026 IEEE conference paper on microplastic detection in water. He contributed to YOLOv8 model training and developed parts of the application and backend.

[DOI 10.1109/IC3ECSBHI67834.2026.11469066](https://doi.org/10.1109/IC3ECSBHI67834.2026.11469066)

## Highlights

- Built Fleet OS to deploy Linux containers on ARM and x86 machines, including workers behind a home router.
- Implemented WebRTC signaling with Node.js and Socket.IO, with Redis for matchmaking and TURN for relay fallback.
- Designed tenant isolation and role-based access for a hospital management application.
- Connected Cashfree checkout to event bookings and QR admission in Raunak.
- Built a voice assistant in a two-person team using an ESP32-S3, FastAPI and Flutter.
- Co-authored an IEEE paper on microplastic detection and contributed to YOLOv8 model training.

## By the numbers

- **2,000+** users in production
- **09** shipped projects
- **03** hackathons won
- **04** self-hosted servers

## Now building

**[Fleet OS](/projects/fleet-os)** (open source · Apache-2.0) — A self-hosted deployment platform for Linux containers across hardware you already own. Deploy from the CLI or GitHub, build on opted-in machines, and serve apps from behind NAT.

- Go agents open an outbound connection to the control plane, so worker nodes can sit behind a home router without port forwarding.
- Fleet filters nodes by Docker platform, capacity and placement rules, then shows why each candidate was accepted or rejected.
- Health checks gate stateless rollouts. Pinned databases and local volumes stay with their data node.

## Projects

### [Fleet OS](/projects/fleet-os)

A self-hosted deployment platform for Linux containers across hardware you already own. Deploy from the CLI or GitHub, build on opted-in machines, and serve apps from behind NAT.

- Category: Infra · Orchestration
- Stack: Go, TypeScript, Fastify, Drizzle ORM, PostgreSQL, Redis, Docker BuildKit / Buildx, React, Vite, Caddy
- Live: https://fleet.plastikworld.xyz

### [Raunak](/projects/raunak)

Raunak is a Next.js event ticketing platform for organizers and attendees. It connects event listings, Cashfree checkout and QR check-in.

- Category: Event Tech · Full-Stack Product
- Stack: Next.js 16, TypeScript, PostgreSQL, Prisma, Cashfree
- Live: https://raunak.yaduraj.me

### [Aarogya Setu](/projects/aarogya-setu)

A multi-tenant hospital application for appointments, patient records, billing and department queues. The demo uses the name Aarogya360.

- Category: SaaS · Self-hosted
- Stack: Next.js 14, TypeScript, Prisma, PostgreSQL, Redis, Docker
- Live: https://arogya.yaduraj.me

### [Tollgate](/projects/tollgate)

Tollgate is a proxy for LLM APIs that attributes costs to product features and enforces spending limits.

- Category: LLMOps · Proxy
- Stack: OpenAI API, Anthropic API, OpenRouter, Vercel
- Live: https://tollgate.yaduraj.me/

### [MuhDikhai](/projects/muhdikhai)

WebRTC video chat with a Node.js signaling server, Socket.io offer/answer exchange, Redis matchmaking and configurable TURN fallback.

- Category: Real-time · WebRTC
- Stack: Node.js, TypeScript, WebRTC, Socket.io, Redis, PostgreSQL

### [SecondMind / CortX](/projects/cortx)

Cognitive OS on ESP32-S3 Sense. Voice → faster-whisper → local LLM → Coqui TTS. VAD firmware, Opus compression.

- Category: Hackathon Winner
- Stack: ESP32-S3, FastAPI, Flutter, Neo4j, Qdrant

### [GBU Timetable](/projects/gbu-timetable)

An iOS timetable for Gautam Buddha University students, with schedule updates in the app and a home-screen widget.

- Category: iOS · WidgetKit
- Stack: SwiftUI, Combine, WidgetKit

### [Maakosh](/projects/maakosh)

Maternal & neonatal health iOS app. Wearable sensor integration (MAX30100, EMG) for real-time vitals. Role-based.

- Category: Hackathon Winner
- Stack: Swift, Firebase, ThingSpeak

### [Bolonyay](/projects/bolonyay)

Multilingual legal aid iOS app — petitioners with regional advocates. Voice-assisted forms, automated PDF reports.

- Category: iOS · Legal Aid
- Stack: Swift, Firestore, PDFKit, STT

## Stack

- **Languages:** TypeScript, Python, Go, Swift, C/C++, Dart
- **Web & APIs:** Next.js, React, Node.js, Fastify, Express, FastAPI, Tailwind
- **Mobile:** SwiftUI, UIKit, Combine, WidgetKit, AVFoundation, Flutter
- **AI & ML:** faster-whisper, Coqui TTS, LM Studio
- **Data:** PostgreSQL, Redis, Firebase, Prisma, Drizzle ORM, Qdrant, Neo4j
- **Infrastructure:** Linux, Docker, Docker Buildx, GitHub Actions, Nginx, systemd, PM2, Certbot, Vercel
- **Real-time:** WebRTC, ICE/STUN/TURN, coturn, Socket.io, Cloudflare Tunnel
- **Embedded:** ESP32-S3, FreeRTOS, BLE, Opus

## Contact

- Email: yadurajsingham@gmail.com
- GitHub: https://github.com/YadurajManu
- LinkedIn: https://www.linkedin.com/in/yadurajenc
- Résumé: https://yaduraj.me/Resume_Web.pdf
