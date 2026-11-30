// Fetches the top Slay the Spire 2 Workshop mods and writes src/data/workshop.json.
//
// Two lists: "top" (all-time unique subscribers) and "rising" (Steam's 7-day trend).
// With STEAM_API_KEY set (env or .env) it uses the official IPublishedFileService API
// and resolves author names. Without a key it reads the ranked results that the
// Workshop browse page embeds as JSON. If every source fails, the existing file is kept.

import { readFileSync, writeFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname } from "node:path";

const APP_ID = 2868840;
const COUNT = 20;
const OUT = "src/data/workshop.json";
const UA = "slaythespire.dev workshop index (https://slaythespire.dev)";

const LISTS = [
  { key: "top", queryType: 9, browse: "browsesort=totaluniquesubscribers&actualsort=totaluniquesubscribers" },
  { key: "rising", queryType: 3, days: 7, browse: "browsesort=trend&actualsort=trend&days=7" },
];

const readDotEnv = () => {
  if (!existsSync(".env")) return undefined;
  const m = readFileSync(".env", "utf8").match(/^\s*STEAM_API_KEY\s*=\s*"?([^"\r\n]+)"?/m);
  return m?.[1].trim();
};
const KEY = process.env.STEAM_API_KEY || readDotEnv();

const normalize = (f) => ({
  id: String(f.publishedfileid),
  title: f.title ?? "",
  url: `https://steamcommunity.com/sharedfiles/filedetails/?id=${f.publishedfileid}`,
  authorId: f.creator ? String(f.creator) : null,
  author: null,
  authorUrl: f.creator ? `https://steamcommunity.com/profiles/${f.creator}/myworkshopfiles/?appid=${APP_ID}` : null,
  preview: f.preview_url ?? null,
  description: (f.short_description ?? f.file_description ?? "").replace(/\s+/g, " ").trim().slice(0, 240),
  subscribers: Number(f.subscriptions ?? 0),
  lifetimeSubscribers: Number(f.lifetime_subscriptions ?? 0),
  favorites: Number(f.favorited ?? 0),
  views: Number(f.views ?? 0),
  rating: f.star_rating ?? (f.vote_data?.score != null ? Math.round(f.vote_data.score * 5) : null),
  votes: Number(f.total_votes ?? (f.vote_data ? (f.vote_data.votes_up ?? 0) + (f.vote_data.votes_down ?? 0) : 0)),
  created: Number(f.time_created ?? 0),
  updated: Number(f.time_updated ?? 0),
  tags: (f.tags ?? []).map((t) => (typeof t === "string" ? t : t.tag)).filter(Boolean),
});

async function viaApi(list) {
  const q = new URLSearchParams({
    key: KEY,
    appid: String(APP_ID),
    query_type: String(list.queryType),
    numperpage: String(COUNT),
    page: "1",
    filetype: "0",
    return_metadata: "1",
    return_tags: "1",
    return_vote_data: "1",
    return_short_description: "1",
  });
  if (list.days) q.set("days", String(list.days));
  const res = await fetch(`https://api.steampowered.com/IPublishedFileService/QueryFiles/v1/?${q}`, { headers: { "User-Agent": UA } });
  if (!res.ok) throw new Error(`QueryFiles ${res.status}`);
  const data = await res.json();
  const items = data?.response?.publishedfiledetails;
  if (!Array.isArray(items) || items.length === 0) throw new Error("QueryFiles returned no items");
  return items.map(normalize);
}

// Walk the React Query state the browse page embeds; find the array of Workshop results.
function findResults(node, depth = 0) {
  if (depth > 40 || node == null) return null;
  if (typeof node === "string") {
    if (node.length > 500 && (node[0] === "{" || node[0] === "[")) {
      try {
        return findResults(JSON.parse(node), depth + 1);
      } catch {
        return null;
      }
    }
    return null;
  }
  if (Array.isArray(node)) {
    if (node.length && node.every((x) => x && typeof x === "object" && "publishedfileid" in x && "title" in x)) return node;
    for (const x of node) {
      const r = findResults(x, depth + 1);
      if (r) return r;
    }
    return null;
  }
  if (typeof node === "object") {
    if (Array.isArray(node.results)) {
      const r = findResults(node.results, depth + 1);
      if (r) return r;
    }
    for (const v of Object.values(node)) {
      const r = findResults(v, depth + 1);
      if (r) return r;
    }
  }
  return null;
}

async function viaBrowsePage(list) {
  const url = `https://steamcommunity.com/workshop/browse/?appid=${APP_ID}&section=readytouseitems&p=1&numperpage=30&${list.browse}`;
  const res = await fetch(url, { headers: { "User-Agent": UA, "Accept-Language": "en-US,en;q=0.9" } });
  if (!res.ok) throw new Error(`browse page ${res.status}`);
  const html = await res.text();
  const blobs = [...html.matchAll(/<script[^>]*type="application\/json"[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  for (const blob of blobs) {
    let parsed;
    try {
      parsed = JSON.parse(blob);
    } catch {
      continue;
    }
    const results = findResults(parsed);
    if (results) return results.map(normalize);
  }
  throw new Error("browse page had no embedded results");
}

async function authorNames(items) {
  if (!KEY) return;
  const ids = [...new Set(items.map((i) => i.authorId).filter(Boolean))];
  for (let i = 0; i < ids.length; i += 100) {
    const q = new URLSearchParams({ key: KEY, steamids: ids.slice(i, i + 100).join(",") });
    const res = await fetch(`https://api.steampowered.com/ISteamUser/GetPlayerSummaries/v2/?${q}`, { headers: { "User-Agent": UA } });
    if (!res.ok) continue;
    const players = (await res.json())?.response?.players ?? [];
    for (const p of players) for (const it of items) if (it.authorId === p.steamid) it.author = p.personaname;
  }
}

async function fetchList(list) {
  const sources = KEY ? [["api", viaApi], ["browse", viaBrowsePage]] : [["browse", viaBrowsePage]];
  let lastErr;
  for (const [name, fn] of sources) {
    try {
      const items = (await fn(list)).slice(0, COUNT);
      console.log(`workshop: ${list.key} via ${name}, ${items.length} items`);
      return { items, source: name };
    } catch (e) {
      lastErr = e;
      console.warn(`workshop: ${list.key} via ${name} failed: ${e.message}`);
    }
  }
  throw lastErr;
}

try {
  const out = { fetchedAt: new Date().toISOString(), appId: APP_ID, source: null, top: [], rising: [] };
  for (const list of LISTS) {
    const { items, source } = await fetchList(list);
    out[list.key] = items;
    out.source = source;
  }
  await authorNames([...out.top, ...out.rising]);
  mkdirSync(dirname(OUT), { recursive: true });
  writeFileSync(OUT, JSON.stringify(out, null, 2) + "\n");
  console.log(`workshop: wrote ${OUT}`);
} catch (e) {
  if (existsSync(OUT)) {
    console.warn(`workshop: fetch failed (${e.message}); keeping existing ${OUT}`);
  } else {
    console.error(`workshop: fetch failed and no existing ${OUT}: ${e.message}`);
    process.exit(1);
  }
}
