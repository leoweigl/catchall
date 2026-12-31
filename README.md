# catchall

> Room for what's on your mind.

[![Deploy](https://img.shields.io/github/actions/workflow/status/leoweigl/catchall/deploy.yml?branch=main&label=deploy)](https://github.com/leoweigl/catchall/actions/workflows/deploy.yml)
![TypeScript strict](https://img.shields.io/badge/TypeScript-strict-3178c6?logo=typescript&logoColor=white)
![Tested with Vitest](https://img.shields.io/badge/tested_with-Vitest-6e9f18?logo=vitest&logoColor=white)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE)

**[▶ Try it live](https://leoweigl.github.io/catchall/)** – no account needed, your data stays in your browser.

<p align="center">
  <img src="docs/media/demo.gif" alt="Capturing a thought, deciding on it in review, checking it off on the desk and finding it in the archive" width="320">
</p>

## The idea

Most to-do apps make you decide the moment you write something down. catchall separates the two:
**capture** a thought in seconds to clear your head, then **decide** later what it becomes – or let it go.

Besides _how urgent_ something is, catchall also asks _how much it weighs on you_. Something can be urgent but harmless, or not urgent at all and still keep you up at night.

## Features

### Capture

- Write freely – typing and saving is always enough
- Optionally classify by urgency, weight and kind with one tap each
- Confirmation toast, then the field is empty again

### Review

- Open thoughts come up one at a time, as a stack
- One decision per thought: **To Do**, **Clarify**, **Discuss** or **Release**

### Desk

- Everything you decided on and haven't finished, grouped by decision
- Check items off with a short animation
- Collapse sections you don't need right now

### Archive

- Finished and released thoughts – nothing is ever deleted
- Most recently closed first

### Export & Import

- Save all thoughts as a JSON file, as a backup or to move them to another device
- Importing merges instead of replacing: new thoughts are added, and for known ones the latest change wins
- Files are checked first; an invalid one changes nothing

<p align="center">
  <img src="docs/media/export-import.gif" alt="Exporting thoughts on one device and importing the file on another, where they appear on the desk" width="700">
</p>

## How it works

Every thought can be classified on three independent axes, with at most one value each:

| Axis    | Question                                | Values                             |
| ------- | --------------------------------------- | ---------------------------------- |
| Urgency | How soon does something need to happen? | Now · Soon · Someday               |
| Weight  | How much is it on my mind?              | Heavy · On my mind · No big deal   |
| Kind    | What is it?                             | Idea · Worry · Reminder · Question |

The review stack only shows thoughts without a decision, sorted by:

1. **Urgency** – Now, then _unclassified_ thoughts, then Soon, Someday and no urgency
2. **Weight** – Heavy before On my mind before No big deal
3. **Age** – oldest first

<p align="center">
  <img src="docs/media/desktop-review.png" alt="Review screen on a desktop" width="700">
</p>

## Technical decisions

- **No UI framework** – plain TypeScript and the DOM, to understand what frameworks do for you
- **Local-first** – data lives in `localStorage`, so the app works without an account or a server
- **Export/import before sync** – moves data between devices without accounts or a server
- **Versioned export format** – the app can recognize files from a newer version
- **Validated on load and import** – stored data and imported files pass through type guards before the app trusts them
- **Compiler-checked lookups** – labels and chip colors are mapped types over the possible values; a missing entry is a build error
- **Platform over libraries** – menu via the Popover API, positioned with CSS Anchor Positioning
- **Pure functions for logic** – filtering, sorting and merging take arrays and return a new one
- **Tests gate deployment** – CI runs the test suite before every build and deploy

## Tech stack

- **Language:** TypeScript (strict)
- **Styling:** Tailwind CSS
- **Build:** Vite
- **Tests:** Vitest
- **Formatting:** Prettier
- **Hosting:** GitHub Pages via GitHub Actions

## Project structure

```
src/
├── components/   reusable UI building blocks (header, chips, toast …)
├── data/         values, labels, UI texts, colors, routes
├── lib/          helpers: type guards, error handling, toasts
├── screens/      one folder per screen: capture, review, desk, archive
├── storage/      reading and writing thoughts to localStorage
├── thoughts/     pure logic: build, filter, sort, merge, export and import
├── types.ts      shared types, derived from the values in data/
└── main.ts       entry point and hash routing
tests/            mirrors src/
```

Values are defined once; types, labels and colors build on them:

```mermaid
flowchart LR
    values["data/optionGroup<br/>values"] --> types["types.ts"]
    types --> lookups["data/valueLabels<br/>data/chipColors"]
    values --> ui["components & screens"]
    lookups --> ui
    storage["storage/"] --> ui
    logic["thoughts/<br/>filter, sort & merge"] --> ui
```

## Getting started

Requires a current Node.js LTS (22 or newer).

```bash
git clone https://github.com/leoweigl/catchall.git
cd catchall
npm install
npm run dev
```

| Script                 | What it does                        |
| ---------------------- | ----------------------------------- |
| `npm run dev`          | Start the dev server                |
| `npm run build`        | Type-check and build for production |
| `npm run preview`      | Serve the production build locally  |
| `npm test`             | Run tests in watch mode             |
| `npm run test:run`     | Run tests once                      |
| `npm run format`       | Format all files with Prettier      |
| `npm run format:check` | Check formatting                    |

## Roadmap

### Next

- [ ] Save with Ctrl/Cmd + Enter
- [ ] Desk: keep sections collapsed after checking something off
- [ ] Archive: tell apart _done_ and _released_ thoughts

### Later

- [ ] Change a thought's classification during review
- [ ] Show how many thoughts are left in the review stack
- [ ] Make the review look like an actual stack of cards
- [ ] Show how many thoughts an import added or updated
- [ ] Installable and offline-ready (PWA)

### Ideas

- Group thoughts by topic
- Optional sync between devices with a Java / Spring Boot backend – local-first stays the default

## License

[MIT](LICENSE) © Leonhard Weigl
