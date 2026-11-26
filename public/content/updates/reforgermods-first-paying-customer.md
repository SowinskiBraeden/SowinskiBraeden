---
title: ReforgerMods.net API gets its first paying customer
slug: reforgermods-first-paying-customer
summary: On July 14, 2026 the ReforgerMods.net API picked up its first paying customer. As of November 26, 2026 it handles roughly 13M requests a month, about 60K a day of them from API consumers.
label: Update
date: 2026-07-14
status: Milestone
featured: true
order: 1
tags: ReforgerMods.net, API, Stripe, Cloudflare, Go
---

## First Paying Customer

On **July 14, 2026**, the [ReforgerMods.net](./entry.html?type=projects&slug=reforger-mods-api) API got its first paying customer.

ReforgerMods.net is a public API and data platform for Arma Reforger. I started it in 2024 because the Workshop has no real API. Anyone building a hosting panel, bot or dashboard around mod data had to scrape pages themselves.

Access works through API keys on three tiers: Free, Developer and Pro. Each has its own rate limit, and the paid tier is billed through Stripe. Traffic shows people are using it. A payment shows someone decided it was worth building on.
## Where It Is Now

As of **November 26, 2026**, the platform handles roughly **13M requests a month**.

About **60K requests a day** come from external API consumers. That's other people's software calling the API directly, separate from the website's own traffic.

My internal dashboard splits every request by where it came from. Over the last 30 days: **13.26M requests** in total, **1.87M** from external API clients (about 62K a day), at a **0.1%** overall error rate.

![ReforgerMods.net internal dashboard, last 30 days: 13,260,635 requests, 1,868,948 from external API clients, traffic split by category](./public/images/updates/reforgermods-dashboard.png)

Cloudflare's numbers for the same period are lower: **7.51M requests**, **1.4M visits** and a **0.16% 5xx error rate**. That's expected. Loading a page on reforgermods.net makes API calls from the website's server, and those never pass through Cloudflare. The dashboard counts them (the 8.86M "Website -> API" requests above). Cloudflare only sees what arrives from outside.

![Cloudflare analytics for reforgermods.net, Oct 27 to Nov 26, 2026: 7.51M requests, 1.4M visits, 0.16% 5xx error rate](./public/images/updates/reforgermods-cloudflare-traffic.png)

Of the traffic Cloudflare does see, most goes straight to the API: **4.4M requests to api.reforgermods.net** against 3.1M to the website itself, with requests coming from all over the world.

![Top hosts and top countries for reforgermods.net over the same period: 4.4M requests to api.reforgermods.net, 3.1M to reforgermods.net](./public/images/updates/reforgermods-cloudflare-hosts.png)

## Notes

A free API that breaks is an annoyance. A paid one that breaks is a broken promise. Having a paying customer made uptime, backwards compatibility and clear rate limits commitments rather than nice-to-haves.
