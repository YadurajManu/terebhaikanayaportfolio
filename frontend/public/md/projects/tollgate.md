# Tollgate for tracking LLM API costs by feature

By [Yaduraj Singh](/about)

Tollgate is a proxy for LLM APIs that attributes costs to product features and enforces spending limits.

## How does Tollgate track LLM costs by feature?

Route model requests through Tollgate and tag each request with the feature that triggered it. The gateway groups spend by tag, checks budgets and can reuse cached responses for exact matches.

## Problem

LLM spend is invisible until the invoice arrives. There is no per-feature breakdown, no cache between identical calls, and nothing standing between a looping agent and an overnight surprise bill.

## Engineering approach

- Point one base_url at Tollgate — OpenAI, Anthropic, xAI, OpenRouter, Gemini and more. No SDK rewrite.
- Per-feature (tag) spend visibility, so cost is attributed to the feature that caused it.
- Exact-match prompt caching, so identical calls stop being paid for twice.
- Hard budgets plus runaway-agent alerts and guards — stop burn before it becomes a bill.

## Technical decisions

- OpenAI-compatible surface over a client library — adopting it is a base URL change, not a migration.
- Proxy rather than SDK wrapper, so every language and framework is covered at once.
- Budgets enforced at the gateway — a guard the calling code cannot forget to apply.

## Technology stack

OpenAI API, Anthropic API, OpenRouter, Vercel

## Links

[Open Tollgate](https://tollgate.yaduraj.me/)

Related case study — [Fleet OS for ARM and x86 container deployment](/projects/fleet-os)

[All projects](/projects) · [Contact Yaduraj Singh](/contact)
