// list-requests.js: the requests this page has made since you last ran this script.
//
// How to run it: paste this whole file as the code to run in the page, using your browser tool's
// JavaScript feature (or the browser's developer console). It reads the browser's own timing
// records (performance entries) and changes nothing on the page.
//
// The first run on a page lists everything since the page loaded, then sets a mark. Every later
// run lists only what happened since the previous run, then sets a new mark. So, to see what an
// action does: run it (sets the mark), do the action, wait a moment, run it again.
//
// What you get for each request: the address (same-site addresses as a path; query VALUES
// hidden, keys kept; IDs left as they are, so describe them as :id in your notes), its kind
// (fetch, xmlhttprequest, beacon, other…), how long it took, its size, and its status where the
// browser exposes one. Not available here: methods, request bodies, responses and WebSocket
// messages: use your browser's network tool or developer tools for those, or infer the method
// from the action and say so. Analytics and monitoring noise is left out (counted in `ignored`).
(() => {
  const NOISE = /google-analytics|googletagmanager|doubleclick|facebook\.(net|com)\/tr|hotjar|segment\.(io|com)|sentry|datadog|newrelic|nr-data|mixpanel|amplitude|clarity\.ms|optimizely|intercom|fullstory|\/beacon|\/collect\b|\/track\b|\/v1\/t\b/i;
  const API_KINDS = /^(fetch|xmlhttprequest|beacon|other|eventsource)$/;
  const STATIC = /\.(png|jpe?g|gif|webp|avif|svg|ico|woff2?|ttf|otf|css|js|mjs|map|mp4|webm|mp3)(\?|$)/i;
  try {
    performance.setResourceTimingBufferSize(3000); // the default (250) fills up on busy pages
  } catch {
    /* older browsers */
  }
  const state = (window.__scoutRequests ||= { mark: 0, runs: 0 });
  const since = state.mark;
  const now = performance.now();
  const shown = (raw) => {
    try {
      const u = new URL(raw, location.href);
      const query = [...u.searchParams.keys()].slice(0, 10).map((k) => `${k}=…`).join("&");
      const where = u.origin === location.origin ? u.pathname : `${u.host}${u.pathname}`;
      return `${where}${query ? `?${query}` : ""}`;
    } catch {
      return String(raw).slice(0, 200);
    }
  };
  const entries = performance.getEntriesByType("resource").filter((e) => e.startTime >= since);
  const requests = [];
  const repeats = {};
  let ignored = 0;
  let staticFiles = 0;
  for (const e of entries) {
    if (/^data:|^blob:/.test(e.name)) continue;
    if (NOISE.test(e.name)) {
      ignored++;
      continue;
    }
    if (!API_KINDS.test(e.initiatorType) || (e.initiatorType === "other" && STATIC.test(e.name))) {
      staticFiles++;
      continue;
    }
    const where = shown(e.name);
    const key = `${e.initiatorType} ${where}`;
    if (repeats[key]) {
      repeats[key].times++;
      continue;
    }
    const r = {
      address: where,
      kind: e.initiatorType,
      startedMsAfterMark: Math.round(e.startTime - since),
      tookMs: Math.round(e.duration),
      bytes: e.transferSize || e.encodedBodySize || 0,
      times: 1,
    };
    if (typeof e.responseStatus === "number" && e.responseStatus > 0) r.status = e.responseStatus;
    if (e.transferSize === 0 && e.decodedBodySize > 0) r.note = "served from cache";
    repeats[key] = r;
    requests.push(r);
  }
  // A page navigation (full load) since the mark shows as its own entry.
  const navigations = performance.getEntriesByType("navigation").filter((n) => n.startTime >= since).map((n) => ({ address: shown(n.name), kind: "document", status: n.responseStatus || undefined }));
  state.mark = now;
  state.runs += 1;
  return {
    run: state.runs,
    window: state.runs === 1 ? "since the page loaded" : "since the previous run",
    page: location.href,
    requests: [...navigations, ...requests].slice(0, 80),
    more: Math.max(0, navigations.length + requests.length - 80),
    staticFilesSkipped: staticFiles,
    analyticsIgnored: ignored,
    note: "No methods, bodies or WebSocket messages here: check the browser's network tool if you have one. A full page navigation resets the mark (this script starts again from the new page's load).",
  };
})();
