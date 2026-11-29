---
title: myboker.org
slug: myboker-org
summary: A home poker league tracker for my poker group, with player stats, leaderboards, session history and settlement tracking. A quick tool I built with heavy AI help.
label: Project
date: 2026-06-28
status: Active
featured: false
order: 8
github: https://github.com/SowinskiBraeden/boker
demo: https://myboker.org
tags: Python, Flask, Jinja, Chart.js, PostgreSQL, Cloudflare
---

## Overview

This started as a small tool called Boker for tracking buy-ins and payouts during poker nights with my group. It's now [myboker.org](https://myboker.org). It's a quick tool I built with heavy AI help.

It records sessions, buy-ins and rebuys, works out settlements and payouts, and shows per-player stats and leaderboards over time. Players can check standings and session history. There's an admin area for entering data during and after a game.

## Security

Sign-ups were getting hit by spam bot registrations, so I added [Cloudflare Turnstile](https://www.cloudflare.com/products/turnstile/) to the registration form. The token is checked server-side before an account is created, which stopped the spam without adding a CAPTCHA puzzle for real players.
