---
title: Chess in Rust
slug: chess
summary: A chess game in Rust with the full move rules and a desktop UI. The engine part (search and evaluation) is still in progress.
label: Project
date: 2026-11-14
status: In Progress
featured: false
order: 6
github: https://github.com/SowinskiBraeden/chess
tags: Rust, Bitboards, egui, Game Logic
---

## Overview

A chess program I'm writing in Rust. The game logic and a desktop interface work. It isn't a full engine yet. There's no search or evaluation, so it can't pick its own moves.

## Game Logic

- The board is stored as bitboards, one `u64` per piece type and colour
- Attack generation for every piece
- Pseudo-legal moves are filtered so the king can't move into or stay in check
- Castling with castling-rights tracking, en passant and pawn promotion
- Checkmate and stalemate detection
- Move history, captured pieces and a material score

## Interface

The desktop UI is built with eframe/egui. Click a piece to select it, then click a square to move. A side panel shows whose turn it is, the material score, captured pieces and the game result, with a button to start a new game.

## Next

Search and evaluation, so it can play a move on its own. Promotion in the UI always picks a queen for now. Draw rules beyond stalemate (fifty-move rule, threefold repetition) aren't in yet either.
