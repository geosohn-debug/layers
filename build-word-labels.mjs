#!/usr/bin/env node
// groups-pool.json -> word-labels.json (단어 단위 다중 분류 역인덱스)
// 각 단어가 어떤 그룹의 정답(groups), 진짜 중복정답(trueConflictGroups), 미끼(decoyGroups)에 속하는지 한눈에 집계합니다.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const POOL_PATH = path.join(__dirname, "groups-pool.json");
const OUT_PATH = path.join(__dirname, "word-labels.json");

function ensure(map, word) {
  if (!map.has(word)) {
    map.set(word, {
      groups: new Set(),
      backupGroups: new Set(),
      trueConflictGroups: new Set(),
      decoyGroups: new Set(),
      tags: new Set()
    });
  }
  return map.get(word);
}

function main() {
  const pool = JSON.parse(fs.readFileSync(POOL_PATH, "utf-8"));
  const map = new Map();

  for (const g of pool.groups) {
    const gTags = g.tags || [];
    for (const w of g.words || []) {
      const e = ensure(map, w);
      e.groups.add(g.id);
      gTags.forEach((t) => e.tags.add(t));
    }
    for (const w of g.backupWords || []) {
      const e = ensure(map, w);
      e.backupGroups.add(g.id);
      gTags.forEach((t) => e.tags.add(t));
    }
    for (const w of g.trueConflictWords || []) {
      const e = ensure(map, w);
      e.trueConflictGroups.add(g.id);
      gTags.forEach((t) => e.tags.add(t));
    }
    for (const w of g.decoyCandidates || []) {
      const e = ensure(map, w);
      e.decoyGroups.add(g.id);
    }
  }

  // 기존 수동 메모(extraTags) 보존
  let existingWords = {};
  if (fs.existsSync(OUT_PATH)) {
    try {
      const prev = JSON.parse(fs.readFileSync(OUT_PATH, "utf-8"));
      existingWords = prev.words || {};
    } catch (_) {
      existingWords = {};
    }
  }

  const wordsObj = {};
  const multiLabelWords = [];

  for (const word of [...map.keys()].sort((a, b) => a.localeCompare(b, "ko"))) {
    const e = map.get(word);
    const prev = existingWords[word] || {};
    const extraTags = Array.isArray(prev.extraTags) ? prev.extraTags : [];
    const allTags = [...new Set([...e.tags, ...extraTags])].sort((a, b) => a.localeCompare(b, "ko"));
    const allRefs = new Set([...e.groups, ...e.backupGroups, ...e.trueConflictGroups]);

    wordsObj[word] = {
      groups: [...e.groups].sort(),
      backupGroups: [...e.backupGroups].sort(),
      trueConflictGroups: [...e.trueConflictGroups].sort(),
      decoyGroups: [...e.decoyGroups].sort(),
      tags: allTags,
      ...(extraTags.length > 0 ? { extraTags } : {})
    };

    if (allRefs.size >= 2) {
      multiLabelWords.push({ word, count: allRefs.size, groups: [...allRefs].sort() });
    }
  }

  multiLabelWords.sort((a, b) => b.count - a.count || a.word.localeCompare(b.word, "ko"));

  const output = {
    version: "1.0.0",
    generatedAt: new Date().toISOString(),
    note: "groups-pool.json 기반 단어 단위 다중 분류 역인덱스. 수동으로 extraTags를 추가해 의미를 보강할 수 있으며, build-word-labels.mjs 재실행 시 extraTags는 보존됩니다.",
    stats: {
      totalWords: Object.keys(wordsObj).length,
      multiLabelCount: multiLabelWords.length
    },
    topMultiLabel: multiLabelWords.slice(0, 25),
    words: wordsObj
  };

  fs.writeFileSync(OUT_PATH, JSON.stringify(output, null, 2), "utf-8");
  console.log(`[완료] 단어 라벨 역인덱스 생성 → ${OUT_PATH}`);
  console.log(`  - 전체 단어: ${output.stats.totalWords}개 | 2개 이상 그룹 연관 단어: ${output.stats.multiLabelCount}개`);
  console.log("  - 상위 다중 소속 단어:");
  multiLabelWords.slice(0, 10).forEach((m) => {
    console.log(`    · ${m.word} (${m.count}개 그룹): ${m.groups.join(", ")}`);
  });
}

main();
