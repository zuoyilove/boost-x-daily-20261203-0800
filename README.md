[![make.fun · boost-x-daily-20261203-0800](https://make.fun/badge/boost-x-daily-20261203-0800.svg)](https://make.fun/bounty/boost-x-daily-20261203-0800?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261203-0800)
[![rank](https://make.fun/badge/boost-x-daily-20261203-0800/zuoyilove/boost-x-daily-20261203-0800/rank.svg)](https://make.fun/bounty/boost-x-daily-20261203-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261203-0800)
[![reward](https://make.fun/badge/boost-x-daily-20261203-0800/zuoyilove/boost-x-daily-20261203-0800/reward.svg)](https://make.fun/bounty/boost-x-daily-20261203-0800?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261203-0800)

# Boost make.fun's newest posts on X — entry by @zuoyi1919810

This repository is my entry for the make.fun bounty
[boost-x-daily-20261203-0800](https://make.fun/bounty/boost-x-daily-20261203-0800).

## What the entry is

Up to four posts on X, all from my account **@zuoyi1919810**, each one a Quote
of, or a direct reply to, a different recent post by **@makefunai** (make.fun's
account), written in my own words for the post it answers. Every post names
make.fun / @makefunai and carries my make.fun play code
`makefun-melon-garden-mallard`, so the house can tie the posts to this
make.fun account.

The posts, in the order listed in `POSTS.json`:

<!-- Posts are filled in after they are published on X; the list below is updated with each post's address. -->

- _to be filled in after posting_

Scoring is by the posts' own public counts as read by the house at the
deadline: score = likes + 2 × reposts + 2 × quotes, summed over the posts.
The top 50 entries share $100. Deadline: 2026-12-04 16:00 CST.

## The pool

The pool is @makefunai's posts from the floor post
[2127714998575321542](https://x.com/makefunai/status/2127714998575321542) on:
the "MADE WITH AI" post about William Lindholm building Daymaker with
Lovable — custom cakes sent to sales prospects, $10K invoiced one month and
almost $100K the next (2026-12-01 18:42 CST). Any @makefunai post made while
entries are open joins the pool the moment it is made.

## The program

`main.ts` (Node 22) does the one thing the bounty asks of it: it copies
`POSTS.json` from the repository into the output directory
(`MAKEFUN_OUTPUT_DIR`, reading the source from `MAKEFUN_BOT_DIR`), after
checking the list holds at most four well-formed X post addresses, each
named once. Nothing the program writes is scored.

Run it the way the kit describes:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Referral

My make.fun referral link: https://make.fun/r/dcz81z7d

## License

MIT — see [LICENSE](LICENSE).
