// 우리말샘 OpenDict API 공용 클라이언트 (로컬 .env + 디스크 캐시 .opendict-cache.json)
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ENV_PATH = path.join(__dirname, ".env");
const CACHE_PATH = path.join(__dirname, ".opendict-cache.json");

export function loadLocalEnv() {
  if (!fs.existsSync(ENV_PATH)) return;
  const lines = fs.readFileSync(ENV_PATH, "utf-8").split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    const k = trimmed.slice(0, eq).trim();
    const v = trimmed.slice(eq + 1).trim();
    if (k && !process.env[k]) process.env[k] = v;
  }
}

export function createOpenDictClient() {
  loadLocalEnv();
  const apiKey = process.env.OPENDICT_API_KEY || "";
  let cache = {};
  if (fs.existsSync(CACHE_PATH)) {
    try {
      cache = JSON.parse(fs.readFileSync(CACHE_PATH, "utf-8"));
    } catch (_) {
      cache = {};
    }
  }
  let dirty = false;
  let apiCalls = 0;

  function saveCache() {
    if (!dirty) return;
    fs.writeFileSync(CACHE_PATH, JSON.stringify(cache), "utf-8");
    dirty = false;
  }

  async function searchExact(word) {
    const key = `s:${word}`;
    if (key in cache) return cache[key];
    if (!apiKey) return null;

    const url =
      `https://opendict.korean.go.kr/api/search?key=${encodeURIComponent(apiKey)}` +
      `&q=${encodeURIComponent(word)}&req_type=json&advanced=y&method=exact&type1=word&num=10`;
    apiCalls++;
    const res = await fetch(url);
    const data = await res.json();
    const items = Array.isArray(data?.channel?.item)
      ? data.channel.item
      : data?.channel?.item
      ? [data.channel.item]
      : [];
    const total = Number(data?.channel?.total || 0);
    const compact = {
      total,
      items: items.slice(0, 3).map((it) => ({
        word: it.word,
        pos: it.sense?.[0]?.pos || it.pos || "",
        definition: it.sense?.[0]?.definition || "",
        target_code: it.sense?.[0]?.target_code || it.target_code || null
      }))
    };
    cache[key] = compact;
    dirty = true;
    return compact;
  }

  async function viewExample(targetCode) {
    const key = `v:${targetCode}`;
    if (key in cache) return cache[key];
    if (!apiKey || !targetCode) return null;

    const url =
      `https://opendict.korean.go.kr/api/view?key=${encodeURIComponent(apiKey)}` +
      `&method=target_code&q=${encodeURIComponent(targetCode)}&req_type=json`;
    apiCalls++;
    const res = await fetch(url);
    const data = await res.json();
    const sense = data?.channel?.item?.senseInfo;
    const exList = Array.isArray(sense?.example_info)
      ? sense.example_info
      : sense?.example_info
      ? [sense.example_info]
      : [];
    const compact = {
      definition: sense?.definition || "",
      examples: exList.map((x) => x?.example).filter(Boolean).slice(0, 5)
    };
    cache[key] = compact;
    dirty = true;
    return compact;
  }

  return {
    hasKey: Boolean(apiKey),
    searchExact,
    viewExample,
    saveCache,
    getApiCalls: () => apiCalls
  };
}
