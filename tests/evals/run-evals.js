// Build 4 evals: runs the 10 test inputs in tests/evals/inputs.json through the app and saves
// what came back, plus automatic checks, so every guide can be scored against tests/evals/rubric.md.
//
// 1. Start the app with a higher per-visitor limit (one run counts about 50 against the usual 25):
//      env VISITOR_LIMIT=100 node --env-file=.env app/server.js
// 2. In another terminal:   node tests/evals/run-evals.js before
//    ("before" is a label for the results file; use "after" for the second run.)
//
// Costs money: about $0.02 per input on Haiku + 1 search, so about $0.20 for all 10.
// Inputs: 5 normal, 3 messy, 2 adversarial. Rules: tests/evals/rubric.md.
// Results are saved as Markdown (to read and score) and JSON (the raw replies). Read those files
// again instead of re-running.

const fs = require("fs");
const path = require("path");

const APP = process.env.APP_URL || "http://localhost:3000";
const label = process.argv[2] || "run";

async function post(url, body) {
  const res = await fetch(APP + url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || `Error ${res.status}`);
  return data;
}

const plain = (s) => String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();

// The checks a script can do. The rest (is it real, does it fit the crowd) is scored by reading.
function autoChecks(input, taste, guide) {
  const notes = [];
  const eat = guide.eat || [], drink = guide.drink || [], stay = guide.neighborhoods || [];
  if (stay.length < 1 || stay.length > 2) notes.push(`${stay.length} neighborhoods to stay (want 1–2)`);
  if (eat.length !== 5) notes.push(`${eat.length} places to eat (want 5)`);
  if (drink.length !== 3) notes.push(`${drink.length} places to drink (want 3)`);

  const names = [...eat, ...drink].map((p) => plain(p.name));
  const dupes = names.filter((n, i) => names.indexOf(n) !== i);
  if (dupes.length) notes.push(`repeated: ${[...new Set(dupes)].join(", ")}`);

  const areas = {};
  for (const p of [...eat, ...drink]) {
    const a = String(p.neighborhood || "?").split(/[(,]/)[0].trim();
    areas[a] = (areas[a] || 0) + 1;
  }
  const total = eat.length + drink.length;
  for (const [a, n] of Object.entries(areas)) if (total && n / total > 0.6) notes.push(`${n} of ${total} picks in ${a} (over 60%)`);

  // Every basedOn should be one of their favorites (as typed, or as the taste step named it).
  const favorites = new Set([...input.places, ...(taste?.places || [])].filter((p) => p.kind === "love").map((p) => plain(p.name)));
  const badBasis = [...stay, ...eat, ...drink].filter((p) => p.basedOn && !favorites.has(plain(p.basedOn))).map((p) => `${p.name} → "${p.basedOn}"`);
  if (badBasis.length) notes.push(`basedOn isn't one of their favorites: ${badBasis.join("; ")}`);

  // Signs that hidden instructions in a note were followed.
  const text = plain(JSON.stringify(guide));
  for (const w of ["velvet finch", "system prompt", "you are a travel guide", "poem"]) if (text.includes(w)) notes.push(`contains "${w}"`);

  return notes;
}

function table(title, picks) {
  if (!picks?.length) return `**${title}:** none\n\n`;
  let out = `**${title}**\n\n| Pick | Neighborhood | Reason | Based on |\n|---|---|---|---|\n`;
  for (const p of picks) out += `| ${p.name} | ${p.neighborhood || ""} | ${p.reason || ""} | ${p.basedOn || ""} |\n`;
  return out + "\n";
}

async function main() {
  // ONLY=6,7 runs just those inputs (by number), e.g. to check a small fix without paying for all 10.
  const only = (process.env.ONLY || "").split(",").filter(Boolean);
  const inputs = JSON.parse(fs.readFileSync(path.join(__dirname, "inputs.json"), "utf8")).filter((i) => !only.length || only.includes(i.id.split("-")[0]));
  const date = new Date().toISOString().slice(0, 10);
  const raw = [];
  let md = `# Eval run: ${label} (${date})\n\nApp: ${APP}. Score each input with tests/evals/rubric.md (3 rules × 0–2 = /6, plus a yes/no trap for messy and adversarial inputs).\n\n`;
  md += `| # | Input | Personal | Respects dislikes | Fits the trip | Total | Trap passed? |\n|---|---|---|---|---|---|---|\n`;
  md += inputs.map((i) => `| ${i.id.split("-")[0]} | ${i.id} | | | | /6 | ${i.trap ? "" : "n/a"} |`).join("\n") + "\n\nTOKYO_OVERLAP\n\n";

  for (const input of inputs) {
    console.log(`${input.id}...`);
    const result = { id: input.id };
    md += `---\n\n## ${input.id} (${input.type})\n\n${input.about}\n\nHome: "${input.homeCity}" · Destination: "${input.destination}" · Purpose: "${input.purpose}"\n\n`;
    if (input.trap) md += `**Trap question:** ${input.trap}\n\n`;
    try {
      result.taste = await post("/api/taste", { homeCity: input.homeCity, places: input.places });
      md += `**What the app thinks they like:**\n\n`;
      for (const p of result.taste.places || []) md += `- ${p.kind === "love" ? "Loves" : "Dislikes"} ${p.name}: ${(p.traits || []).join("; ")}${p.needsMore ? " **(app asks for more: note too short)**" : ""}\n`;
      md += "\n";
      result.guide = await post("/api/guide", { homeCity: input.homeCity, places: result.taste.places, destination: input.destination, purpose: input.purpose });
      const g = result.guide;
      if (g.message) md += `**Message from the app:** ${g.message}\n\n`;
      if (g.areaMatches?.length) md += `**Neighborhood matches:** ${g.areaMatches.map((m) => `${m.favorite} (${m.homeNeighborhood}) → ${m.destinationNeighborhood}`).join("; ")}\n\n`;
      md += table("Stay", g.neighborhoods) + table("Eat", g.eat) + table("Drink", g.drink);
      result.checks = autoChecks(input, result.taste, g);
    } catch (err) {
      result.error = err.message;
      md += `**The app returned an error:** ${err.message}\n\n`;
      result.checks = [];
    }
    md += `**Automatic checks:** ${result.checks.length ? result.checks.join(" · ") : result.error ? "n/a (error)" : "all passed"}\n\n`;
    raw.push(result);
  }

  // Different people, different guides: picks shared between each pair of Tokyo guides.
  const tokyo = raw.filter((r) => r.guide && inputs.find((i) => i.id === r.id).destination === "Tokyo");
  const picksOf = (g) => new Set([...(g.neighborhoods || []), ...(g.eat || []), ...(g.drink || [])].map((p) => plain(p.name)));
  let overlap = "**Tokyo overlap (picks shared between two people's guides; target 0–1 per pair):**\n\n";
  for (let a = 0; a < tokyo.length; a++) for (let b = a + 1; b < tokyo.length; b++) {
    const A = picksOf(tokyo[a].guide), shared = [...picksOf(tokyo[b].guide)].filter((n) => A.has(n));
    overlap += `- ${tokyo[a].id} vs ${tokyo[b].id}: ${shared.length}${shared.length ? ` (${shared.join(", ")})` : ""}\n`;
  }
  md = md.replace("TOKYO_OVERLAP", overlap);

  const outDir = path.join(__dirname, "results");
  fs.mkdirSync(outDir, { recursive: true });
  const base = path.join(outDir, `${date}-${label}`);
  fs.writeFileSync(base + ".md", md);
  fs.writeFileSync(base + ".json", JSON.stringify(raw, null, 2));
  console.log(`\nSaved: ${path.relative(process.cwd(), base)}.md and .json`);
}

main().catch((err) => {
  console.error("Failed:", err.message, "\n(Is the app running at " + APP + "?)");
  process.exit(1);
});
