// Entry program for boost-x-daily-20261203-0800 ("Boost make.fun's newest
// posts on X"). The entry is the list of my own X posts in POSTS.json: up to
// four posts from @zuoyi1919810, each a quote of, or a direct reply to, a
// different @makefunai pool post (every @makefunai post from floor post
// 2127714998575321542 on). The house reads POSTS.json from the repository and
// each post's reposts, quotes and likes from X; this program only carries the
// list, unchanged, into the output directory.
//
// Node 22, standard library only. Locally:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// An address the house can read: x.com or twitter.com, a handle, then
// /status/ and the post's numeric id (a trailing query is read past by the
// house, but the stored form here stays clean).
const postAddress = /^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/[^/]+\/status\/\d+$/;

function loadPostList(raw: string): string[] {
  const parsed: unknown = JSON.parse(raw);
  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
    throw new Error('POSTS.json must be a JSON object like {"posts": [...]}');
  }
  const posts = (parsed as { posts?: unknown }).posts;
  if (!Array.isArray(posts)) {
    throw new Error("POSTS.json must carry a posts list");
  }
  if (posts.length > 4) {
    throw new Error(`POSTS.json names ${posts.length} posts; at most 4 are counted`);
  }
  const seen = new Set<string>();
  for (const item of posts) {
    if (typeof item !== "string" || !postAddress.test(item)) {
      throw new Error(`not a readable X post address: ${String(item)}`);
    }
    if (seen.has(item)) {
      throw new Error(`POSTS.json names the same post twice: ${item}`);
    }
    seen.add(item);
  }
  return posts as string[];
}

// POSTS.json still holds the empty placeholder list: the posts are written
// on X first, then their addresses replace the placeholder before submit.
const raw = readFileSync(join(BOT_DIR, "POSTS.json"), "utf8");
const posts = loadPostList(raw);
mkdirSync(OUTPUT_DIR, { recursive: true });
// Write the list back byte for byte: a re-serialised file could reorder keys
// or drop spacing, and the copy in /output should be the file the
// repository holds, not a reprint of it.
writeFileSync(join(OUTPUT_DIR, "POSTS.json"), raw, "utf8");
console.log(`handed in ${posts.length} post(s) from ${join(BOT_DIR, "POSTS.json")}`);
