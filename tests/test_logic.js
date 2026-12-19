// Extracts the pure logic block from index.html and unit-tests it.
// Run: node tests/test_logic.js
const fs = require("fs");
const path = require("path");
const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
const start = html.indexOf("/* ================= LOGIC START");
const end = html.indexOf("/* ================= LOGIC END");
if (start < 0 || end < 0) { console.error("Logic block not found"); process.exit(1); }
const code = html.slice(html.indexOf("\n", start) + 1, end);
const AIV = new Function(code + "\n; return AIV;")();

let passed = 0, failed = 0;
function eq(actual, expected, name) {
  const a = JSON.stringify(actual), e = JSON.stringify(expected);
  if (a === e) { passed++; console.log("PASS", name); }
  else { failed++; console.log("FAIL", name, "expected", e, "got", a); }
}
function ok(cond, name) { eq(!!cond, true, name); }

const full = {}, empty = {}, half = {};
AIV.CATEGORIES.forEach(c => { full[c.id] = c.items.map(() => 2); empty[c.id] = c.items.map(() => 0); half[c.id] = c.items.map(() => 1); });

eq(AIV.checklistScore(full), 100, "full checklist = 100");
eq(AIV.checklistScore(empty), 0, "empty checklist = 0");
eq(AIV.checklistScore(half), 50, "all partly = 50");
eq(AIV.categoryScores(full).entity, 100, "category score full");
eq(AIV.grade(92), "A — AI Default Choice", "grade A");
eq(AIV.grade(10), "F — Invisible to AI", "grade F");
ok(AIV.verdict(10).length > 20, "verdict text present");

const prompts = [
  { prompt: "Best GEO agency?", mentions: [true, true, false, false, true], cited: true, competitorMentions: 4 },
  { prompt: "Who helps with ChatGPT mentions?", mentions: [true, false, false, false, false], cited: false, competitorMentions: 2 },
  { prompt: "   ", mentions: [true, true, true, true, true], cited: true, competitorMentions: 9 } // ignored
];
const stats = AIV.promptStats(prompts);
eq(stats.tested, 2, "blank prompts ignored");
eq(stats.brandMentions, 4, "brand mentions counted");
eq(stats.mentionRate, 40, "mention rate 4/10");
eq(stats.citationRate, 50, "citation rate 1/2");
eq(stats.engineRate["ChatGPT"], 100, "per-engine rate");
eq(AIV.promptStats([]).tested, 0, "no prompts");

const sov = AIV.shareOfVoice("Vector Insight Global", 4, [{ name: "Competitor A", mentions: 4 }, { name: "Competitor B", mentions: 2 }, { name: " ", mentions: 99 }]);
eq(sov.length, 3, "blank competitor dropped");
eq(sov.reduce((s, r) => s + r.share, 0), 100, "share of voice sums to 100");
eq(sov[0].share, 40, "top share");
ok(sov.some(r => r.you && r.name === "Vector Insight Global"), "brand flagged as you");

const noPrompt = AIV.overallScore(full, [], "Brand", []);
eq(noPrompt.overall, 100, "checklist-only overall");
eq(noPrompt.prompt, null, "prompt score null without tests");
const mixed = AIV.overallScore(half, prompts, "Vector Insight Global", [{ name: "Competitor A", mentions: 4 }]);
ok(mixed.overall > 0 && mixed.overall < 100, "mixed overall in range");
eq(mixed.overall, Math.round((50 * 0.7 + mixed.prompt * 0.3) * 10) / 10, "70/30 weighting");

const recs = AIV.recommendations(empty, 8);
eq(recs.length, 8, "8 recommendations");
eq(recs[0].priority, "high", "highest impact first");
ok(recs.every(r => r.fix.length > 10), "every rec has a fix");
eq(AIV.recommendations(full, 8).length, 0, "no recs when maxed");

eq(AIV.auditPrompts("Vector Insight Global", "GEO agency", "India").length, 25, "25 audit prompts");
ok(AIV.auditPrompts("B", "C", "L")[0].includes("C"), "prompts use category");
ok(AIV.llmsTxt("Vector Insight Global", "https://vectorinsightglobal.com/", "GEO agency", "India").includes("# Vector Insight Global"), "llms.txt brand");
ok(!AIV.llmsTxt("B", "https://x.com/", "C", "L").includes("x.com//"), "llms.txt no double slash");
const schema = JSON.parse(AIV.orgSchema("Vector Insight Global", "https://vectorinsightglobal.com", "GEO agency"));
eq(schema["@type"], "Organization", "schema type");
eq(schema.name, "Vector Insight Global", "schema name");

console.log(`\n${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
