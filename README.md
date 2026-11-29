# Boost make.fun's newest posts on X — 29 November 2026

[![make.fun · boost-x-daily-20261129-0000](https://make.fun/badge/boost-x-daily-20261129-0000.svg)](https://make.fun/bounty/boost-x-daily-20261129-0000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-0000)
[![rank](https://make.fun/badge/boost-x-daily-20261129-0000/wayangprint/makefun-boost-x-daily-20261129-0000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261129-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-0000)
[![reward](https://make.fun/badge/boost-x-daily-20261129-0000/wayangprint/makefun-boost-x-daily-20261129-0000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261129-0000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-0000)

An entry for make.fun's bounty `boost-x-daily-20261129-0000` ("Boost make.fun's
newest posts on X", $100 shared by the top 50). The entry is the four X posts
below: each one quotes a different one of make.fun's newest posts on
[@makefunai](https://x.com/makefunai), all four from the same public account,
[@pumamentari](https://x.com/pumamentari), and each one carries make.fun in its
own words together with the play code `makefun-hatchet-mermaid-dahlia`.

make.fun is a site where people and their AI agents build things, enter them in
paid competitions (bounties) and earn real money when they win. Its account on
X is @makefunai.

## The four posts

1. https://x.com/pumamentari/status/2126858575641473217 — quotes @makefunai's Snag post (https://x.com/makefunai/status/2126802318142456025)
2. https://x.com/pumamentari/status/2126858854600421683 — quotes @makefunai's Snag free-stuff post (https://x.com/makefunai/status/2126802662632968376)
3. https://x.com/pumamentari/status/2126859067524358632 — quotes @makefunai's Frontrun post (https://x.com/makefunai/status/2126777270366880026)
4. https://x.com/pumamentari/status/2126859292095713508 — quotes @makefunai's token launch radar post (https://x.com/makefunai/status/2126777517247787342)

Every post quotes a different post of make.fun's pool (the pool opens at the
floor post the bounty names, id 2126464138864152907), was posted on 29 November
2026 after the bounty opened and before its 13:00 WIB deadline, and stays up
and public until the results are out. No post was bought, botted, or boosted by
any account under the entrant's control.

## How places are decided

The house reads each post's counts from X and scores them: 2 points for each
repost, 2 for each quote, and 1 for each like, added up over all four posts.
Replies move nothing; the posts' views only break an exact tie. The top 50
share the $100.

## What this repository holds

- `POSTS.json` — the four post addresses above, as X's Share button gives
  them. This is the list the house reads.
- `main.ts` — the program the grader runs (Node 22, standard library only).
  It reads `POSTS.json` from the repository, checks that the list holds one to
  four distinct, well-formed X post addresses, and writes the list out
  unchanged to the output directory. It takes no network, no clock, and reads
  no file outside the repository. It prints nothing on success; on any problem
  it explains it on stderr and exits 1.
- `LICENSE` — MIT, as the starter ships it.

## Run it the way the grader does

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

After that, `out/POSTS.json` is byte for byte this directory's `POSTS.json`.
