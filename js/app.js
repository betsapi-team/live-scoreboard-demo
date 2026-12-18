// BetsAPI Live Scoreboard Demo
// ---------------------------------------------------------------
// No API token is stored in this code. Each visitor pastes their
// own BetsAPI token into the page; it is saved only in the
// visitor's browser (localStorage) and sent directly to the API.
//
// Endpoint version checked against the official BetsAPI documentation:
//   GET https://api.b365api.com/v3/events/inplay?token=TOKEN&sport_id=1
// ---------------------------------------------------------------

const CONFIG = {
  API_BASE: "https://api.b365api.com",
  ENDPOINT: "/v3/events/inplay",
  SPORT_ID: "1",            // soccer by default; see docs for other IDs
  REFRESH_MS: 5000,
  TOKEN_KEY: "betsapi_token",
};

const eventsEl     = document.getElementById("events");
const statusEl     = document.getElementById("status");
const lastUpdEl    = document.getElementById("last-update");
const refreshBtn   = document.getElementById("refresh-btn");
const tokenForm    = document.getElementById("token-form");
const tokenInput   = document.getElementById("token-input");
const tokenSaveBtn = document.getElementById("token-save");
const changeBtn    = document.getElementById("change-token");

// ---- Token handling (stored only in the visitor's browser) ----
function getToken() {
  return localStorage.getItem(CONFIG.TOKEN_KEY) || "";
}

function showTokenForm() {
  tokenForm.style.display = "block";
  changeBtn.style.display = "none";
}

function hideTokenForm() {
  tokenForm.style.display = "none";
  changeBtn.style.display = "";
}

tokenSaveBtn.addEventListener("click", function () {
  var t = tokenInput.value.trim();
  if (!t) { setStatus("error", "Please paste a token first"); return; }
  localStorage.setItem(CONFIG.TOKEN_KEY, t);
  hideTokenForm();
  loadEvents();
});

changeBtn.addEventListener("click", function () {
  tokenInput.value = getToken();
  showTokenForm();
  setStatus("", "Paste your token and press Save");
});

function buildUrl() {
  return CONFIG.API_BASE + CONFIG.ENDPOINT +
    "?token=" + encodeURIComponent(getToken()) +
    "&sport_id=" + encodeURIComponent(CONFIG.SPORT_ID);
}

// ---- Fetch live events ----
async function loadEvents() {
  if (!getToken()) {
    setStatus("error", "Add your BetsAPI token above to load live data");
    showTokenForm();
    renderEmpty("Paste your BetsAPI token in the box above, then live scores will appear here.");
    return;
  }

  setStatus("", "Loading...");
  try {
    const res = await fetch(buildUrl());
    if (!res.ok) throw new Error("HTTP " + res.status);
    const data = await res.json();
    if (data.success !== 1) throw new Error("API returned success=" + data.success);

    const events = data.results || [];
    renderEvents(events);
    setStatus("ok", events.length + " live events");
    lastUpdEl.textContent = "Updated " + new Date().toLocaleTimeString();
  } catch (err) {
    setStatus("error", "Request failed: " + err.message);
    renderEmpty("Could not load data. Check your token - get a fresh one at betsapi.com.");
  }
}

function setStatus(cls, msg) {
  statusEl.className = "status " + cls;
  statusEl.textContent = msg;
}

function renderEmpty(msg) {
  eventsEl.innerHTML = '<div class="empty">' + escapeHtml(msg) + "</div>";
}

// Verified field mapping: home.name / away.name / league.name / ss / timer.tm / time_status "1"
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
    var timer  = (ev.timer && ev.timer.tm != null) ? ev.timer.tm + "'" : "";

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

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
  });
}

refreshBtn.addEventListener("click", loadEvents);
setInterval(loadEvents, CONFIG.REFRESH_MS);
loadEvents();
