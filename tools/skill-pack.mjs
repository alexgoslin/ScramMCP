// The Scram skills (skills/<name>/SKILL.md, in the Agent Skills format that Claude, ChatGPT and
// Codex read): checks them, and packs the two files people install from.
//
//   node tools/skill-pack.mjs check   lists any problems (exit code 1 if there are some)
//   node tools/skill-pack.mjs stamp   writes the version (from .claude-plugin/plugin.json) into every
//                                     skill's version note and the start page (recreate.md), and
//                                     rebuilds the file list (recreate-files.md); then checks
//   node tools/skill-pack.mjs build   checks, then writes to dist/skills/:
//     Scram-Recreate-Full.zip   every skill as one plugin, for the Claude app's Add → Upload plugin
//     scram-skills.zip          every skill folder, for ChatGPT and Codex (~/.agents/skills)
// Nobody needs a ZIP to read the skills: every file is plain text in skills/.
//
// The rules are in docs/skills-conventions.md.

import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { deflateRawSync } from "node:zlib";

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
export const SKILLS = join(ROOT, "skills");
export const OUT = join(ROOT, "dist", "skills");

export const listSkills = (root = SKILLS) =>
  readdirSync(root)
    .filter((n) => statSync(join(root, n)).isDirectory())
    .sort();

// A skill's files, [{ path: "SKILL.md" | "references/x.md" | …, data }], in a fixed order.
export function skillFiles(name, root = SKILLS) {
  const out = [];
  const walk = (dir, rel) => {
    for (const entry of readdirSync(dir).sort()) {
      if (entry === ".DS_Store") continue;
      const full = join(dir, entry);
      const path = rel ? `${rel}/${entry}` : entry;
      if (statSync(full).isDirectory()) walk(full, path);
      else out.push({ path, data: readFileSync(full) });
    }
  };
  walk(join(root, name), "");
  return out;
}

// The frontmatter of a SKILL.md: { fields: { name, description, … }, body, ok }.
export function frontmatter(text) {
  const m = /^---\n([\s\S]*?)\n---\n/.exec(String(text));
  if (!m) return { ok: false, fields: {}, body: String(text) };
  const fields = {};
  for (const line of m[1].split("\n")) {
    const f = /^([a-zA-Z_-]+):\s*(.*)$/.exec(line);
    if (f) fields[f[1]] = f[2].trim();
  }
  return { ok: true, fields, body: String(text).slice(m[0].length) };
}

// Words that must never appear in a skill: earlier projects the skills grew out of, anything
// internal, and wording we wouldn't want users to read (docs/skills-conventions.md).
export const FORBIDDEN = [
  [/\bscram_[a-z]/, "a tool name (scram_…) from an earlier project"],
  [/Scram Desktop|MCP server/i, "an earlier project (Scram Desktop, its MCP server)"],
  [/\bthe extension\b/i, "\"the extension\": an earlier project"],
  [/RoboBuild|ScramAutoBot/i, "an earlier project's name"],
  [/real builds|learnt on|lessons from/i, "where the know-how came from: just say what to do"],
  [/market[- ]selection|market dataset|market-dataset|Scram Not_/i, "internal market research"],
  [/CloudWatch|codegen|house style/i, "internal material"],
  [/\bclon(e|es|ed|ing)\b|\bscrap(e|es|ed|ing)\b/i, "\"clone\" or \"scrape\": say \"learn from\" or \"recreate the features\""],
];
const LINK = /\]\(([^)\s]+)\)/g;

// Problems with one skill (empty when it's fine).
export function checkSkill(name, root = SKILLS) {
  const problems = [];
  const files = skillFiles(name, root);
  const skillMd = files.find((f) => f.path === "SKILL.md");
  if (!skillMd) return [`${name}: no SKILL.md`];
  const text = skillMd.data.toString("utf8");
  const fm = frontmatter(text);
  if (!fm.ok) problems.push(`${name}: SKILL.md must start with "---" frontmatter`);
  const { name: n, description: d = "" } = fm.fields;
  if (n !== name) problems.push(`${name}: the name in SKILL.md (${n}) must be the folder's name`);
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(name) || name.length > 64) problems.push(`${name}: names are lowercase letters, digits and hyphens, at most 64 characters`);
  if (d.length < 40 || d.length > 200) problems.push(`${name}: the description is ${d.length} characters (40 to 200: Claude's upload limit is 200)`);
  if (/[<>]/.test(d)) problems.push(`${name}: no < or > in the description`);
  const extra = Object.keys(fm.fields).filter((k) => !["name", "description"].includes(k));
  if (extra.length) problems.push(`${name}: only name and description in the frontmatter (found ${extra.join(", ")})`);
  if (text.split("\n").length > 300) problems.push(`${name}: SKILL.md is ${text.split("\n").length} lines (keep it under 300; details go in references/)`);

  const all = files.map((f) => f.data.toString("utf8")).join("\n");
  const named = new Set([...all.matchAll(/\b((?:references|assets|scripts)\/[A-Za-z0-9._/-]+\.[a-z]+)\b/g)].map((m) => m[1]));
  const paths = files.map((f) => f.path);
  for (const p of named) if (!paths.includes(p)) problems.push(`${name}: ${p} is mentioned but missing`);
  for (const p of paths.filter((x) => x !== "SKILL.md")) if (!named.has(p)) problems.push(`${name}: ${p} is never mentioned in the skill`);

  // Every link goes to a file that exists (people click through on GitHub; the AI opens them).
  for (const f of files.filter((x) => x.path.endsWith(".md"))) {
    const here = join(root, name, dirname(f.path));
    for (const m of f.data.toString("utf8").matchAll(LINK)) {
      const target = m[1];
      if (/^(https?:|mailto:|#)/.test(target)) continue;
      const to = join(here, target.split("#")[0]);
      if (!to.startsWith(root) || !existsSync(to)) problems.push(`${name}/${f.path}: the link ${target} goes nowhere`);
    }
  }

  for (const f of files) {
    if (/\.(png|jpe?g|gif|webp|ico|pdf|zip)$/i.test(f.path)) continue;
    const t = f.data.toString("utf8");
    if (t.includes("\r")) problems.push(`${name}/${f.path}: Windows line endings (use \\n)`);
    for (const [re, why] of FORBIDDEN) if (re.test(t)) problems.push(`${name}/${f.path}: mentions ${why}`);
    if (f.path.startsWith("scripts/") && f.path.endsWith(".js")) {
      try {
        execFileSync(process.execPath, ["--check", join(root, name, f.path)], { stdio: "pipe" });
      } catch (e) {
        problems.push(`${name}/${f.path}: not valid JavaScript (${String(e.stderr || e.message).split("\n").find(Boolean)})`);
      }
    }
  }
  return problems;
}

// ------------------------------------------------------------------ the web start page and version

// Where people point their AI ("use <RECREATE_URL>"), and where every skill file can be read. Until
// Scram serves the start page itself, GitHub serves it from this repository.
export const RAW_BASE = "https://raw.githubusercontent.com/alexgoslin/ScramMCP/main";
export const RECREATE_URL = `${RAW_BASE}/recreate.md`;
export const FILES_URL = `${RAW_BASE}/recreate-files.md`;
export const version = () => JSON.parse(readFileSync(join(ROOT, ".claude-plugin", "plugin.json"), "utf8")).version;

// The version note at the end of every SKILL.md: what lets saved skills notice an update.
export const versionBlock = (v = version()) => `## Version

Scram Recreate version ${v}. Once per conversation, before you start, check for a newer version:
open [the Scram Recreate page](${RECREATE_URL}) and compare its "Current version". If it's newer,
offer to update in one line ("A newer version of Scram Recreate is out (…; you have ${v}). Shall
I update it?"), and on a yes follow that page's "Saving or updating the skills". If you can't open
the page, carry on.
`;

// The list of every file's web address: an assistant reading the skills from the web opens these
// rather than working out addresses from relative links.
export function filesIndex(v = version()) {
  const lines = [
    "# Scram Recreate: every file",
    "",
    `The web address of every file in the Scram Recreate skills (version ${v}). When a skill links to`,
    "another file, open it from here. Start at the [Scram Recreate page](" + RECREATE_URL + ").",
  ];
  for (const name of listSkills()) {
    lines.push("", `## ${name}`, "");
    for (const f of skillFiles(name)) lines.push(`- [${f.path}](${RAW_BASE}/skills/${name}/${f.path})`);
  }
  return `${lines.join("\n")}\n`;
}

// Writes the version note into every SKILL.md, the version into the start page, and the file list.
export function stamp(v = version()) {
  const changed = [];
  for (const name of listSkills()) {
    const file = join(SKILLS, name, "SKILL.md");
    const text = readFileSync(file, "utf8");
    const body = text.includes("\n## Version\n") ? text.slice(0, text.indexOf("\n## Version\n")) : text.replace(/\n+$/, "");
    const next = `${body}\n\n${versionBlock(v)}`;
    if (next !== text) (writeFileSync(file, next), changed.push(`skills/${name}/SKILL.md`));
  }
  const page = join(ROOT, "recreate.md");
  const pageText = readFileSync(page, "utf8");
  const pageNext = pageText.replace(/\*\*Current version: [^*]+\*\*/, `**Current version: ${v}**`);
  if (pageNext !== pageText) (writeFileSync(page, pageNext), changed.push("recreate.md"));
  const list = join(ROOT, "recreate-files.md");
  const listNext = filesIndex(v);
  if (!existsSync(list) || readFileSync(list, "utf8") !== listNext) (writeFileSync(list, listNext), changed.push("recreate-files.md"));
  return changed;
}

// What's out of date compared with stamp(): the version notes, the start page, the file list.
export function stampProblems(v = version()) {
  const problems = [];
  for (const name of listSkills()) {
    const text = readFileSync(join(SKILLS, name, "SKILL.md"), "utf8");
    if (!text.endsWith(versionBlock(v))) problems.push(`${name}/SKILL.md: its version note isn't current (run: node tools/skill-pack.mjs stamp)`);
  }
  const page = readFileSync(join(ROOT, "recreate.md"), "utf8");
  if (!page.includes(`**Current version: ${v}**`)) problems.push(`recreate.md: "Current version" isn't ${v} (run: node tools/skill-pack.mjs stamp)`);
  for (const m of page.matchAll(/\]\((https:\/\/raw\.githubusercontent\.com[^)]+)\)/g)) {
    const rel = m[1].slice(RAW_BASE.length + 1);
    if (!m[1].startsWith(RAW_BASE) || !existsSync(join(ROOT, rel))) problems.push(`recreate.md: the link ${m[1]} goes nowhere`);
  }
  const list = join(ROOT, "recreate-files.md");
  if (!existsSync(list) || readFileSync(list, "utf8") !== filesIndex(v)) problems.push("recreate-files.md isn't current (run: node tools/skill-pack.mjs stamp)");
  return problems;
}

export const checkAll = (root = SKILLS) => [...listSkills(root).flatMap((n) => checkSkill(n, root)), ...(root === SKILLS ? stampProblems() : [])];

// ------------------------------------------------------------------ ZIPs

const CRC_TABLE = (() => {
  const t = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    t[n] = c >>> 0;
  }
  return t;
})();
export function crc32(buf) {
  let c = 0xffffffff;
  for (const b of buf) c = CRC_TABLE[(c ^ b) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

// A ZIP of [{ name, data }] (a name ending in "/" is a folder): deflated, UTF-8 names, a fixed
// date, so the same files always give the same ZIP.
export function zip(entries) {
  const DATE = ((2026 - 1980) << 9) | (1 << 5) | 1;
  const locals = [];
  const centrals = [];
  let offset = 0;
  for (const e of entries) {
    const name = Buffer.from(e.name, "utf8");
    const folder = e.name.endsWith("/");
    const raw = folder ? Buffer.alloc(0) : Buffer.from(e.data);
    const data = folder ? raw : deflateRawSync(raw);
    const crc = folder ? 0 : crc32(raw);
    const local = Buffer.alloc(30);
    local.writeUInt32LE(0x04034b50, 0);
    local.writeUInt16LE(20, 4);
    local.writeUInt16LE(0x0800, 6);
    local.writeUInt16LE(folder ? 0 : 8, 8);
    local.writeUInt16LE(DATE, 12);
    local.writeUInt32LE(crc, 14);
    local.writeUInt32LE(data.length, 18);
    local.writeUInt32LE(raw.length, 22);
    local.writeUInt16LE(name.length, 26);
    const central = Buffer.alloc(46);
    central.writeUInt32LE(0x02014b50, 0);
    central.writeUInt16LE(20, 4);
    central.writeUInt16LE(20, 6);
    central.writeUInt16LE(0x0800, 8);
    central.writeUInt16LE(folder ? 0 : 8, 10);
    central.writeUInt16LE(DATE, 14);
    central.writeUInt32LE(crc, 16);
    central.writeUInt32LE(data.length, 20);
    central.writeUInt32LE(raw.length, 24);
    central.writeUInt16LE(name.length, 28);
    central.writeUInt32LE(folder ? 0x10 : 0, 38);
    central.writeUInt32LE(offset, 42);
    locals.push(local, name, data);
    centrals.push(central, name);
    offset += local.length + name.length + data.length;
  }
  const cd = Buffer.concat(centrals);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0);
  end.writeUInt16LE(entries.length, 8);
  end.writeUInt16LE(entries.length, 10);
  end.writeUInt32LE(cd.length, 12);
  end.writeUInt32LE(offset, 16);
  return Buffer.concat([...locals, cd, end]);
}

// The ZIP entries for some skills: each skill's folder at the top (or under `prefix`), with its
// subfolders.
export function skillEntries(names, prefix = "") {
  const entries = [];
  for (const name of names) {
    const files = skillFiles(name);
    const folders = [...new Set(files.flatMap((f) => f.path.split("/").slice(0, -1).map((_, i, parts) => parts.slice(0, i + 1).join("/"))))].sort();
    const at = `${prefix}${name}`;
    entries.push({ name: `${at}/` }, ...folders.map((d) => ({ name: `${at}/${d}/` })), ...files.map((f) => ({ name: `${at}/${f.path}`, data: f.data })));
  }
  return entries;
}

export const skillZip = (name) => zip(skillEntries([name]));
export const allSkillsZip = () => zip(skillEntries(listSkills()));

// Every skill as one plugin, "Scram Recreate Full", for the Claude app's Customize → Add → Upload
// plugin (and Claude Code): <name>/.claude-plugin/plugin.json, <name>/README.md and
// <name>/skills/<skill>/…, where <name> is the plugin's name in .claude-plugin/plugin.json.
export const PLUGIN_FILE = "Scram-Recreate-Full.zip";
export const pluginManifest = () => JSON.parse(readFileSync(join(ROOT, ".claude-plugin", "plugin.json"), "utf8"));
export function pluginZip() {
  const manifest = readFileSync(join(ROOT, ".claude-plugin", "plugin.json"));
  const p = `${pluginManifest().name}/`;
  return zip([
    { name: p },
    { name: `${p}.claude-plugin/` },
    { name: `${p}.claude-plugin/plugin.json`, data: manifest },
    { name: `${p}README.md`, data: readFileSync(join(ROOT, "docs", "plugin-readme.md")) },
    { name: `${p}skills/` },
    ...skillEntries(listSkills(), `${p}skills/`),
  ]);
}

export const SKILLS_FILE = "scram-skills.zip";
export function build(out = OUT) {
  mkdirSync(out, { recursive: true });
  const plugin = join(out, PLUGIN_FILE);
  writeFileSync(plugin, pluginZip());
  const all = join(out, SKILLS_FILE);
  writeFileSync(all, allSkillsZip());
  return [plugin, all];
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const cmd = process.argv[2] || "check";
  if (cmd === "stamp") for (const f of stamp()) console.log(`Updated ${f}`);
  const problems = checkAll();
  for (const p of problems) console.error(`- ${p}`);
  if (problems.length) {
    console.error(`${problems.length} problem(s) in the skills.`);
    process.exit(1);
  }
  console.log(`${listSkills().length} skills, no problems.`);
  if (cmd === "build") for (const f of build()) console.log(`Wrote ${f.replace(`${ROOT}/`, "")}`);
}
