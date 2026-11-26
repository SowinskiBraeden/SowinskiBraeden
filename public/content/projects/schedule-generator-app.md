---
title: Schedule Generator
slug: schedule-generator-app
summary: My high-school capstone. A Python program that builds a master timetable and student schedules from raw course requests. It scheduled 92.2% of 1,193 students with no critical conflicts.
label: Project
date: 2023-08-01
status: Completed
featured: true
order: 3
github: https://github.com/SowinskiBraeden/schedule-generator
tags: Python, Scheduling, Algorithms, Data Processing
---

## Overview

This was my high-school capstone at Sullivan Heights Secondary, built in 2022-2023 in Python. It takes raw course requests and produces a master timetable plus a schedule for each student.

It won the Capstone Project Recognition Award.

## How It Works

The generator runs in six steps:

1. Work out which courses have enough requests to run
2. Size the sections against class caps
3. Fill the sections with students
4. Place sections into semester blocks
5. Build each student's schedule
6. Move students to fix conflicts

## Results

On real course-selection data for 1,193 students, the final version scheduled 92.2% of them with no critical conflicts, in under a second. For the rest, it outputs suggested fixes an administrator can apply.

## Desktop App

[ScheduleGeneratorApp](https://github.com/SowinskiBraeden/ScheduleGeneratorApp) is the desktop front end for the algorithm.
