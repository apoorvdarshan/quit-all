// The visitor count in the footer of every page, from the shared counter at
// visits.apoorvdarshan.com. A browser adds at most one visit a day (it keeps the
// day in localStorage) and only reads the count otherwise; the counter also
// ignores a browser's repeat visits within six hours. Without this script, or if
// the count can't be loaded, the footer simply shows no count.

export const VISITS_URL = "https://visits.apoorvdarshan.com/v1/quit-all";
export const VISIT_KEY = "visit-day";

// Only the deployed site reads or adds to the count, never local development.
const isDeployedSite = ({ protocol, hostname }) =>
  protocol === "https:" && !/^(localhost|127\.|\[::1\])/.test(hostname);

// Calls onCount with the visit total once it loads. On any failure nothing is shown or logged.
export async function loadVisits(onCount, {
  location = globalThis.location,
  fetch = globalThis.fetch,
  getStorage = () => globalThis.localStorage,
  today = new Date().toISOString().slice(0, 10),
} = {}) {
  try {
    if (!isDeployedSite(location)) return;
    let counted;
    try {
      counted = getStorage().getItem(VISIT_KEY) === today;
    } catch {
      counted = true; // Storage is blocked: only read the count, so this browser cannot inflate it.
    }
    const response = await fetch(VISITS_URL, { method: counted ? "GET" : "POST", headers: { Accept: "application/json" } });
    if (!response.ok) return;
    const { visits } = await response.json();
    if (typeof visits !== "number" || !(visits > 0)) return;
    try {
      getStorage().setItem(VISIT_KEY, today);
    } catch {
      // The count still shows without the reminder.
    }
    onCount(visits);
  } catch {
    // The count is optional; leave the page as it is.
  }
}

export function formatVisits(visits) {
  return new Intl.NumberFormat("en-US").format(visits) + (visits === 1 ? " visitor" : " visitors");
}

const slot = globalThis.document?.querySelector("[data-visits]");
if (slot) {
  loadVisits((visits) => {
    slot.textContent = formatVisits(visits);
    slot.hidden = false;
  });
}