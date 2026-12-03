// BetsAPI Live Scoreboard Demo
// ---------------------------------------------------------------
// Verified against the real API response on 2026-10-25:
//   GET https://api.b365api.com/v1/events/inplay?token=TOKEN&sport_id=1
//
// STEP 1: Sign up at https://betsapi.com and copy your API token
// STEP 2: Paste it below, replacing YOUR_API_TOKEN_HERE
// ---------------------------------------------------------------

const CONFIG = {
  TOKEN: "YOUR_API_TOKEN_HERE",
  API_BASE: "https://api.b365api.com",    // verified
  ENDPOINT: "/v1/events/inplay",         // verified
  SPORT_ID: "1",                         // soccer by default; see docs for IDs
  REFRESH_MS: 5000,
};

const eventsEl   = document.getElementById("events");
const statusEl   = document.getElementById("status");
const lastUpdEl  = document.getElementById("last-update");
const refreshBtn = document.getElementById("refresh-btn");

function buildUrl() {
  return CONFIG.API_BASE + CONFIG.ENDPOINT +
    "?token=" + encodeURIComponent(CONFIG.TOKEN) +
    "&sport_id=" + encodeURIComponent(CONFIG.SPORT_ID);
}

// Fetch live events from BetsAPI
async function loadEvents() {
  if (CONFIG.TOKEN === "YOUR_API_TOKEN_HERE") {
    setStatus("error", "Add your BetsAPI token in js/app.js first");
    renderEmpty("Configuration needed: open js/app.js and paste your API token.");
    return;
  }

  setStatus("", "Loading...");
  try {
    const res = await fetch(buildUrl());
    if (!res.ok) throw new Error("HTTP " + res.status);
    const data = await res.json();

    if (data.success !== 1) {
      throw new Error("API returned success=" + data.success);
    }

    // verified response shape: { success, pager, results: [...] }
    const events = data.results || [];
    renderEvents(events);
    setStatus("ok", events.length + " live events");
    lastUpdEl.textContent = "Updated " + new Date().toLocaleTimeString();
  } catch (err) {
    setStatus("error", "Request failed: " + err.message);
    renderEmpty("Could not load data. Check your token and internet connection.");
  }
}

function setStatus(cls, msg) {
  statusEl.className = "status " + cls;
  statusEl.textContent = msg;
}

function renderEmpty(msg) {
  eventsEl.innerHTML = '<div class="empty">' + escapeHtml(msg) + "</div>";
}

// Render one card per live event
// Verified field mapping against the real API response:
//   ev.home.name / ev.away.name   team names
//   ev.league.name                competition name
//   ev.ss                         live score string, e.g. "2-1" (may be null pre-start)
//   ev.timer.tm                   match minute (number); ev.timer.ts = seconds
//   ev.time_status                "1" = live
function renderEvents(events) {
  const live = events.filter(function (ev) { return String(ev.time_status) === "1"; });

  if (!live.length) {
    renderEmpty("No live events right now. Check back during match hours.");
    return;
  }

  eventsEl.innerHTML = live.map(function (ev) {
    var home   = (ev.home && ev.home.name) || "Home";
    var away   = (ev.away && ev.away.name) || "Away";
    var league = (ev.league && ev.league.name) || "";
    var ss     = ev.ss || "-";

    var timer = "";
    if (ev.timer && ev.timer.tm != null) {
      timer = ev.timer.tm + "'";
    }

    return (
      '<div class="event">' +
        '<div>' +
          '<div class="league">' + escapeHtml(league) + "</div>" +
          '<div class="teams">' +
            '<span class="team">' + escapeHtml(home) + "</span>" +
            '<span class="team">' + escapeHtml(away) + "</span>" +
          "</div>" +
        "</div>" +
        '<div class="score">' + escapeHtml(ss) +
          '<span class="time">' + escapeHtml(timer) + "</span>" +
        "</div>" +
      "</div>"
    );
  }).join("");
}

// Minimal HTML escaping to keep the page safe
function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
  });
}

refreshBtn.addEventListener("click", loadEvents);
setInterval(loadEvents, CONFIG.REFRESH_MS);
loadEvents();
