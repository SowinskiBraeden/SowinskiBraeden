---
title: Traffic Light Simulation
slug: traffic-lights
summary: A learning project to understand how traffic signal controllers work and to practise the Rust and WebAssembly I learned in class. It models NEMA dual-ring 8-phase control.
label: Project
date: 2026-11-13
status: Active
featured: true
order: 5
github: https://github.com/SowinskiBraeden/traffic-lights
demo: https://sowinskibraeden.github.io/traffic-lights/
tags: Rust, WebAssembly, JavaScript, HTML, Simulation
---

## Overview

This is a learning project. I wanted to understand how traffic signal controllers work, and to practise the Rust and WebAssembly I learned in class.

The controller logic is written in Rust and compiled to WebAssembly. A JavaScript and HTML front end draws the intersection and handles input.

## What It Models

It models NEMA dual-ring 8-phase control:

- Phase bitmasks
- Min and max green
- Gap-out timing
- Vehicle calls and recalls
- Yellow and all-red clearance

Try it in the [live demo](https://sowinskibraeden.github.io/traffic-lights/).
