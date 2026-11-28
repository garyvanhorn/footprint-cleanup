#!/usr/bin/env node
// Builds data/brokers.csv from skills/footprint-cleanup/brokers.json.
// `node scripts/build-csv.mjs --check` exits 1 if the CSV is out of date.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const src = join(root, "skills/footprint-cleanup/brokers.json");
const out = join(root, "data/brokers.csv");

const { brokers } = JSON.parse(readFileSync(src, "utf8"));
const cols = ["id", "name", "domain", "category", "parent", "priority", "opt_out_url", "method", "needs", "typical_days", "last_checked", "http_status", "notes"];
const esc = (v) => {
  const s = v == null ? "" : String(v);
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

const ids = new Set();
for (const b of brokers) {
  if (ids.has(b.id)) throw new Error(`duplicate id: ${b.id}`);
  ids.add(b.id);
  const host = new URL(b.opt_out_url).hostname;
  if (!(host === b.domain || host.endsWith("." + b.domain))) throw new Error(`${b.id}: opt_out_url host ${host} is not on ${b.domain}`);
}

const lines = [cols.join(",")];
for (const b of brokers) {
  const row = { ...b, needs: b.needs.join(";"), last_checked: b.check?.last_checked, http_status: b.check?.http_status };
  lines.push(cols.map((c) => esc(row[c])).join(","));
}
const csv = lines.join("\n") + "\n";

if (process.argv.includes("--check")) {
  const cur = existsSync(out) ? readFileSync(out, "utf8") : "";
  if (cur !== csv) {
    console.error("data/brokers.csv is out of date. Run: node scripts/build-csv.mjs");
    process.exit(1);
  }
  console.log(`brokers.csv up to date (${brokers.length} brokers)`);
} else {
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, csv);
  console.log(`wrote data/brokers.csv (${brokers.length} brokers)`);
}
