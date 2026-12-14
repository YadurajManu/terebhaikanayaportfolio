# CortX local voice assistant on ESP32-S3

By [Yaduraj Singh](/about)

Cognitive OS on ESP32-S3 Sense. Voice → faster-whisper → local LLM → Coqui TTS. VAD firmware, Opus compression.

## Where does the voice model run?

The ESP32-S3 captures speech and sends compressed audio to a FastAPI backend. The backend runs transcription, calls a locally hosted language model and synthesizes the reply. A Flutter app provides the controls.

## Problem

Wanted a wearable cognitive assistant that runs locally — no cloud round-trip per query. Two-person team, 36-hour hackathon.

## Engineering approach

- ESP32-S3 firmware: VAD detection, I2S mic, Opus encoding.
- FastAPI backend pipes audio → faster-whisper → LM Studio LLM → Coqui TTS.
- Neo4j stores conversation graph; Qdrant for semantic memory.
- Flutter app as control surface.

## Technical decisions

- Local LLM over OpenAI — privacy + cost.
- Used Opus audio compression to reduce the bandwidth needed for BLE transfers.

## Technology stack

ESP32-S3, FastAPI, Flutter, Neo4j, Qdrant

## Links

Related case study — [Tollgate for tracking LLM API costs by feature](/projects/tollgate)

[All projects](/projects) · [Contact Yaduraj Singh](/contact)
