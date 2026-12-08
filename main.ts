// Daily Solana research formula — a make.fun entry written in Node 22
// with only the standard library. Running it writes the daily routine
// (a 598-character formula) to entry.txt under /output, plus a small
// JSON summary with the character count and the six workflow steps.
// Set MAKEFUN_OUTPUT_DIR to test it outside the grader:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import * as fs from 'node:fs';
import * as path from 'node:path';

const DAILY_FORMULA =
  'DAILY 06:00 UTC: 1) PULL Helius RPC accounts, Birdeye price/volume top-50 SOL pairs, Pyth SOL/USD, Santiment social volume. 2) SCORE each token: 24h volume +150%, new holders +5%, dev sold <10% supply, liquidity >$100k locked. 3) FILTER noise: drop tokens with <3 signals or wash score >0.6. 4) ALERT Telegram only score >=7/10, max 3/day, dedupe mint+24h in SQLite, quiet 00:00-06:00 UTC batched at 06:00. 5) LOG alerts+outcomes to Postgres; weekly prune rules <40% hit rate. FAILSAFE: RPC 429 backoff 60s x3 then QuickNode fallback; missing data skips token, never alerts; keys in env, no trades.';

const STEPS = ['PULL', 'SCORE', 'FILTER', 'ALERT', 'LOG', 'FAILSAFE'];

function checkFormula(text) {
  if (text.length < 1 || text.length > 600 || text.trim().length === 0) {
    throw new Error('Formula must be 1-600 characters, got ' + text.length);
  }
  const absent = STEPS.filter((step) => text.indexOf(step) === -1);
  if (absent.length > 0) {
    throw new Error('Formula is missing steps: ' + absent.join(', '));
  }
}

function main() {
  checkFormula(DAILY_FORMULA);
  const dir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'entry.txt'), DAILY_FORMULA, 'utf8');
  fs.writeFileSync(
    path.join(dir, 'entry.json'),
    JSON.stringify({ chars: DAILY_FORMULA.length, steps: STEPS }, null, 2),
    'utf8',
  );
  console.log('Formula written (' + DAILY_FORMULA.length + ' chars) to ' + path.join(dir, 'entry.txt'));
  console.log('All steps present: ' + STEPS.join(', '));
}

main();
