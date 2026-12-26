// Tests for skills/ui-taste/scripts/slop-scan.mjs. Run: node --test tests/
import { test } from "node:test"
import assert from "node:assert/strict"
import { spawnSync } from "node:child_process"
import path from "node:path"
import { fileURLToPath } from "node:url"
import { scan, scanSource, mergeConfig, loadConfig } from "../skills/ui-taste/scripts/slop-scan.mjs"

const here = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(here, "..")
const script = path.join(root, "skills/ui-taste/scripts/slop-scan.mjs")
const fx = (...p) => path.join(here, "fixtures", ...p)
const rules = (r) => new Set(r.findings.map((f) => f.rule))
const one = (file, src, user = {}) => scanSource(file, src, mergeConfig(user), {})

test("slop fixture trips every major rule and exceeds the threshold", () => {
  const r = scan([fx("slop")], mergeConfig({}), root)
  const got = rules(r)
  for (const id of [
    "ai-gradient", "gradient-text", "glass-overuse", "glow", "shadow-heavy", "radius-density", "emoji",
    "emoji-heading", "sparkles-icon", "hype-copy", "exclamation", "title-case", "generic-cta",
    "placeholder-copy", "accent-hues", "scroll-reveal", "hover-scale",
  ]) assert.ok(got.has(id), `expected rule ${id}`)
  assert.ok(r.score > r.threshold)
  assert.equal(r.verdict, "slop")
  const g = r.findings.find((f) => f.rule === "ai-gradient" && f.file.endsWith("Hero.tsx"))
  assert.equal(g.line, 6)
  assert.match(g.file, /^tests\/fixtures\/slop\/Hero\.tsx$/)
})

test("clean fixture produces zero findings (false-positive guard)", () => {
  const r = scan([fx("clean")], mergeConfig({}), root)
  assert.deepEqual(r.findings, [], JSON.stringify(r.findings, null, 2))
  assert.equal(r.score, 0)
  assert.equal(r.verdict, "clean")
})

test("identifiers, comments, entities and markdown code are not copy", () => {
  assert.deepEqual(one("a.tsx", "// Unlock everything!\nconst unlockAccount = () => api.unlock()\nfoo.streamline(x)"), [])
  assert.deepEqual(one("a.tsx", "<p>&copy; 2026 -&gt; next → ⌘K</p>"), [])
  assert.deepEqual(one("a.md", "Use `seamless` sparingly.\n\n```html\n<h1>Unlock it! \u{1F680}</h1>\n```\n"), [])
  assert.deepEqual(one("a.tsx", 'const ok = a !== b && !open\n<Button disabled={!valid}>Save</Button>'), [])
})

test("blue gradient and neutral gradient are not ai-gradient", () => {
  assert.deepEqual(one("a.tsx", '<div className="bg-gradient-to-b from-blue-600 to-blue-500" />'), [])
  assert.deepEqual(one("a.css", ".x { background: linear-gradient(#ffffff, #f4f4f5); }"), [])
  assert.equal(one("a.css", ".x { background: linear-gradient(oklch(0.6 0.2 290), white); }")[0].rule, "ai-gradient")
})

test("single backdrop blur and single shadow-2xl stay under limits", () => {
  const r = scan([fx("clean")], mergeConfig({}), root)
  assert.ok(!rules(r).has("glass-overuse"))
  const strict = scan([fx("clean")], mergeConfig({ limits: { backdropBlur: 0 } }), root)
  assert.ok(rules(strict).has("glass-overuse"))
})

test("config: allowHues, allowWords, disable, inline ignore", () => {
  const cfg = loadConfig(null, [fx("brand")])
  assert.match(cfg.source, /\.slopscanrc\.json$/)
  const r = scan([fx("brand")], cfg, root)
  assert.deepEqual(r.findings, [], JSON.stringify(r.findings, null, 2))
  const noCfg = scan([fx("brand")], mergeConfig({}), root)
  assert.ok(rules(noCfg).has("ai-gradient"))
  assert.ok(rules(noCfg).has("hype-copy"))
  const disabled = scan([fx("slop")], mergeConfig({ disable: ["ai-gradient", "hype-copy"] }), root)
  assert.ok(!rules(disabled).has("ai-gradient") && !rules(disabled).has("hype-copy"))
  assert.deepEqual(one("a.tsx", "<p>Seamless sync</p> {/* slop-scan-ignore */}"), [])
  assert.deepEqual(one("a.tsx", "// slop-scan-ignore-file\n<p>Seamless sync!</p>"), [])
})

test("ignore globs and extensions", () => {
  const r = scan([fx("slop")], mergeConfig({ ignore: ["**/*.css"] }), root)
  assert.ok(r.findings.every((f) => !f.file.endsWith(".css")))
  const onlyCss = scan([fx("slop")], mergeConfig({ extensions: [".css"] }), root)
  assert.equal(onlyCss.files, 1)
})

test("CLI: --json output, --strict exit codes, bad flag", () => {
  const run = (...a) => spawnSync(process.execPath, [script, ...a], { cwd: root, encoding: "utf8" })
  const j = run(fx("slop"), "--json")
  assert.equal(j.status, 0)
  const parsed = JSON.parse(j.stdout)
  assert.ok(Array.isArray(parsed.findings) && parsed.score > 10)
  assert.equal(run(fx("slop"), "--strict").status, 1)
  assert.equal(run(fx("clean"), "--strict").status, 0)
  assert.equal(run(fx("slop"), "--strict", "--threshold", "1000").status, 0)
  const human = run(fx("slop"))
  assert.match(human.stdout, /Hero\.tsx:6 {2}\[ai-gradient\]/)
  assert.match(human.stdout, /Slop score: \d+ \(threshold 10\) -> slop/)
  assert.equal(run("--nope").status, 2)
  assert.equal(run("does/not/exist").status, 2)
})

test("v1.2 rules: reflex fixture trips each one, its clean twin trips none", () => {
  const got = rules(scan([fx("reflex")], mergeConfig({}), root))
  for (const id of [
    "eyebrow", "left-border", "pulse", "separator", "marquee", "em-dash", "reflex-serif", "cream-premium",
    "section-number", "scroll-cue", "scroll-listener", "viewport-height", "vague-button",
  ]) assert.ok(got.has(id), `expected rule ${id}`)
  const clean = scan([fx("reflex-clean")], mergeConfig({}), root)
  assert.deepEqual(clean.findings, [], JSON.stringify(clean.findings, null, 2))
})
