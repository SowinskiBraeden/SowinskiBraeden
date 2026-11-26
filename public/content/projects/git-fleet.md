---
title: git-fleet
slug: git-fleet
summary: A small OCaml Git extension that manages multiple push destinations on one remote. Planned features beyond remote management aren't built yet.
label: Project
date: 2026-10-17
status: Active
featured: false
order: 7
github: https://github.com/SowinskiBraeden/git-fleet
tags: OCaml, CLI, Git, Dune, Developer Tools
---

## Overview

`git-fleet` is a small Git extension written in OCaml. It manages multiple push destinations on one remote.

Most of my repositories live on GitHub with a self-hosted mirror. Keeping both in sync meant hand-editing remote config in every new project. The tool started as a few shell scripts for setting up dual-push repositories and is being rebuilt in OCaml as one command. Git exposes any `git-*` executable on `PATH` as a subcommand, so it installs as `git fleet`.

## How It Works

`git-fleet` doesn't keep its own state. It configures ordinary Git remotes. A remote fetches from one URL and can push to several, which is how one repository stays mirrored on more than one host.

The catch is that a remote with no `pushurl` pushes to the URL it fetches from. Once it has one `pushurl`, Git pushes *only* to the URLs listed there. So `git fleet add` writes out the existing destination before adding a new one. `git fleet remove` collapses the config back to plain Git behaviour once the only destination left is the fetch URL.

```sh
git fleet status
git fleet add git@github.com:user/project.git
git fleet remove git@github.com:user/project.git --dry-run
```

## Focus Areas

- Remote config is modelled as a plan that can be previewed before it's applied, so `--dry-run` works on every command that changes something
- Git is run directly as a subprocess, not through a shell, which avoids quoting and injection problems
- The resulting config looks the same as what someone would write by hand
- Tests run against temporary repositories, so the suite never touches the config of the repository it runs in

## Notes

This is my first real project in OCaml. The remote state is a small, closed set of shapes, and the type system makes it hard to forget a case. That matters when the tool's whole job is rewriting config that people's pushes depend on.

Version 0.2.0 covers remote management: `status`, `add` and `remove`. Other planned features, like creating a repository on several hosts at once, aren't built yet.
