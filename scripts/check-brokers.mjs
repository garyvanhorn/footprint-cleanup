#!/usr/bin/env node
// Checks that each broker's opt-out page still loads and stays on the broker's domain.
// Sends no personal data: a plain GET of the public opt-out page, nothing else.
// Usage: node scripts/check-brokers.mjs [--write]   (--write records results in brokers.json)
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const src = join(root, "skills/footprint-cleanup/brokers.json");
const data = JSON.parse(readFileSync(src, "utf8"));
const today = new Date().toISOString().slice(0, 10);

async function check(b) {
  const ctl = new AbortController();
  const t = setTimeout(() => ctl.abort(), 15000);
  try {
    const r = await fetch(b.opt_out_url, {
      redirect: "follow",
      signal: ctl.signal,
      headers: { "user-agent": "Mozilla/5.0 (footprint-cleanup link check)" },
    });
    const host = new URL(r.url).hostname;
    return { status: r.status, final: host };
  } catch (e) {
    return { status: null, final: null, error: e.name === "AbortError" ? "timeout" : e.message };
  } finally {
    clearTimeout(t);
  }
}

const results = [];
for (const b of data.brokers) {
  const r = await check(b);
  const on = (d) => r.final && d && (r.final === d || r.final.endsWith("." + d));
  // Some brands hand off to their parent's suppression portal (redirects_to); that counts as on-domain.
  const onDomain = on(b.domain) || on(b.redirects_to);
  // 403/429/503 from bot protection still means the page exists; a person in a browser gets through.
  const verdict = r.status == null ? "unreachable" : r.status === 404 || r.status === 410 ? "gone" : !onDomain ? "off_domain" : r.status < 400 ? "ok" : "bot_blocked";
  results.push({ id: b.id, status: r.status, final: r.final, verdict, error: r.error });
  if (process.argv.includes("--write")) b.check = { last_checked: today, http_status: r.status, final_domain: r.final, verdict };
  console.log(`${verdict.padEnd(12)} ${String(r.status ?? "-").padEnd(4)} ${b.id} ${r.final && !onDomain ? "-> " + r.final : ""}${r.error ? " (" + r.error + ")" : ""}`);
}

const counts = results.reduce((a, r) => ((a[r.verdict] = (a[r.verdict] || 0) + 1), a), {});
console.log("\n" + Object.entries(counts).map(([k, v]) => `${k}: ${v}`).join(", ") + ` (of ${results.length})`);
if (process.argv.includes("--write")) {
  data.updated = today;
  writeFileSync(src, JSON.stringify(data, null, 2) + "\n");
  console.log("brokers.json updated; now run node scripts/build-csv.mjs");
}
