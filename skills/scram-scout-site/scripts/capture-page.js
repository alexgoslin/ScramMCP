// capture-page.js: a read-only capture of the screen you're on, for the screen spec.
//
// How to run it: paste this whole file as the code to run in the page, using your browser tool's
// JavaScript feature (or the browser's developer console). It changes nothing on the page. It
// returns one object; if your tool needs text, run JSON.stringify(<the result>) instead.
//
// What you get: url, title, viewport, colorScheme, layout (the main regions with sizes,
// display, position, own scrolling, z-index, background), tokens (most used colours, fonts,
// radii, shadows, spacing, with counts), typography (computed style per text role), controls
// (every visible button, link, tab, menu item, switch, checkbox and text box, with role, label,
// address and state), forms, images, storage (key NAMES only, never values), thirdPartyScripts
// (hosts), and text (the visible text, cut off at TEXT_LIMIT characters).
(() => {
  const TEXT_LIMIT = 12000;
  const MAX_CONTROLS = 250;
  const clean = (s) => String(s || "").replace(/\s+/g, " ").trim();
  const isVisible = (el) => {
    if (!el || !el.getBoundingClientRect) return false;
    const r = el.getBoundingClientRect();
    if (r.width <= 0 || r.height <= 0) return false;
    const cs = getComputedStyle(el);
    return cs.visibility !== "hidden" && cs.display !== "none" && parseFloat(cs.opacity || "1") > 0.05;
  };
  const toHex = (c) => {
    const m = String(c || "").match(/rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?\)/);
    if (!m) return null;
    if (m[4] !== undefined && parseFloat(m[4]) === 0) return null; // transparent
    const hex = "#" + [m[1], m[2], m[3]].map((v) => Math.round(+v).toString(16).padStart(2, "0")).join("");
    return m[4] !== undefined && parseFloat(m[4]) < 1 ? `${hex} @${(+m[4]).toFixed(2)}` : hex;
  };
  const labelOf = (el) => {
    const by = el.getAttribute("aria-labelledby");
    const labelled = by ? by.split(/\s+/).map((id) => document.getElementById(id)?.innerText || "").join(" ") : "";
    const forLabel = el.id ? document.querySelector(`label[for="${CSS.escape(el.id)}"]`)?.innerText : "";
    return clean(
      el.getAttribute("aria-label") || labelled || (el.matches("input,textarea,select") ? forLabel : "") ||
      el.innerText || el.getAttribute("title") || el.getAttribute("placeholder") || el.getAttribute("alt") ||
      (el.matches("input[type=submit],input[type=button]") ? el.value : "") || el.querySelector("svg title")?.textContent ||
      el.getAttribute("data-testid") || el.getAttribute("name") || ""
    ).slice(0, 120);
  };
  const hrefOf = (a) => {
    try {
      const u = new URL(a.getAttribute("href"), location.href);
      if (!/^https?:$/.test(u.protocol)) return null;
      return u.origin === location.origin ? u.pathname + u.search + u.hash : u.href;
    } catch {
      return null;
    }
  };
  const box = (el) => {
    const r = el.getBoundingClientRect();
    return `${Math.round(r.width)}x${Math.round(r.height)} at (${Math.round(r.left + scrollX)}, ${Math.round(r.top + scrollY)})`;
  };
  const tagOf = (el) => {
    const role = el.getAttribute("role");
    const aria = el.getAttribute("aria-label");
    return `${el.tagName.toLowerCase()}${el.id ? `#${el.id}` : ""}${role ? `[role=${role}]` : ""}${aria ? ` "${clean(aria).slice(0, 60)}"` : ""}`;
  };
  const vw = innerWidth;
  const vh = innerHeight;

  // The layout: landmarks, fixed or sticky bars, and big flex/grid/scrolling regions.
  const LANDMARK = "header,nav,main,aside,footer,section,form,dialog,[role=navigation],[role=main],[role=banner],[role=complementary],[role=dialog],[role=list],[role=feed],[role=tablist],[role=region],[role=menu],[role=listbox]";
  const layout = [];
  const walk = (el, depth) => {
    if (layout.length > 150 || depth > 9) return;
    for (const child of el.children) {
      if (!isVisible(child)) continue;
      const cs = getComputedStyle(child);
      const r = child.getBoundingClientRect();
      const floating = (cs.position === "fixed" || cs.position === "sticky") && r.width * r.height > 2000;
      const region = r.width > vw * 0.15 && r.height > vh * 0.3 && (cs.display.includes("flex") || cs.display.includes("grid") || /auto|scroll/.test(cs.overflowY));
      if (child.matches(LANDMARK) || floating || region) {
        const bits = [
          cs.display,
          cs.display.includes("flex") ? `direction ${cs.flexDirection}` : "",
          cs.display.includes("grid") && cs.gridTemplateColumns !== "none" ? `columns ${cs.gridTemplateColumns.slice(0, 60)}` : "",
          cs.position !== "static" ? cs.position : "",
          /auto|scroll/.test(cs.overflowY) ? "scrolls on its own" : "",
          cs.zIndex !== "auto" ? `z ${cs.zIndex}` : "",
          `background ${toHex(cs.backgroundColor) || "transparent"}`,
        ].filter(Boolean);
        layout.push(`${"  ".repeat(depth)}- ${tagOf(child)} ${box(child)} [${bits.join(", ")}]`);
        walk(child, depth + 1);
      } else walk(child, depth);
    }
  };
  if (document.body) walk(document.body, 0);

  // Design tokens: how often each value appears on visible elements.
  const counts = { text: {}, background: {}, border: {}, font: {}, radius: {}, shadow: {}, spacing: {} };
  const bump = (bucket, key) => {
    if (key) counts[bucket][key] = (counts[bucket][key] || 0) + 1;
  };
  for (const el of Array.from(document.body ? document.body.querySelectorAll("*") : []).slice(0, 5000)) {
    if (!isVisible(el)) continue;
    const cs = getComputedStyle(el);
    if (Array.from(el.childNodes).some((n) => n.nodeType === 3 && n.textContent.trim())) {
      bump("text", toHex(cs.color));
      bump("font", `${cs.fontFamily.split(",")[0].replace(/["']/g, "")} ${cs.fontSize}/${cs.lineHeight} weight ${cs.fontWeight}`);
    }
    bump("background", toHex(cs.backgroundColor));
    if (parseFloat(cs.borderTopWidth) > 0 && cs.borderTopStyle !== "none") bump("border", `${cs.borderTopWidth} ${cs.borderTopStyle} ${toHex(cs.borderTopColor)}`);
    if (cs.borderRadius && cs.borderRadius !== "0px") bump("radius", `${cs.borderRadius} (${el.tagName.toLowerCase()})`);
    if (cs.boxShadow && cs.boxShadow !== "none") bump("shadow", cs.boxShadow);
    for (const v of [cs.paddingTop, cs.paddingLeft, cs.marginTop, cs.rowGap, cs.columnGap]) if (v && !/^(0px|normal|auto)$/.test(v)) bump("spacing", v);
  }
  const top = (bucket, n) => Object.entries(counts[bucket]).sort((a, b) => b[1] - a[1]).slice(0, n).map(([value, times]) => ({ value, times }));
  const roleStyle = (sel) => {
    const el = Array.from(document.querySelectorAll(sel)).find(isVisible);
    if (!el) return null;
    const cs = getComputedStyle(el);
    return { role: sel, font: cs.fontFamily, size: cs.fontSize, weight: cs.fontWeight, lineHeight: cs.lineHeight, colour: toHex(cs.color), letterSpacing: cs.letterSpacing, transform: cs.textTransform };
  };

  // Every visible control, with its state.
  const INTERACTIVE = "a[href],button,input:not([type=hidden]),textarea,select,summary,[contenteditable=true],[role=button],[role=link],[role=tab],[role=menuitem],[role=menuitemcheckbox],[role=menuitemradio],[role=switch],[role=checkbox],[role=radio],[role=option],[role=combobox],[role=searchbox],[role=textbox],[role=slider],[tabindex]:not([tabindex='-1'])";
  const LAYERS = "dialog[open],[role=dialog],[role=alertdialog],[role=menu],[role=listbox],[role=tooltip],[aria-modal=true]";
  const controls = [];
  const seen = new Set();
  for (const el of document.querySelectorAll(INTERACTIVE)) {
    if (controls.length >= MAX_CONTROLS || !isVisible(el)) continue;
    const tag = el.tagName.toLowerCase();
    const editable = el.isContentEditable || tag === "textarea" || (tag === "input" && !/^(button|submit|reset|checkbox|radio|range|color|file|image)$/.test(el.type));
    const c = {
      role: el.getAttribute("role") || (tag === "a" ? "link" : tag === "input" ? `input:${el.type}` : tag),
      label: labelOf(el) || (el.querySelector("svg") ? "(icon only)" : ""),
    };
    if (tag === "a") c.href = hrefOf(el);
    const state = [];
    if (el.disabled || el.getAttribute("aria-disabled") === "true") state.push("disabled");
    if (el.getAttribute("aria-pressed") === "true" || el.checked || el.getAttribute("aria-checked") === "true") state.push("pressed/checked");
    if (el.getAttribute("aria-selected") === "true") state.push("selected");
    if (el.getAttribute("aria-current")) state.push("current");
    if (el.getAttribute("aria-expanded")) state.push(`expanded=${el.getAttribute("aria-expanded")}`);
    if (el.getAttribute("aria-haspopup")) state.push(`opens ${el.getAttribute("aria-haspopup") === "true" ? "a popup" : el.getAttribute("aria-haspopup")}`);
    if (editable) state.push("editable");
    // (A <button> is type "submit" by default, but only submits when it's inside a form.)
    if ((tag === "button" || tag === "input") && el.form && el.type === "submit") state.push("submits a form");
    if (el.closest(LAYERS)) state.push("inside an open dialog/menu");
    if (state.length) c.state = state.join(", ");
    if (editable && el.placeholder) c.placeholder = clean(el.placeholder).slice(0, 80);
    const key = `${c.role}|${c.label}|${c.href || ""}`;
    if (!c.label && !c.href) continue;
    if (seen.has(key)) {
      const prev = controls.find((x) => `${x.role}|${x.label}|${x.href || ""}` === key);
      prev.repeats = (prev.repeats || 1) + 1;
      continue;
    }
    seen.add(key);
    controls.push(c);
  }

  const field = (i) => {
    const bits = [i.required ? "required" : "", i.disabled ? "disabled" : "", i.maxLength > 0 ? `maxlength ${i.maxLength}` : "", i.minLength > 0 ? `minlength ${i.minLength}` : "", i.pattern ? `pattern ${i.pattern}` : ""].filter(Boolean);
    return `${i.tagName.toLowerCase()}[${i.type || (i.isContentEditable ? "contenteditable" : "")}] ${clean(i.name || i.getAttribute("aria-label") || i.placeholder || i.id || "")}${bits.length ? ` {${bits.join(", ")}}` : ""}`;
  };
  const forms = Array.from(document.forms).filter(isVisible).slice(0, 20).map((f) => ({
    method: f.getAttribute("method") || "(none: handled by script)",
    action: f.getAttribute("action") || "(none)",
    fields: Array.from(f.querySelectorAll("input:not([type=hidden]),textarea,select")).filter(isVisible).slice(0, 30).map(field),
  }));
  const images = Array.from(document.querySelectorAll("img,svg[role=img],[role=img],video,canvas")).filter(isVisible).slice(0, 40).map((i) => `${i.tagName.toLowerCase()} "${clean(i.getAttribute("alt") || i.getAttribute("aria-label") || "")}" ${box(i)}`);
  // Key names only, never values. (Reading storage can throw on some pages: then it's empty.)
  const keys = (get) => {
    try {
      return Object.keys(get()).slice(0, 80);
    } catch {
      return [];
    }
  };
  const cookieNames = () => {
    try {
      return document.cookie.split(";").map((c) => c.split("=")[0].trim()).filter(Boolean).slice(0, 60);
    } catch {
      return [];
    }
  };
  const hosts = [...new Set(Array.from(document.scripts).map((s) => {
    try {
      return s.src ? new URL(s.src).host : null;
    } catch {
      return null;
    }
  }).filter((h) => h && h !== location.host))].slice(0, 40);
  const text = clean(document.body ? document.body.innerText : "").length ? (document.body.innerText || "").replace(/\n{3,}/g, "\n\n") : "";

  return {
    url: location.href,
    title: document.title,
    viewport: `${vw}x${vh} (pixel ratio ${devicePixelRatio}), page height ${document.documentElement.scrollHeight}px`,
    colorScheme: matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light",
    openLayers: Array.from(document.querySelectorAll(LAYERS)).filter(isVisible).map((l) => `${tagOf(l)}: ${clean(l.innerText).slice(0, 200)}`),
    layout,
    tokens: {
      textColours: top("text", 14),
      backgrounds: top("background", 14),
      borders: top("border", 8),
      fonts: top("font", 16),
      radii: top("radius", 10),
      shadows: top("shadow", 6),
      spacing: top("spacing", 16),
    },
    typography: ["h1", "h2", "h3", "h4", "p", "a", "button", "input", "label", "small"].map(roleStyle).filter(Boolean),
    headings: Array.from(document.querySelectorAll("h1,h2,h3,h4")).filter(isVisible).slice(0, 80).map((h) => `${h.tagName}: ${clean(h.innerText).slice(0, 120)}`),
    controls,
    forms,
    images,
    storage: { localStorageKeys: keys(() => localStorage), sessionStorageKeys: keys(() => sessionStorage), cookieNames: cookieNames() },
    thirdPartyScripts: hosts,
    text: text.length > TEXT_LIMIT ? `${text.slice(0, TEXT_LIMIT)}\n… (cut off at ${TEXT_LIMIT} characters)` : text,
  };
})();
