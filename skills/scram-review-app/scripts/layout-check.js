// Layout check for a running Scram app: finds what a person would notice is wrong with the page
// showing now. Returns { url, viewport, textLength, issues: [{ kind, detail }] }.
//
// How to run it: it must run INSIDE the running app's page, not Scram's editor (the running app
// is a frame from another address, which a script in the editor can't reach). Either:
//   - open the running app on its own, with the external preview link in Scram's Run toolbar, then
//     run this whole file with your browser tool's "run JavaScript in the page" action (the result
//     is the value of the last expression); resize the window to check other widths; or
//   - in the browser's developer console, pick the running app's frame in the console's context
//     menu, then paste and run this file.
// If you can't run scripts, look for the same things in a screenshot yourself:
//   blank        the page shows (almost) nothing
//   sideways     the page is wider than the screen (sideways scrolling)
//   off-screen   menus, dropdowns, popovers, dialogs or tooltips running past the screen's edges
//   duplicate    two headers, footers or navigation bars; a heading, section, button or card shown twice
//   overlap      text overlapping other text
//   cut-off      text cut off by its box (without an ellipsis)
//   broken-image images that failed to load
//   low-contrast text that's hard to read against its background
// Findings can be false alarms: confirm each one against a screenshot.

(() => {
  const W = innerWidth;
  const H = innerHeight;
  const vis = (el) => {
    const r = el.getBoundingClientRect();
    if (r.width < 1 || r.height < 1) return false;
    const cs = getComputedStyle(el);
    return cs.visibility !== "hidden" && cs.display !== "none" && parseFloat(cs.opacity || "1") > 0.05;
  };
  const text = (el) => (el.innerText || el.textContent || "").replace(/\s+/g, " ").trim();
  const label = (el) => {
    const t = text(el).slice(0, 50);
    const role = el.getAttribute("role");
    return `${role || el.tagName.toLowerCase()}${t ? ` "${t}"` : ""}`;
  };
  const issues = [];
  const add = (kind, detail) => {
    if (issues.length < 40) issues.push({ kind, detail });
  };
  const all = [...document.body.querySelectorAll("*")].filter((el) => !/^(SCRIPT|STYLE|NOSCRIPT|META|LINK|TEMPLATE)$/.test(el.tagName));
  const shown = all.filter(vis);
  const bodyText = text(document.body);

  // A blank page.
  if (bodyText.length < 15 && !document.querySelector("img,svg,canvas,video")) add("blank", "the page shows (almost) nothing");

  // Sideways scrolling: the page is wider than the screen.
  const sw = document.documentElement.scrollWidth;
  if (sw > W + 4) {
    const wide = shown.filter((el) => el.getBoundingClientRect().right > W + 4).sort((a, b) => b.getBoundingClientRect().right - a.getBoundingClientRect().right)[0];
    add("sideways", `the page is ${sw}px wide on a ${W}px screen${wide ? ` (widest: ${label(wide)})` : ""}`);
  }

  // Floating things (menus, dropdowns, popovers, dialogs, tooltips) that go off the screen.
  const docH = Math.max(document.documentElement.scrollHeight, H);
  for (const el of shown) {
    const cs = getComputedStyle(el);
    const role = el.getAttribute("role") || "";
    const floating = cs.position === "fixed" || cs.position === "absolute" || /menu|listbox|dialog|tooltip/.test(role);
    if (!floating) continue;
    const r = el.getBoundingClientRect();
    if (r.width < 24 || r.height < 16) continue;
    const limitB = cs.position === "fixed" ? H : docH - scrollY;
    const off = [];
    if (r.right > W + 2) off.push(`${Math.round(r.right - W)}px past the right edge`);
    if (r.left < -2) off.push(`${Math.round(-r.left)}px past the left edge`);
    if (r.bottom > limitB + 2) off.push(`${Math.round(r.bottom - limitB)}px below the ${cs.position === "fixed" ? "screen" : "page"}`);
    if (cs.position === "fixed" && r.top < -2) off.push(`${Math.round(-r.top)}px above the screen`);
    if (off.length && text(el)) add("off-screen", `${label(el)} goes ${off.join(" and ")}`);
  }

  // Things shown twice that shouldn't be.
  const outerOnly = (els) => els.filter((el) => !els.some((o) => o !== el && o.contains(el)));
  const banners = outerOnly(shown.filter((el) => el.tagName === "HEADER" || el.getAttribute("role") === "banner"));
  if (banners.length > 1) add("duplicate", `${banners.length} page headers/top bars (${banners.map(label).join("; ")})`);
  const footers = outerOnly(shown.filter((el) => el.tagName === "FOOTER" || el.getAttribute("role") === "contentinfo"));
  if (footers.length > 1) add("duplicate", `${footers.length} page footers`);
  const navTexts = outerOnly(shown.filter((el) => el.tagName === "NAV" || el.getAttribute("role") === "navigation"))
    .map(text)
    .filter((t) => t.length > 8);
  const dupNav = navTexts.find((t, i) => navTexts.indexOf(t) !== i);
  if (dupNav) add("duplicate", `the same navigation appears twice ("${dupNav.slice(0, 50)}")`);
  const heads = new Map();
  for (const h of shown.filter((el) => /^H[1-3]$/.test(el.tagName))) {
    const t = text(h);
    if (t.length > 2) heads.set(`${h.tagName}:${t}`, (heads.get(`${h.tagName}:${t}`) || 0) + 1);
  }
  for (const [k, n] of heads) if (n > 1) add("duplicate", `heading ${k.split(":")[0]} "${k.slice(3, 60)}" appears ${n} times`);

  // Identical neighbours (a section, button or card rendered twice in a row).
  let twins = 0;
  for (const el of shown) {
    const prev = el.previousElementSibling;
    if (!prev || prev.tagName !== el.tagName || prev.className !== el.className || !vis(prev)) continue;
    const t = text(el);
    if (t.length < 3 || t !== text(prev)) continue;
    if (/^(LI|TD|TR|OPTION)$/.test(el.tagName) && t.length < 12) continue; // short repeated list cells are often fine
    if (++twins <= 6) add("duplicate", `${label(el)} appears twice in a row`);
  }

  // Big identical blocks anywhere (a whole section repeated).
  const blocks = new Map();
  for (const el of outerOnly(shown.filter((el) => el.getBoundingClientRect().height > 120))) {
    const t = text(el);
    if (t.length > 40) blocks.set(t, [...(blocks.get(t) || []), el]);
  }
  for (const [t, els] of blocks) if (els.length > 1) add("duplicate", `a block ("${t.slice(0, 50)}") is shown ${els.length} times`);

  // Text that overlaps other text, or is cut off.
  const leaves = shown.filter((el) => [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim().length > 1)).slice(0, 300);
  let overlaps = 0;
  for (let i = 0; i < leaves.length && overlaps < 5; i++) {
    const a = leaves[i].getBoundingClientRect();
    for (let j = i + 1; j < leaves.length; j++) {
      if (leaves[i].contains(leaves[j]) || leaves[j].contains(leaves[i])) continue;
      const b = leaves[j].getBoundingClientRect();
      const w = Math.min(a.right, b.right) - Math.max(a.left, b.left);
      const h = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
      if (w <= 0 || h <= 0) continue;
      if (w * h > 0.3 * Math.min(a.width * a.height, b.width * b.height)) {
        overlaps++;
        add("overlap", `${label(leaves[i])} overlaps ${label(leaves[j])}`);
        break;
      }
    }
  }
  let clipped = 0;
  for (const el of leaves) {
    const cs = getComputedStyle(el);
    if (cs.textOverflow === "ellipsis") continue;
    if ((cs.overflow === "hidden" || cs.overflowX === "hidden") && el.scrollWidth > el.clientWidth + 3 && ++clipped <= 4) add("cut-off", `${label(el)} is cut off`);
  }

  // Broken images.
  const broken = shown.filter((el) => el.tagName === "IMG" && el.complete && el.naturalWidth === 0);
  if (broken.length) add("broken-image", `${broken.length} image(s) failed to load${broken[0].alt ? ` (e.g. "${broken[0].alt}")` : ""}`);

  // Text that's hard to read (low contrast against its background).
  const rgb = (c) => (c.match(/[\d.]+/g) || []).map(Number);
  const lum = ([r, g, b]) => {
    const f = (v) => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
  };
  const bgOf = (el) => {
    for (let e = el; e; e = e.parentElement) {
      const c = rgb(getComputedStyle(e).backgroundColor);
      if (c.length >= 3 && (c[3] === undefined || c[3] > 0.5)) return c;
      if (getComputedStyle(e).backgroundImage !== "none") return null; // over an image: can't tell
    }
    return [255, 255, 255];
  };
  let lowContrast = 0;
  const lowEx = [];
  for (const el of leaves) {
    const fg = rgb(getComputedStyle(el).color);
    const bg = bgOf(el);
    if (!bg || fg.length < 3) continue;
    const [l1, l2] = [lum(fg), lum(bg)].sort((a, b) => b - a);
    if ((l1 + 0.05) / (l2 + 0.05) < 2.5) {
      lowContrast++;
      if (lowEx.length < 3) lowEx.push(label(el));
    }
  }
  if (lowContrast) add("low-contrast", `${lowContrast} text element(s) are hard to read against their background (e.g. ${lowEx.join("; ")})`);

  return { url: location.href, viewport: { w: W, h: H }, textLength: bodyText.length, issues };
})();
