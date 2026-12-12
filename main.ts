// Entry for make.fun bounty u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016.
// One line, at most 200 characters. The line is written verbatim
// to entry.txt in the output directory; no trailing newline, so the
// judged text is exactly the line below.
import { mkdirSync, writeFileSync } from 'node:fs';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + '/entry.txt', "It works on my machine because my machine has the one undocumented env var, the cache from March, and a timezone that politely lies to the database.");

// 148 characters. Written as a single literal so the output
// is byte-for-byte deterministic across runs.
