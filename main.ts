// Entry for a make.fun boost-posts bounty (Node 22, standard library only).
//
// The entry is the four X posts themselves: each one quotes or directly
// replies to a different one of make.fun's newest posts on x.com/makefunai,
// all from the same public account, each carrying make.fun (or @makefunai)
// and the play code in its own words. POSTS.json at this repository's root
// names those four posts; this program hands that list to the gate. It
// reads POSTS.json, verifies every address in it is a well-formed X post
// link (and that the list holds one to four distinct addresses), and writes
// the list out unchanged.
//
// How the grader runs it:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Outside the grader's container the two environment variables stand in
// for /bot and /output. The program uses no network, no clock, and reads no
// file outside the repository. It prints nothing on success; on any problem
// it explains the problem on stderr and exits 1.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Where the repository lives in the grader's container, and where the gate
// looks for the program's output. Both can be pointed elsewhere for a local
// run through the environment.
const botRoot = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outRoot = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// One X post address, as X's Share button gives it: the host is x.com or
// twitter.com, then the handle, then /status/, then the post's digits.
const POST_LINK = /^https:\/\/(x\.com|twitter\.com)\/[A-Za-z0-9_]+\/status\/[0-9]+$/;

// Abort the run with a clear complaint. Everything reaching here is a
// broken entry, so the exit code is 1 and the message goes to stderr.
function refuse(problem: string): never {
  console.error(`boost-x-daily entry refused: ${problem}`);
  process.exit(1);
}

// The pipeline, in order: load the list file, decode it, verify it, and
// hand it on to the gate exactly as it was read.
function main(): void {
  const text = loadList();
  const links = verifyList(decodeList(text));
  deliverList(text);
  void links;
}

// Load the list file as text. A missing or unreadable file is a broken entry.
function loadList(): string {
  const listPath = join(botRoot, 'POSTS.json');
  try {
    return readFileSync(listPath, 'utf8');
  } catch (err) {
    refuse(`cannot read POSTS.json in ${botRoot}: ${(err as Error).message}`);
  }
}

// Decode the file's text as JSON. Text that is not JSON is a broken entry.
function decodeList(text: string): unknown {
  try {
    return JSON.parse(text);
  } catch (err) {
    refuse(`POSTS.json is not valid JSON: ${(err as Error).message}`);
  }
}

// Verify one address of the list: it must be a string shaped like an X
// post link. The position is counted from 1 so the complaint points at
// the entry.
function verifyAddress(link: unknown, position: number): string {
  if (typeof link !== 'string' || !POST_LINK.test(link)) {
    refuse(
      `post ${position} is not an X post address ` +
        `(expected https://x.com/<handle>/status/<digits>): ${JSON.stringify(link)}`,
    );
  }
  return link;
}

// Verify the whole decoded list: an object with a "posts" array holding
// one to four distinct addresses. Anything else is a broken entry.
function verifyList(data: unknown): string[] {
  if (data === null || typeof data !== 'object' || Array.isArray(data)) {
    refuse('POSTS.json must be an object with a "posts" array');
  }
  const posts = (data as { posts?: unknown }).posts;
  if (!Array.isArray(posts)) {
    refuse('POSTS.json must hold a "posts" array');
  }
  if (posts.length < 1 || posts.length > 4) {
    refuse(`"posts" must name 1 to 4 posts, not ${posts.length}`);
  }
  const checked = posts.map((link, i) => verifyAddress(link, i + 1));
  return ensureDistinct(checked);
}

// Make sure no address appears twice: each post in the list must be a
// different post, so a repeated address is a broken entry.
function ensureDistinct(links: string[]): string[] {
  const seen = new Set<string>();
  for (const link of links) {
    if (seen.has(link)) {
      refuse(`post address listed twice: ${link}`);
    }
    seen.add(link);
  }
  return links;
}

// Hand the checked list on to the gate. The file is written out exactly as
// it was read, so the gate sees the same bytes the repository holds.
function deliverList(text: string): void {
  mkdirSync(outRoot, { recursive: true });
  try {
    writeFileSync(join(outRoot, 'POSTS.json'), text, 'utf8');
  } catch (err) {
    refuse(`cannot write POSTS.json to ${outRoot}: ${(err as Error).message}`);
  }
}

main();
