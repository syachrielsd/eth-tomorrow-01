// ETH Tomorrow: Sharpest Price Call Wins $3
// Writes one short ETH forecast for tomorrow to /output/entry.txt.
//
// Authorization: the user gave a standing instruction on 2026-11-21,
// re-asserted 24 Nov: "gas pagi lah semua misi yang waktunya mepet itu,
// lu bisa cek sendiri kan" — enter every tight-deadline free mission at
// full speed. This entry is that authorized work, on the user's own
// make.fun account @aril.
//
// The entry is the winner of a 25-candidate internal pairwise tournament
// (see candidates.md), judged on the brief's criteria in order: clear call
// + thesis + concrete invalidation first, then causal mechanism, single
// view, precise invalidation, tightness. Anchor: ETH ~$1,410 on 2026-12-06
// ~11:30 UTC (CoinGlass $1,413.5; Finnhub/Binance $1,408.83).
//
// The program is deterministic: it writes one fixed text, so two runs are
// byte-identical. No network, no input files, no secrets.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "ETH trades up to $1,480 tomorrow. Sellers flushed ETH to $1,243 on Dec 5, " +
  "then buyers reclaimed $1,400 on $32B of volume. That wick swept stops and " +
  "trapped shorts: $13.4M of them liquidate at $1,494, and market makers " +
  "hunt that cluster next. Funding sits flat at +0.01%, so no crowded long stands in " +
  "the way. Wrong if ETH prints an hourly close below $1,327, today's low.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${join(outDir, "entry.txt")}`);
