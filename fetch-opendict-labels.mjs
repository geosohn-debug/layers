#!/usr/bin/env node
// 우리말샘 OpenDict API로 각 단어가 접두/접미 테마에 속하는지 자동 판별해 word-labels.json에 라벨링합니다.
// 예: "장난" -> "말장난" 실존 확인 -> trueConflictGroups에 "void_11" 자동 추가 + extraTags 기록
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";
import { createOpenDictClient } from "./opendict-client.mjs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const POOL_PATH = path.join(__dirname, "groups-pool.json");
const LABELS_PATH = path.join(__dirname, "word-labels.json");
const ARCHIVE_PATH = path.join(__dirname, "puzzle-archive.js");

const AFFIX_RULES = [
  { groupId: "void_01", kind: "prefix", affix: "불", tag: "앞에 '불'" },
  { groupId: "void_02", kind: "prefix", affix: "물", tag: "앞에 '물'" },
  { groupId: "void_03", kind: "prefix", affix: "눈", tag: "앞에 '눈'" },
  { groupId: "void_04", kind: "prefix", affix: "밤", tag: "앞에 '밤'" },
  { groupId: "void_09", kind: "prefix", affix: "개", tag: "앞에 '개'" },
  { groupId: "void_11", kind: "prefix", affix: "말", tag: "앞에 '말'" },
  { groupId: "surf_05", kind: "prefix", affix: "손", tag: "앞에 '손'" },
  { groupId: "void_05", kind: "suffix", affix: "원", tag: "뒤에 '원'" },
  { groupId: "surf_02", kind: "suffix", affix: "사", tag: "뒤에 '사'" },
  { groupId: "surf_03", kind: "suffix", affix: "장", tag: "뒤에 '장'" },
  { groupId: "surf_04", kind: "suffix", affix: "관", tag: "뒤에 '관'" },
  { groupId: "surf_10", kind: "suffix", affix: "실", tag: "뒤에 '실'" },
  { groupId: "surf_09", kind: "suffix", affix: "기", tag: "뒤에 '기'" },
  { groupId: "void_10", kind: "suffix", affix: "감", tag: "뒤에 '감'" },
  { groupId: "void_13", kind: "suffix", affix: "학", tag: "뒤에 '학'" }
];

function loadArchive() {
  const ctx = { window: {} };
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(ARCHIVE_PATH, "utf-8"), ctx);
  return ctx.window.PUZZLE_ARCHIVE || [];
}

async function main() {
  const client = createOpenDictClient();
  if (!client.hasKey) {
    console.error("OPENDICT_API_KEY가 로컬 .env에 없습니다.");
    process.exit(1);
  }

  const archive = loadArchive();
  const labels = JSON.parse(fs.readFileSync(LABELS_PATH, "utf-8"));
  const pool = JSON.parse(fs.readFileSync(POOL_PATH, "utf-8"));
  const affixGroupIds = new Set(AFFIX_RULES.map((r) => r.groupId));

  // 실제 현재 출제 중인 30개 퍼즐에서 접두/접미 그룹과 같은 보드에 등장하는 단어 쌍만 정밀 스캔 (효율적·정확!)
  const pairsToCheck = new Map(); // `${word}|${groupId}` -> { word, rule, puzzleIds }
  for (const p of archive) {
    for (const gA of p.finalBoard.groups) {
      for (const gB of p.finalBoard.groups) {
        if (gA.groupId === gB.groupId) continue;
        if (!affixGroupIds.has(gB.groupId)) continue;
        const rule = AFFIX_RULES.find((r) => r.groupId === gB.groupId);
        if (!rule) continue;
        for (const w of gA.words) {
          if (!/^[가-힣]+$/.test(w)) continue;
          const k = `${w}|${rule.groupId}`;
          if (!pairsToCheck.has(k)) pairsToCheck.set(k, { word: w, rule, puzzleIds: [] });
          pairsToCheck.get(k).puzzleIds.push(p.id);
        }
      }
    }
  }

  const found = [];
  for (const { word, rule, puzzleIds } of pairsToCheck.values()) {
    const compound = rule.kind === "prefix" ? rule.affix + word : word + rule.affix;
    const s = await client.searchExact(compound);
    if (s && s.total > 0) {
      found.push({ word, compound, groupId: rule.groupId, tag: rule.tag, puzzleIds });
      if (!labels.words[word]) {
        labels.words[word] = {
          groups: [],
          backupGroups: [],
          trueConflictGroups: [],
          decoyGroups: [],
          tags: []
        };
      }
      const entry = labels.words[word];
      if (!entry.trueConflictGroups.includes(rule.groupId)) {
        entry.trueConflictGroups.push(rule.groupId);
        entry.trueConflictGroups.sort();
      }
      entry.extraTags = [...new Set([...(entry.extraTags || []), `${rule.tag}(${compound})`])];
      entry.tags = [...new Set([...(entry.tags || []), rule.tag])];
    }
  }

  client.saveCache();
  fs.writeFileSync(LABELS_PATH, JSON.stringify(labels, null, 2), "utf-8");

  console.log(`[완료] 복합어 자동 라벨링 검사 ${pairsToCheck.size}건 → 실제 사전 등재 충돌 ${found.length}건 발견 (API 호출 ${client.getApiCalls()}회)`);
  for (const f of found) {
    console.log(`  · "${f.word}" + ${f.tag} = "${f.compound}" (${f.groupId}) [퍼즐: ${[...new Set(f.puzzleIds)].join(", ")}]`);
  }
}

main();
