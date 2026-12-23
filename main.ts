// Boost make.fun's newest posts on X — entry program (Node 22, standard library only).
// The entry itself is the X posts named in POSTS.json; this program validates that file
// and writes a small summary to /output so the run is reproducible offline.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const raw = readFileSync(join(here, 'POSTS.json'), 'utf8');
const data: unknown = JSON.parse(raw);
const posts: unknown =
  data !== null && typeof data === 'object' ? (data as { posts?: unknown }).posts : undefined;

if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  throw new Error('POSTS.json must name 1 to 4 posts');
}
const pattern = /^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/\d+$/;
for (const post of posts) {
  if (typeof post !== 'string' || !pattern.test(post)) {
    throw new Error(`not an X post address: ${String(post)}`);
  }
}
if (new Set(posts).size !== posts.length) {
  throw new Error('POSTS.json names the same post twice');
}

mkdirSync(out, { recursive: true });
writeFileSync(
  join(out, 'posts-summary.json'),
  JSON.stringify({ bounty: 'boost-x-daily-20261222-2000', posts }, null, 2) + '\n',
);
console.log(`ok: ${posts.length} post(s) named in POSTS.json`);
