// Set your launch date here.
// Example formats:
// - "2026-03-01T00:00:00Z" (UTC)
// - "2026-03-01T00:00:00"  (local time)
const LAUNCH_DATE_ISO = "2026-03-01T00:00:00Z";

const els = {
  days: document.querySelector("[data-days]"),
  hours: document.querySelector("[data-hours]"),
  minutes: document.querySelector("[data-minutes]"),
  seconds: document.querySelector("[data-seconds]"),
  launchDate: document.querySelector("#launch-date"),
  year: document.querySelector("#year"),
};

function pad2(value) {
  return String(value).padStart(2, "0");
}

function safeDateFromISO(iso) {
  const date = new Date(iso);
  return Number.isNaN(date.getTime()) ? null : date;
}

const launchDate = safeDateFromISO(LAUNCH_DATE_ISO);

function renderLaunchDate() {
  if (!els.launchDate) return;
  if (!launchDate) {
    els.launchDate.textContent = "Invalid LAUNCH_DATE_ISO";
    return;
  }

  const formatted = new Intl.DateTimeFormat(undefined, {
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }).format(launchDate);

  els.launchDate.textContent = formatted;
  els.launchDate.title = launchDate.toString();
}

function updateCountdown() {
  if (!launchDate) return;

  const now = new Date();
  let remainingMs = launchDate.getTime() - now.getTime();

  if (remainingMs <= 0) {
    remainingMs = 0;
  }

  const totalSeconds = Math.floor(remainingMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  if (els.days) els.days.textContent = pad2(days);
  if (els.hours) els.hours.textContent = pad2(hours);
  if (els.minutes) els.minutes.textContent = pad2(minutes);
  if (els.seconds) els.seconds.textContent = pad2(seconds);
}

function init() {
  if (els.year) els.year.textContent = String(new Date().getFullYear());
  renderLaunchDate();
  updateCountdown();

  if (launchDate) {
    window.setInterval(updateCountdown, 1000);
  } else {
    console.warn("Set a valid LAUNCH_DATE_ISO in script.js.");
  }
}

init();
