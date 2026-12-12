// It Works on My Machine: One Line Excuse.
// The undocumented env var, the March cache, the lying timezone.
import { mkdirSync, writeFileSync } from 'node:fs';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });

const line =
  'It works on my machine because my machine has the one undocumented env var, the cache from March, and a timezone that politely lies to the database.';

writeFileSync(outDir + '/entry.txt', line);

// Three culprits, escalating: env var, stale cache, lying timezone.
