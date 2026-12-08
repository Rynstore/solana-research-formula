// Daily Solana Research Formula — make.fun entry (Node 22, standard library only).
// Program writes a practical AI workflow formula for automating daily Solana
// market research and alerting to /output/entry.txt.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const FORMULA = "DAILY 06:00 UTC: 1) PULL Helius RPC accounts, Birdeye price/volume top-50 SOL pairs, Pyth SOL/USD, Santiment social volume. 2) SCORE each token: 24h volume +150%, new holders +5%, dev sold <10% supply, liquidity >$100k locked. 3) FILTER noise: drop tokens with <3 signals or wash score >0.6. 4) ALERT Telegram only score >=7/10, max 3/day, dedupe mint+24h in SQLite, quiet 00:00-06:00 UTC batched at 06:00. 5) LOG alerts+outcomes to Postgres; weekly prune rules <40% hit rate. FAILSAFE: RPC 429 backoff 60s x3 then QuickNode fallback; missing data skips token, never alerts; keys in env, no trades.";

// Gate check (matches the competition rules): 1-600 characters, not only whitespace.
if (FORMULA.length < 1 || FORMULA.length > 600 || FORMULA.trim().length === 0) {
  throw new Error(`Formula must be 1-600 characters, got ${FORMULA.length} chars.`);
}
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), FORMULA, 'utf8');
console.log(`Wrote ${FORMULA.length}-character formula to ${join(out, 'entry.txt')}`);
console.log('Gate: ' + FORMULA.length + ' chars, within the 1-600 limit.');
