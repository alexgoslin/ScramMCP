// The Scram skills in skills/: all ten are there and valid in the Agent Skills format (as Claude,
// ChatGPT and Codex read them), with every file they mention, nothing internal and no leftovers
// of the retired desktop app; the ZIPs Claude and ChatGPT upload; the Claude Code plugin files;
// and the install script.

import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { inflateRawSync } from "node:zlib";
import { allSkillsZip, build, checkSkill, crc32, filesIndex, FORBIDDEN, frontmatter, listSkills, PLUGIN_FILE, pluginZip, RAW_BASE, RECREATE_URL, ROOT, SKILLS_FILE, skillFiles, skillZip, stampProblems, version, versionBlock } from "../tools/skill-pack.mjs";

const EXPECTED = [
  "scram-ask-questions",
  "scram-autopilot",
  "scram-build-well",
  "scram-design",
  "scram-operate",
  "scram-plan-build",
  "scram-review-app",
  "scram-scout-category",
  "scram-scout-site",
  "scram-supervise-build",
];

// Reads a ZIP back: { name: Buffer | null (a folder) }, checking each file's checksum.
function unzip(buf) {
  const end = buf.lastIndexOf(Buffer.from([0x50, 0x4b, 0x05, 0x06]));
  assert.ok(end >= 0, "has an end record");
  const count = buf.readUInt16LE(end + 10);
  let at = buf.readUInt32LE(end + 16);
  const out = {};
  for (let i = 0; i < count; i++) {
    assert.equal(buf.readUInt32LE(at), 0x02014b50);
    const method = buf.readUInt16LE(at + 10);
    const crc = buf.readUInt32LE(at + 16);
    const size = buf.readUInt32LE(at + 20);
    const nameLen = buf.readUInt16LE(at + 28);
    const local = buf.readUInt32LE(at + 42);
    const name = buf.subarray(at + 46, at + 46 + nameLen).toString("utf8");
    const start = local + 30 + buf.readUInt16LE(local + 26) + buf.readUInt16LE(local + 28);
    const raw = buf.subarray(start, start + size);
    const data = method === 8 ? inflateRawSync(raw) : raw;
    if (name.endsWith("/")) out[name] = null;
    else {
      assert.equal(crc32(data), crc, `${name}: checksum`);
      out[name] = data;
    }
    at += 46 + nameLen + buf.readUInt16LE(at + 30) + buf.readUInt16LE(at + 32);
  }
  return out;
}

test("all ten skills are there", () => {
  assert.deepEqual(listSkills(), EXPECTED);
});

for (const name of EXPECTED) {
  test(`${name}: valid, complete, public-only, no retired tools`, () => {
    assert.deepEqual(checkSkill(name), []);
    const text = readFileSync(join(ROOT, "skills", name, "SKILL.md"), "utf8");
    const { fields, body } = frontmatter(text);
    assert.equal(fields.name, name);
    assert.ok(body.trim().length > 500, "SKILL.md has real instructions");
  });
}

test("the checker catches the problems it should", () => {
  const root = mkdtempSync(join(tmpdir(), "skill-check-"));
  const bad = join(root, "bad-skill");
  mkdirSync(join(bad, "references"), { recursive: true });
  mkdirSync(join(bad, "scripts"), { recursive: true });
  writeFileSync(
    join(bad, "SKILL.md"),
    "---\nname: other-name\ndescription: Too short <x>\nlicense: MIT\n---\n\nUse scram_send_message, like Scram Desktop and the extension did. See references/missing.md.\r\n"
  );
  writeFileSync(join(bad, "references", "unused.md"), "Built from the market dataset.\n");
  writeFileSync(join(bad, "scripts", "broken.js"), "(() => { return ; \n"); // named nowhere, and not valid JavaScript
  const problems = checkSkill("bad-skill", root).join("\n");
  for (const want of [
    /the name in SKILL\.md \(other-name\) must be the folder's name/,
    /the description is 13 characters/,
    /no < or > in the description/,
    /only name and description in the frontmatter \(found license\)/,
    /references\/missing\.md is mentioned but missing/,
    /references\/unused\.md is never mentioned/,
    /scripts\/broken\.js is never mentioned/,
    /Windows line endings/,
    /a tool name \(scram_…\) from an earlier project/,
    /an earlier project \(Scram Desktop/,
    /"the extension": an earlier project/,
    /internal market research/,
    /scripts\/broken\.js: not valid JavaScript/,
  ])
    assert.match(problems, want);
});

test("the skills hand over to each other by name, and the autopilot names every stage's skill", () => {
  const autopilot = readFileSync(join(ROOT, "skills", "scram-autopilot", "SKILL.md"), "utf8");
  for (const name of EXPECTED.filter((n) => n !== "scram-autopilot")) assert.match(autopilot, new RegExp(`\`${name}\``), `scram-autopilot names ${name}`);
  // Every skill mentioned anywhere exists.
  for (const name of EXPECTED) {
    const all = skillFiles(name).map((f) => f.data.toString("utf8")).join("\n");
    for (const m of all.matchAll(/`(scram-[a-z-]+)`/g)) assert.ok(EXPECTED.includes(m[1]) || /^scram-run/.test(m[1]), `${name} mentions ${m[1]}, which isn't a skill`);
  }
});

test("the scouting skill keeps the safety rules and the full screen spec", () => {
  const all = skillFiles("scram-scout-site").map((f) => f.data.toString("utf8")).join("\n");
  assert.match(all, /never submit/i);
  assert.match(all, /placeholder/i);
  assert.match(all, /screen type|kind of screen/i);
  assert.match(all, /Button manifest/);
  for (let s = 1; s <= 13; s++) assert.match(all, new RegExp(`## ${s}\\. `), `screen spec section ${s}`);
});

test("research: what the agent already knows comes first, and the best-of list goes through every stage", () => {
  const read = (skill, file = "SKILL.md") => readFileSync(join(ROOT, "skills", skill, file), "utf8");
  const scout = read("scram-scout-site");
  assert.match(scout, /## First: what you already know/);
  assert.match(scout, /\*\*By default, before opening the site,\*\* write down what you already know/);
  assert.match(scout, /\*\*known\*\* \(from what you already knew/);
  assert.match(read("scram-scout-site", "references/prior-knowledge.md"), /## What people love about it[\s\S]*## What people complain about/);
  assert.match(read("scram-scout-site", "references/best-of.md"), /## Keep them in mind, all the way through/);
  assert.match(read("scram-scout-site", "references/screen-spec.md"), /- \*\*known\*\*: from what you already knew/);
  assert.match(read("scram-scout-category"), /\*\*First, what you already know about it\*\*/);
  assert.match(read("scram-scout-category", "references/digest.md"), /## What makes it great \(best-of\)/);
  assert.match(read("scram-ask-questions", "references/briefing.md"), /## What makes \{product\} great, and how we'll keep it/);
  assert.match(read("scram-ask-questions", "references/build-questions.md"), /Never propose dropping a best-of item/);
  assert.match(read("scram-plan-build"), /\*\*Keep the best of it:\*\*/);
  assert.match(read("scram-supervise-build"), /Never accept a downgraded ★ item/);
  assert.match(read("scram-review-app", "references/review-criteria.md"), /## The best of the original \(★ items\)/);
  assert.match(read("scram-autopilot"), /\*\*Keep the best of it\.\*\*/);
});

test("build steps follow the TypeScript research: typed precise parts, Done when, read-back, As built", () => {
  const read = (skill, file = "SKILL.md") => readFileSync(join(ROOT, "skills", skill, file), "utf8");
  const spec = read("scram-plan-build", "references/typescript-spec.md");
  for (const want of [/`interface` is a table/, /enum OrderStatus/, /\/\*\* Page: \/orders\. Login with the Customer role\. \*\//, /SELF-TESTS/, /One way to do each thing/, /publicBaseUrl/, /AS BUILT wins/])
    assert.match(spec, want);
  const step = read("scram-plan-build", "references/step-file.md");
  for (const want of [/## Before this step/, /\*\*Done when:\*\*/, /```ts/, /## As built/, /How to read this file/, /SELF-TESTS/]) assert.match(step, want);
  // Every template's outer fence is ~~~, so the ```ts blocks inside them nest properly.
  assert.equal((step.match(/^~~~markdown$/gm) || []).length, 4);
  assert.equal((step.match(/^~~~markdown$/gm) || []).length, (step.match(/^~~~$/gm) || []).length);
  // The Quick check section is word for word the same where it's written and where it's checked.
  const quick = (text) => {
    const at = text.indexOf("## Quick check in Run mode (required)\nScram stays in");
    assert.ok(at >= 0, "has the Quick check section");
    return text.slice(at, text.indexOf("Keep it brief and move on.", at));
  };
  const planned = quick(step);
  assert.equal(quick(read("scram-supervise-build", "references/supervisor-rules.md")), planned);
  assert.match(planned, /Run the SELF-TESTS/);
  assert.match(planned, /as a read-back \(read from the project itself, not from this file\)/);
  assert.match(read("scram-supervise-build"), /check the step's \*\*Done when\*\*\s+line yourself/);
});

test("lessons from real builds: refresh timers, the right user, no hidden bugs, app-wide rules", () => {
  const all = (skill) => skillFiles(skill).map((f) => f.data.toString("utf8")).join("\n");
  const every = EXPECTED.map(all).join("\n");
  assert.doesNotMatch(every, /Refresh button (instead of|because)|use a Refresh\s+button/i); // a timer refreshes the screen instead
  assert.match(all("scram-build-well"), /never let a repeating workflow save page state/i);
  assert.match(all("scram-plan-build"), /Never let a repeating workflow save page state/);
  const supervise = all("scram-supervise-build");
  for (const want of [
    /Scram's AI must never sign the preview in or out/,
    /sign back in\s+as the admin test account/,
    /Never accept a workaround that hides a bug/,
    /After a big workflow edit, ask for its steps/,
    /review the step against what has really been built/,
    /AI response paused/,
    /once it has finished building/,
    /every step, without exception/,
  ])
    assert.match(supervise, want);
  assert.match(all("scram-plan-build"), /Rules \(everywhere\)/);
  assert.match(all("scram-plan-build"), /no placeholder is left/);
  assert.match(all("scram-plan-build"), /over about \*\*7,500 characters\*\*/);
  assert.match(all("scram-operate"), /dev app has been shut\s+down/);
  assert.match(all("scram-review-app"), /Other kinds of user/);
});

test("what users read is free of earlier projects and internal wording: the GitHub page, the release text, the plugin readme", () => {
  for (const file of ["README.md", "recreate.md", "recreate-files.md", "docs/skills-release-notes.md", "docs/plugin-readme.md", "docs/skills-conventions.md"]) {
    const text = readFileSync(join(ROOT, file), "utf8");
    for (const [re, why] of FORBIDDEN.filter(([re]) => !/scram_|real builds/.test(re.source))) assert.doesNotMatch(text, re, `${file}: ${why}`);
    // Links on the page go somewhere.
    for (const m of text.matchAll(/\]\(([^)\s#]+)\)/g)) if (!/^https?:/.test(m[1])) assert.ok(existsSync(join(ROOT, dirname(file), m[1])), `${file}: link ${m[1]}`);
  }
  const readme = readFileSync(join(ROOT, "README.md"), "utf8");
  for (const name of EXPECTED) assert.match(readme, new RegExp(`\\(skills/${name}/SKILL\\.md\\)`), `the README links ${name}`);
  assert.match(readme, /\*\*Why ten\?\*\*/);
  assert.match(readme, /\*\*Why a ZIP\?\*\*/);
});

test("starting from one line: recreate.md welcomes, asks the essential questions, and points to the autopilot", () => {
  const page = readFileSync(join(ROOT, "recreate.md"), "utf8");
  assert.equal(RECREATE_URL, `${RAW_BASE}/recreate.md`);
  assert.match(page, new RegExp(`\\*\\*Current version: ${version().replace(/\./g, "\\.")}\\*\\*`), "recreate.md shows the plugin.json version");
  assert.match(page, /Welcome to Scram Recreate/);
  assert.match(page, /What would you like me to build\?/);
  assert.match(page, /research .* first/i);
  assert.match(page, /approval first, or go straight into building/);
  assert.match(page, /\*\*before\*\*.*\*\*during\*\*.*\*\*after\*\*/s, "the things only the user can provide: before, during or after");
  assert.match(page, /Shall I save Scram Recreate/);
  assert.match(page, /main files first/i, "reading from the web: all ten main files before any work");
  assert.match(page, /open all ten skills' main\s+files/);
  assert.match(page, /## 5\. Saving or updating the skills/);
  assert.match(page, /releases\/latest\/download\/scram-skills\.zip/);
  assert.match(page, /releases\/latest\/download\/Scram-Recreate-Full\.zip/);
  // Every skill is linked by its full web address, so an AI can open it without the files saved.
  for (const name of EXPECTED) assert.ok(page.includes(`${RAW_BASE}/skills/${name}/SKILL.md`), `recreate.md links ${name}`);
  assert.equal(readFileSync(join(ROOT, "recreate-files.md"), "utf8"), filesIndex(), "recreate-files.md is current (run: node tools/skill-pack.mjs stamp)");
  assert.deepEqual(stampProblems(), []);
});

test("every skill checks it's the latest version once per conversation", () => {
  const block = versionBlock();
  assert.match(block, /Scram Recreate version \d+\.\d+\.\d+/);
  assert.ok(block.includes(RECREATE_URL));
  for (const name of EXPECTED) {
    const text = readFileSync(join(ROOT, "skills", name, "SKILL.md"), "utf8");
    assert.ok(text.endsWith(block), `${name} ends with the version section (run: node tools/skill-pack.mjs stamp)`);
  }
  // A stale version is caught.
  assert.ok(stampProblems("0.0.1").length > 0);
});

test("the welcome, the three questions, plan approval or straight in, and before / during / after", () => {
  const read = (p) => readFileSync(join(ROOT, "skills", p), "utf8");
  const autopilot = read("scram-autopilot/SKILL.md");
  const start = read("scram-autopilot/references/start-and-finish.md");
  for (const text of [autopilot, start, read("scram-ask-questions/SKILL.md"), read("scram-ask-questions/references/run-instructions.md")]) {
    assert.match(text, /What would you like me to build\?/);
    assert.match(text, /go straight into building/);
  }
  assert.match(start, /Welcome to Scram Recreate/);
  assert.match(start, /Shall I save\s+Scram Recreate/);
  for (const p of ["scram-autopilot/references/start-and-finish.md", "scram-autopilot/references/stages.md", "scram-ask-questions/SKILL.md", "scram-plan-build/SKILL.md", "scram-supervise-build/SKILL.md"])
    assert.match(read(p), /\*\*before:?\*\*[^]*\*\*during:?\*\*[^]*\*\*after:?\*\*/i, `${p}: before, during or after`);
  assert.match(read("scram-plan-build/references/handoff-method.md"), /## Things only the user can do/);
  assert.match(read("scram-design/SKILL.md"), /straight into building/);
});

test("every link inside the skills goes to a file that exists", () => {
  for (const name of EXPECTED)
    for (const f of skillFiles(name).filter((x) => x.path.endsWith(".md")))
      for (const m of f.data.toString("utf8").matchAll(/\]\(([^)\s#]+)\)/g))
        if (!/^https?:/.test(m[1])) assert.ok(existsSync(join(ROOT, "skills", name, dirname(f.path), m[1])), `${name}/${f.path}: ${m[1]}`);
});

test("the ZIPs: one per skill with its folder at the top, and one with every skill", () => {
  for (const name of EXPECTED) {
    const entries = unzip(skillZip(name));
    assert.ok(Object.keys(entries).every((n) => n.startsWith(`${name}/`)), name);
    for (const f of skillFiles(name)) assert.deepEqual(entries[`${name}/${f.path}`], f.data, `${name}/${f.path}`);
  }
  const all = unzip(allSkillsZip());
  for (const name of EXPECTED) assert.ok(all[`${name}/SKILL.md`], `${name} in the all-skills ZIP`);
  assert.deepEqual(skillZip("scram-operate"), skillZip("scram-operate")); // the same every time
  const out = mkdtempSync(join(tmpdir(), "skill-zips-"));
  const written = build(out).map((f) => f.slice(out.length + 1)).sort();
  assert.deepEqual(written, ["Scram-Recreate-Full.zip", "scram-skills.zip"]); // two downloads, not one per skill
  assert.equal(SKILLS_FILE, "scram-skills.zip");
  assert.equal(PLUGIN_FILE, "Scram-Recreate-Full.zip");
});

test("Scram Recreate Full (the Claude app's Upload plugin): exactly one plugin.json, its README, and every skill under skills/", () => {
  const entries = unzip(pluginZip());
  const manifests = Object.keys(entries).filter((n) => n.endsWith(".claude-plugin/plugin.json"));
  assert.deepEqual(manifests, ["scram-recreate-full/.claude-plugin/plugin.json"]);
  const manifest = JSON.parse(entries[manifests[0]].toString("utf8"));
  assert.equal(manifest.name, "scram-recreate-full");
  assert.equal(manifest.displayName, "Scram Recreate Full");
  assert.match(entries["scram-recreate-full/README.md"].toString("utf8"), /^# Scram Recreate Full\n[\s\S]*Claude in Chrome/);
  for (const name of EXPECTED) for (const f of skillFiles(name)) assert.deepEqual(entries[`scram-recreate-full/skills/${name}/${f.path}`], f.data, `${name}/${f.path}`);
  assert.ok(Object.keys(entries).every((n) => n.startsWith("scram-recreate-full/")));
});

test("the Claude Code plugin: the repo is the plugin, and its marketplace lists it", () => {
  const plugin = JSON.parse(readFileSync(join(ROOT, ".claude-plugin", "plugin.json"), "utf8"));
  const market = JSON.parse(readFileSync(join(ROOT, ".claude-plugin", "marketplace.json"), "utf8"));
  assert.equal(plugin.name, "scram-recreate-full");
  assert.equal(plugin.displayName, "Scram Recreate Full");
  assert.match(plugin.version, /^\d+\.\d+\.\d+$/);
  assert.equal(market.plugins.length, 1);
  assert.deepEqual([market.plugins[0].name, market.plugins[0].source], ["scram-recreate-full", "./"]);
  assert.ok(market.owner?.name);
});

test("the install script copies every skill, replaces older copies, and leaves other folders alone", { skip: process.platform === "win32" && "needs sh" }, () => {
  const home = mkdtempSync(join(tmpdir(), "skill-home-"));
  const other = join(home, ".claude", "skills", "scram-operate");
  mkdirSync(other, { recursive: true });
  writeFileSync(join(other, "SKILL.md"), "---\nname: someone-elses\ndescription: not ours\n---\n");
  const run = (...args) => execFileSync("sh", [join(ROOT, "install-skills.sh"), ...args], { env: { ...process.env, HOME: home, CLAUDE_CONFIG_DIR: "" }, encoding: "utf8" });
  run();
  assert.deepEqual(readdirSync(join(home, ".agents", "skills")).sort(), EXPECTED);
  assert.match(readFileSync(join(home, ".agents", "skills", "scram-scout-site", "SKILL.md"), "utf8"), /^---\nname: scram-scout-site/);
  // Someone else's folder of the same name: left alone; the rest installed.
  assert.match(readFileSync(join(other, "SKILL.md"), "utf8"), /someone-elses/);
  assert.deepEqual(readdirSync(join(home, ".claude", "skills")).sort(), EXPECTED);
  // An older copy of ours is replaced whole.
  writeFileSync(join(home, ".agents", "skills", "scram-design", "old.md"), "old");
  const out = run("chatgpt");
  assert.match(out, /scram-design/);
  assert.ok(!readdirSync(join(home, ".agents", "skills", "scram-design")).includes("old.md"));
});
