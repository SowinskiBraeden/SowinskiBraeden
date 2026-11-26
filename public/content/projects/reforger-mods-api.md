---
title: ReforgerMods.net
slug: reforger-mods-api
summary: An API and data platform for Arma Reforger. It tracks the game's public servers and mods and handles about 13M requests a month, 1.8M of them from external API clients.
label: Project
date: 2026-07-06
status: Active
featured: true
order: 1
demo: https://reforgermods.net
tags: Go, OCaml, SQLite, REST API, Caching, Rate Limiting, Cloudflare, Linux
---

## Overview

The Arma Reforger Workshop has no real API. Anyone building a hosting panel, bot or dashboard around mod data had to scrape pages themselves. I built ReforgerMods.net in 2024 to fix that. It's a public API and data platform for the Reforger ecosystem, live at [reforgermods.net](https://reforgermods.net).

It started as a small Workshop metadata scraper. It now tracks 4,300+ online servers and 32,000+ mods. It also keeps 83,000+ recently offline servers for a grace period before dropping them. All of it feeds usage and popularity analytics.

## Traffic

In the 30 days to Nov 25, 2026 it handled about 13.0M requests at a 0.1% error rate:

- 8.7M were the website's own server-side API calls
- 1.8M came from external API clients, about 60K a day
- 1.67M came from my internal tools
- 554K came from site visitors

Cloudflare saw 214K unique visitors and 7.49M edge requests over the same period.

## What It Does

The core is a REST API written in Go (`/v2`, with `/v1` still running for existing integrations). It covers:

- Searching and listing Workshop mods, with filtering, sorting and pagination
- Mod detail lookups, including dependencies and version history
- Server discovery and per-server detail, refreshed roughly every minute
- Population history and other ecosystem data

Full docs, including endpoint references and rate limits, are at [reforgermods.net/api](https://reforgermods.net/api).

## Caching and Reliability

A scraper-backed API falls apart if the upstream source is slow, so caching went in early. Responses are served from cache against a fresh TTL and a stale TTL. Stale data is still served right away while a background job refreshes it, so callers don't wait on a live scrape. A cold miss starts an async refresh job and returns `202 Accepted` with a job reference instead of blocking the request.

Clients get `ETag` support for cheap `304` responses.

## Auth, Rate Limiting and Tiers

Requests authenticate with API keys, and rate limits are enforced per key. Free, Developer and Pro tiers each get their own request budget. The paid tier is billed through Stripe.

## Production and Infrastructure

I run the whole stack myself. Linux VPS, systemd services, Caddy as a reverse proxy, Cloudflare in front and Docker where it makes sense. Parts of the platform run on Cloudflare Workers with R2. Uptime Kuma watches service health and fail2ban handles basic hardening.

The site and the API are separate pieces. They get deployed and updated independently.

I built an internal dashboard that splits traffic by source (website, external API, internal tools, visitors, bots, launcher) and tracks error rate, p95 latency and cache hit rate.

## Data Pipeline

Behind the API sits a separate analytics pipeline. A Go indexer writes to SQLite. An OCaml worker handles the periodic aggregation: historical server and mod data, exposure and deployment numbers, and dependency relationships. It then publishes the results atomically for the API to read. The pipeline runs on systemd timers.

The platform also has a few admin tools (config generation, dependency checking, hosting calculators) and an experimental desktop client built on the API.

## Source

ReforgerMods.net is closed source on purpose. The way the data is collected is the product's edge.

## Notes

This is the first project where other people's software depends on mine. Uptime and backwards compatibility matter, and a breaking change lands on people who didn't write the code.
