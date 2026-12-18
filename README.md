# BetsAPI Live Sports Scoreboard Demo

A lightweight live sports scoreboard built with the BetsAPI sports data API. This project demonstrates how developers can retrieve in-play football events and display match information using plain HTML, CSS, and JavaScript.

No build tools or frontend frameworks are required.

## Live Demo

**Try the application:**  
https://betsapi-team.github.io/live-scoreboard-demo/

The demo requires your own BetsAPI API token.

## Features

- Retrieve in-play football events through the BetsAPI Events API.
- Display home and away team names.
- Show available live scores and match time information.
- Refresh event data by polling the API every five seconds.
- Display the time of the last successful request.
- Allow users to enter their own API token.
- Keep the API token out of the public source code.

**Important:** The five-second interval is the demo application's request interval. It does not guarantee that the underlying sports data changes or is updated every five seconds. Actual data availability and update frequency depend on the API source, event, endpoint, and account access.

## Technology Stack

- HTML
- CSS
- Vanilla JavaScript
- Fetch API
- Browser localStorage

No Node.js, package manager, build process, or frontend framework is required.

## Quick Start

1. Open the [Live Scoreboard Demo](https://betsapi-team.github.io/live-scoreboard-demo/).
2. Obtain an API token from [BetsAPI](https://betsapi.com/).
3. Enter your token in the demo.
4. Save the token.
5. The application requests in-play football events and displays the returned data.

The demo uses the BetsAPI Events API endpoint:

`GET https://api.b365api.com/v3/events/inplay`

The default sport identifier is `1` for soccer.

Check the official API documentation for authentication requirements, endpoint parameters, package permissions, and current data availability.

## Project Structure

```text
live-scoreboard-demo/
├── index.html
├── css/
│   └── style.css
└── js/
    └── app.js
```

- `index.html` — Page structure and API token input.
- `css/style.css` — Scoreboard layout and styling.
- `js/app.js` — API requests, event processing, and rendering.

## API Integration

The application sends a GET request to the BetsAPI Events API using the user's token and the selected sport identifier.

Example request:

```text
https://api.b365api.com/v3/events/inplay?token=YOUR_TOKEN&sport_id=1
```

The application processes the returned JSON data and displays available in-play events.

The demo uses fields such as:

- `id`
- `home.name`
- `away.name`
- `league.name`
- `ss`
- `timer.tm`
- `time_status`

The exact response fields and availability should always be checked against the official documentation for the endpoint.

## API Token Security

This is a browser-based demonstration.

The visitor enters their own API token, which is stored in the browser's localStorage and used by the JavaScript application to make API requests.

No API token is included in the public repository.

For production applications, consider a server-side integration that keeps API credentials outside the browser. Do not use this public demo on shared or untrusted devices with a sensitive API token.

## Data Coverage and Limitations

This example is configured for soccer using `sport_id=1`.

It demonstrates the process of retrieving in-play event data. It does not represent the complete sports, competition, bookmaker, or market coverage available through all BetsAPI products.

Actual access depends on the relevant API package and endpoint.

The application also does not guarantee that every event will have a live score or match timer available.

## Frequently Asked Questions

### Does this demo include a BetsAPI API token?

No. Each visitor must provide their own valid token.

### Does the scoreboard update automatically?

Yes. The application polls the in-play events endpoint every five seconds. This is the application's polling interval, not a guarantee of the underlying data provider's update frequency.

### Which sport does this example support?

The current example is configured for soccer with `sport_id=1`. Other sports require appropriate sport identifiers and access to the corresponding data.

### Can I use this project in a production application?

This repository is intended as an educational integration example. For production use, implement appropriate server-side credential management, request handling, caching, error handling, and monitoring. Check the repository's license before redistributing or incorporating its code.

## Official Resources

- [BetsAPI Website](https://betsapi.com/)
- [BetsAPI In-Play Events API Documentation](https://betsapi.com/docs/events/inplay.html)
- [In-Play Events JSON Response Sample](https://betsapi.com/docs/samples/inplay.json)
- [Sports Data API Integration Guide](https://betsapi.com/kb/api-integration-technical-guides/integrate-sports-data-api)
- [BetsAPI API Documentation](https://betsapi.com/docs/)
- [BetsAPI Pricing and Packages](https://betsapi.com/mm/pricing)
- [BetsAPI In-Play Odds Tracker Demo](https://github.com/betsapi-team/in-play-odds-tracker)

## Disclaimer

This project is provided for educational and demonstration purposes. Data availability and timing may vary. Sports betting may be restricted in certain jurisdictions. Users are responsible for complying with applicable laws and the relevant API terms.
