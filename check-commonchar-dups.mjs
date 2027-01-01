#!/usr/bin/env node
// 우리말샘 OpenDict API 고속 복수 정답 탐지기 (앵커 단어 부분 검색 방식)
// 120음절 무작위 대입 대신, 3글자 앵커 단어(예: □관문, 음□회) 1건만 부분 검색해 후보 1~10글자만 대조합니다.
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";
import { createOpenDictClient, loadLocalEnv } from "./opendict-client.mjs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ARCHIVE_PATH = path.join(__dirname, "puzzle-archive.js");

loadLocalEnv();
const API_KEY = process.env.OPENDICT_API_KEY || "";

function loadArchive() {
  const ctx = { window: {} };
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(ARCHIVE_PATH, "utf-8"), ctx);
  return ctx.window.PUZZLE_ARCHIVE || [];
}

async function fetchAnchorCandidates(pattern) {
  const blankIdx = pattern.indexOf("□");
  const targetLen = pattern.length;
  const before = pattern.slice(0, blankIdx);
  const after = pattern.slice(blankIdx + 1);

  let method = "include";
  let q = "";
  if (before && !after) {
    method = "start";
    q = before;
  } else if (!before && after) {
    method = "end";
    q = after;
  } else {
    q = before.length >= after.length ? before : after;
  }

  const url =
    `https://opendict.korean.go.kr/api/search?key=${encodeURIComponent(API_KEY)}` +
    `&q=${encodeURIComponent(q)}&req_type=json&advanced=y&method=${method}&type1=word&num=100`;

  const res = await fetch(url);
  const data = await res.json();
  const items = Array.isArray(data?.channel?.item)
    ? data.channel.item
    : data?.channel?.item
    ? [data.channel.item]
    : [];

  const chars = new Set();
  for (const it of items) {
    const clean = String(it.word || "").replace(/[-^ ]/g, "").normalize("NFC");
    if (clean.length !== targetLen) continue;
    if (before && !clean.startsWith(before)) continue;
    if (after && !clean.endsWith(after)) continue;
    const cand = clean[blankIdx];
    if (cand && /^[가-힣]$/.test(cand)) chars.add(cand);
  }
  return [...chars];
}

async function main() {
  const client = createOpenDictClient();
  if (!client.hasKey) {
    console.error("OPENDICT_API_KEY가 로컬 .env에 없습니다.");
    process.exit(1);
  }

  const archive = loadArchive();
  const uniqueRounds = new Map();
  for (const p of archive) {
    for (const r of p.minigames.commonChar.rounds) {
      const k = `${r.common}|${r.words.join(",")}`;
      if (!uniqueRounds.has(k)) uniqueRounds.set(k, { common: r.common, words: r.words, puzzles: [] });
      uniqueRounds.get(k).puzzles.push(p.id);
    }
  }

  const ambiguous = [];
  let anchorCalls = 0;

  for (const round of uniqueRounds.values()) {
    // 가장 긴 단어(3글자 앵커) 우선 선택
    const anchor = round.words.slice().sort((a, b) => b.length - a.length)[0];
    const others = round.words.filter((w) => w !== anchor);

    anchorCalls++;
    const candidates = await fetchAnchorCandidates(anchor);
    const alts = [];

    for (const ch of candidates) {
      if (ch === round.common) continue;
      let allExist = true;
      for (const pat of others) {
        const w = pat.replaceAll("□", ch);
        const s = await client.searchExact(w);
        if (!s || s.total === 0) {
          allExist = false;
          break;
        }
      }
      if (allExist) {
        alts.push({ ch, filled: round.words.map((p) => p.replaceAll("□", ch)) });
      }
    }

    if (alts.length > 0) {
      ambiguous.push({ ...round, anchor, candCount: candidates.length, alts });
    }
  }

  client.saveCache();
  console.log(
    `[완료] 공통 글자 고유 라운드 ${uniqueRounds.size}개 고속 검사 완료 ` +
      `(앵커 검색 ${anchorCalls}회 + 정밀 확인 ${client.getApiCalls()}회)`
  );
  if (ambiguous.length === 0) {
    console.log("  ✅ 복수 정답 없음!");
  } else {
    console.log(`  ⚠️ 복수 정답 의심 ${ambiguous.length}건:`);
    for (const a of ambiguous) {
      const altText = a.alts.map((x) => `"${x.ch}"(${x.filled.join("/")})`).join(", ");
      console.log(`    · 정답 "${a.common}" [${a.words.join(", ")}] → 대체 가능: ${altText}`);
    }
  }
}

main();
