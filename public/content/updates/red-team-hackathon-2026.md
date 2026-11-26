---
title: 3rd Place at the inaugural Red Team Hackathon
slug: red-team-hackathon-2026
summary: Team Cerberus Gate placed third with Find My Force, a prototype that classified RF signals, grouped related receiver readings and estimated emitter locations.
label: Update
date: 2026-03-12
status: Achievement
featured: true
order: 3
tags: Hackathon, RF, Machine Learning, Geolocation, BCIT
---

## Team Cerberus Gate

At the inaugural Red Team Hackathon, I competed with **Team Cerberus Gate** on the **Find My Force** challenge.

We built a prototype for identifying and tracking platforms from their Radio Frequency (RF) emissions. It combined machine-learning signal classification, modulation analysis, observation grouping and emitter geolocation.

## Project

Find My Force was a pipeline. It took RF observations from multiple receivers, classified the signal type and modulation, grouped related readings and estimated where the emitter was likely located.

The prototype had services for processing IQ signal snapshots, identifying known and unknown signal patterns, associating readings from different receivers and producing geolocation estimates with uncertainty values. Together these turned separate receiver observations into a picture of likely emitters and how they moved over time.

## My Role

I mainly built the geolocation services that estimated emitter positions from grouped receiver observations. I converted receiver latitude and longitude into a local coordinate system, estimated distance from RSSI values with a path-loss model, and applied weighted least-squares trilateration to produce latitude/longitude estimates with an uncertainty radius.

I also helped with the signal-processing pipeline, including AI classification and grouping of signal readings. Classified observations were grouped by comparing timestamp, predicted label, embedding similarity, RSSI and time-of-arrival data before being passed to the geolocation system.

## Result

Our team finished **3rd place** and also received the **Best Dressed Award**.

## Notes

The requirements were vague, the timeline was short and the prototype had to work by the end. The part I liked most was connecting raw signal data to an answer: what a signal might be and where it came from.
