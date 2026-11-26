---
title: DayZ.R Discord Bot
slug: dayz-reforger-bot
summary: A free, open-source Discord bot for DayZ servers on Nitrado. It turned the server's admin logs into killfeeds, player stats, alarm zones and faction tools. Developed from Dec 2022 to early 2025.
label: Project
date: 2022-12-01
status: Discontinued
featured: true
order: 4
github: https://github.com/SowinskiBraeden/dayz-reforger
tags: Node.js, discord.js, MongoDB, Log Parsing, Nitrado
---

## Why It Existed

DayZ communities on Nitrado were paying for killfeed bots. DayZ.R was a free, open-source (MIT) alternative for killfeeds, alarms, player stats and faction tools. It started as a small bot for factions to pick armbands and grew from there.

## Log Pipeline

Nitrado only exposes in-game activity through the server's admin log (`.ADM`) file. Every 5 minutes, for each Discord server, the bot:

1. Lists the game server's config directory through the Nitrado API and downloads the newest `.ADM` file
2. Finds the last line it processed and reads forward from there. That line is saved per server in MongoDB, so a restart doesn't replay the log.
3. Matches each line against regular expressions for connects, disconnects, positions, hits and deaths
4. Updates the player records in MongoDB as each event is read

Kills need context from neighbouring lines. A PvP kill is a `hit by Player` line followed by `killed by Player`. Vehicle, explosive and landmine deaths each look different, and some kills show up without the hit line at all. Duplicate lines and unknown entities are skipped.

## What It Built From the Logs

- **Killfeed** with killer, victim, weapon, distance and the nearest named location, found by comparing the victim's position against map locations for Chernarus, Livonia and Sakhal
- **Player stats**: sessions and playtime, kills and deaths, and hits taken and landed per body part and per weapon
- **Combat rating**: an Elo rating for each player (K = 32, starting at 800), with history
- **Alarm zones and UAVs**: a player inside a zone's radius triggers a ping. Zones can also auto-ban players who enter, kill someone or place a fireplace inside them.
- **Combat-log detection**: flags players who disconnect within a set time after taking damage
- Faction armbands, an in-game bank with bounties and purchasable UAVs and EMPs, timed events such as player tracking, and scheduled server restarts

## Reliability and Scale

- Nitrado API calls retry after a delay. Credentials that fail are marked and skipped instead of erroring every cycle.
- Nitrado API tokens are stored encrypted (AES-256-CBC) in MongoDB
- Discord sharding through discord.js's `ShardingManager`, with guild and user counts aggregated across shards
- A migration script moved player stats to a new schema, and the log handlers and commands were updated to match

## Status

Discontinued. Active development ran from Dec 2022 to early 2025. I wrote about 570 of the repo's 609 commits.
