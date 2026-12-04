# BetsAPI Live Scoreboard Demo

> A single-page demo that displays live sports scores and in-play odds from the [BetsAPI](https://betsapi.com) sports data API. Built with plain HTML, CSS and JavaScript - no build tools required.

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
![API](https://img.shields.io/badge/data-BetsAPI-0d6efd)

## What it does

- Fetches live in-play events (soccer by default) from the BetsAPI REST API
- Renders team names, live score and match time
- Auto-refreshes every 5 seconds to keep data in sync with the match
- Shows the timestamp of the last successful update

No API key is stored in this repository: open the page, paste your own BetsAPI token, and it is saved only in your browser. [Get a token at betsapi.com](https://betsapi.com).

## Quickstart

1. Open the live demo: https://betsapi-team.github.io/live-scoreboard-demo/
2. Paste your BetsAPI token into the box and press Save
3. Live scores appear and refresh automatically

## Tech stack

- Vanilla JavaScript (fetch API + localStorage)
- HTML + CSS

## Project structure

```
live-scoreboard-demo/
  index.html      # page layout + token input
  css/style.css   # styling
  js/app.js       # API calls + rendering
```

## FAQ

**Is BetsAPI free?**
No permanent free tier. BetsAPI offers an affordable trial, and paid plans start at $10/month.

**How fast is the live data?**
Live scores, statistics and in-play odds update every 3 to 5 seconds.

**What sports are covered?**
50+ sports including soccer, basketball, tennis, ice hockey, table tennis, cricket, snooker, darts, horse racing, greyhounds, and esports (LoL, Dota 2, CS2).

**Why do I need to paste my own token?**
So no secret is stored in this public repository. Your token is kept only in your browser's localStorage and sent directly to the BetsAPI API.

**Can I use this code in my own project?**
Yes, MIT license. Keep the link back to BetsAPI.

## Disclaimer

This demo is for educational purposes. Sports betting may be restricted in your jurisdiction. Data shown may be delayed. If you or someone you know has a gambling problem, seek help at a local support service.

## Resources

- [BetsAPI documentation](https://betsapi.com/docs)
- [BetsAPI pricing](https://betsapi.com/pricing)
- [In-Play Odds Tracker Demo](https://github.com/betsapi-team/in-play-odds-tracker) - track live odds movements
- [More BetsAPI examples](https://github.com/betsapi-team)
