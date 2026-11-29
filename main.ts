// Entry for a make.fun boost-posts bounty (Node 22, standard library only).
//
// The entry itself is the four X posts: each one quotes or directly replies to a
// different one of make.fun's newest posts on x.com/makefunai, all from the same
// public account, with make.fun (or @makefunai) and the play code in its own
// words. POSTS.json at this repository's root names those four posts, and this
// program hands that list to the gate: it reads POSTS.json, checks every address
// in it is a well-formed X post link (and that the list holds one to four
// distinct addresses), and writes the list out unchanged.
//
// How the grader runs it:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Outside the grader's container the two environment variables stand in for
// /bot and /output. The program takes no network, no clock, and reads no file
// outside the repository. It prints nothing on success; on any problem it
// explains the problem on stderr and exits 1.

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

// Stop the run with a clear complaint. Everything that reaches here is a
// broken entry, so the exit code is 1 and the message goes to stderr.
function complain(problem: string): never {
  console.error(`boost-x-daily entry refused: ${problem}`);
  process.exit(1);
}

// Read the list file as text. A missing or unreadable file is a broken entry.
function readListFile(): string {
  const listPath = join(botRoot, 'POSTS.json');
  try {
    return readFileSync(listPath, 'utf8');
  } catch (err) {
    complain(`cannot read POSTS.json in ${botRoot}: ${(err as Error).message}`);
  }
}

// Turn the file's text into JSON. Text that is not JSON is a broken entry.
function parseListFile(text: string): unknown {
  try {
    return JSON.parse(text);
  } catch (err) {
    complain(`POSTS.json is not valid JSON: ${(err as Error).message}`);
  }
}

// Check one address of the list: it must be a string shaped like an X post
// link. The position is counted from 1 so the complaint points at the entry.
function checkOneLink(link: unknown, position: number): string {
  if (typeof link !== 'string' || !POST_LINK.test(link)) {
    complain(
      `post ${position} is not an X post address ` +
        `(expected https://x.com/<handle>/status/<digits>): ${JSON.stringify(link)}`,
    );
  }
  return link;
}

// Check the whole parsed list: an object with a "posts" array holding one to
// four distinct addresses. Anything else is a broken entry.
function checkList(data: unknown): string[] {
  if (data === null || typeof data !== 'object' || Array.isArray(data)) {
    complain('POSTS.json must be an object with a "posts" array');
  }
  const posts = (data as { posts?: unknown }).posts;
  if (!Array.isArray(posts)) {
    complain('POSTS.json must hold a "posts" array');
  }
  if (posts.length < 1 || posts.length > 4) {
    complain(`"posts" must name 1 to 4 posts, not ${posts.length}`);
  }
  const checked = posts.map((link, i) => checkOneLink(link, i + 1));
  const seen = new Set<string>();
  for (const link of checked) {
    if (seen.has(link)) {
      complain(`post address listed twice: ${link}`);
    }
    seen.add(link);
  }
  return checked;
}

// The run itself: read the list, check it, and hand the checked list on to
// the gate. The file is written out exactly as it was read, so the gate sees
// the same bytes the repository holds.
const listText = readListFile();
const parsed = parseListFile(listText);
const links = checkList(parsed);
mkdirSync(outRoot, { recursive: true });
try {
  writeFileSync(join(outRoot, 'POSTS.json'), listText, 'utf8');
} catch (err) {
  complain(`cannot write POSTS.json to ${outRoot}: ${(err as Error).message}`);
}

// Keep the checked list in view for a reader of this file: the gate reads the
// written file, and the count below is only a reminder of what was handed on.
void links;
