#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const POOL_PATH = path.join(__dirname, "groups-pool.json");
const OUT_PATH = path.join(__dirname, "generated-puzzles.json");

// CLI args
const args = Object.fromEntries(
  process.argv.slice(2).map((arg) => {
    const [k, v] = arg.replace(/^--/, "").split("=");
    return [k, v === undefined ? true : v];
  })
);
const TARGET_COUNT = Number(args.count || 10);
const MAX_GROUP_REUSE = Number(args.maxReuse || 3);
const ALLOW_BACKUP_SWAP = args.noSwap ? false : true;
const MIN_DECOY_SCORE = Number(args.minScore || 6);

// -----------------------------
// 한글 유니코드 유틸
// -----------------------------
const HANGUL_BASE = 0xac00;
const HANGUL_END = 0xd7a3;
const JUNG_LIST = [
  "ㅏ", "ㅐ", "ㅑ", "ㅒ", "ㅓ", "ㅔ", "ㅕ", "ㅖ",
  "ㅗ", "ㅘ", "ㅙ", "ㅚ", "ㅛ", "ㅜ", "ㅝ", "ㅞ",
  "ㅟ", "ㅠ", "ㅡ", "ㅢ", "ㅣ"
];

function decomposeChar(ch) {
  const code = ch.charCodeAt(0);
  if (code < HANGUL_BASE || code > HANGUL_END) return null;
  const offset = code - HANGUL_BASE;
  const cho = Math.floor(offset / (21 * 28));
  const jung = Math.floor((offset % (21 * 28)) / 28);
  const jong = offset % 28;
  return { cho, jung, jungChar: JUNG_LIST[jung], jong };
}

function isHangulWord(word) {
  return /^[가-힣]+$/.test(word);
}

function isAllVowelA(word) {
  if (!isHangulWord(word)) return false;
  return [...word].every((ch) => decomposeChar(ch)?.jungChar === "ㅏ");
}

function isTwoCharNoBatchim(word) {
  if (!isHangulWord(word) || word.length !== 2) return false;
  return [...word].every((ch) => decomposeChar(ch)?.jong === 0);
}

function hasDoubleConsonant(word) {
  const doubleCho = new Set([1, 4, 8, 10, 13]); // ㄲ, ㄸ, ㅃ, ㅆ, ㅉ
  if (!isHangulWord(word)) return false;
  return [...word].some((ch) => doubleCho.has(decomposeChar(ch)?.cho));
}

// 규칙 기반 유일성 검증 레지스트리
const RULE_VALIDATORS = {
  void_07: {
    label: "모든 글자의 모음이 'ㅏ'",
    check: isAllVowelA
  },
  void_08: {
    label: "받침이 전혀 없는 두 글자 말",
    check: isTwoCharNoBatchim
  }
};

// -----------------------------
// 단어 중복 해소 (backupWords 스왑)
// -----------------------------
function resolveUniqueWords(groups) {
  const cloned = groups.map((g) => ({
    ...g,
    words: [...g.words],
    swapped: []
  }));

  const used = new Map(); // word -> group index

  for (let i = 0; i < cloned.length; i++) {
    const g = cloned[i];
    for (let j = 0; j < g.words.length; j++) {
      const w = g.words[j];
      if (!used.has(w)) {
        used.set(w, i);
        continue;
      }

      if (!ALLOW_BACKUP_SWAP) return null;

      // 현재 그룹의 backupWords에서 교체 시도
      const backups = g.backupWords || [];
      const replacement = backups.find((bw) => !used.has(bw) && !g.words.includes(bw));
      if (!replacement) {
        return null;
      }

      // 규칙 그룹이면 교체 단어도 규칙을 만족해야 함
      const rule = RULE_VALIDATORS[g.id];
      if (rule && !rule.check(replacement)) return null;

      g.swapped.push({ from: w, to: replacement });
      g.words[j] = replacement;
      used.set(replacement, i);
    }
  }

  return cloned;
}

// -----------------------------
// 규칙 유일성 검증
// -----------------------------
function checkRuleUniqueness(groups) {
  const errors = [];
  const checks = [];

  for (let i = 0; i < groups.length; i++) {
    const g = groups[i];
    const rule = RULE_VALIDATORS[g.id];
    if (!rule) continue;

    const invalidOwn = g.words.filter((w) => !rule.check(w));
    if (invalidOwn.length > 0) {
      errors.push(`${g.id}: 그룹 내 규칙 불일치 (${invalidOwn.join(", ")})`);
      continue;
    }

    const collisions = [];
    for (let k = 0; k < groups.length; k++) {
      if (k === i) continue;
      for (const w of groups[k].words) {
        if (rule.check(w)) {
          collisions.push(`${w}(${groups[k].id})`);
        }
      }
    }

    if (collisions.length > 0) {
      errors.push(`${g.id} [${rule.label}] 유일성 실패 — 타 그룹 충돌: ${collisions.join(", ")}`);
    } else {
      checks.push(`${g.id} [${rule.label}] 통과 (타 그룹 충돌 0개)`);
    }
  }

  // 비규칙 쌍자음/모음 우연 중복 주의 플래그만 기록
  const allWords = groups.flatMap((g) => g.words);
  if (new Set(allWords).size !== 16) {
    errors.push("16개 단어 중 중복 단어가 존재합니다.");
  }

  return { ok: errors.length === 0, errors, checks };
}

// -----------------------------
// 진짜 중복 정답(trueConflictWords) 교차 검증
// -----------------------------
function checkTrueConflictWords(groups) {
  const conflicts = [];
  for (let i = 0; i < groups.length; i++) {
    for (let j = 0; j < groups.length; j++) {
      if (i === j) continue;
      const gA = groups[i];
      const gB = groups[j];
      const forbidden = new Set(gB.trueConflictWords || []);
      for (const w of gA.words) {
        if (forbidden.has(w)) {
          conflicts.push(`${w}(${gA.id} ∈ ${gB.id}의 중복정답)`);
        }
      }
    }
  }
  return { ok: conflicts.length === 0, conflicts };
}

// -----------------------------
// 미끼(Red Herring) 점수화
// -----------------------------
function scoreCombo(groups) {
  let score = 0;
  const decoyHits = [];
  const sharedTags = new Set();
  const groupHitCount = new Map(); // "A->B" -> count

  for (let i = 0; i < groups.length; i++) {
    for (let j = 0; j < groups.length; j++) {
      if (i === j) continue;
      const gA = groups[i];
      const gB = groups[j];
      const decoysB = new Set(gB.decoyCandidates || []);

      // gA의 단어가 gB의 미끼 후보로 등록되어 있는 경우
      for (const w of gA.words) {
        if (decoysB.has(w)) {
          score += 5;
          decoyHits.push({ word: w, from: gA.id, traps: gB.id });
          const key = `${gA.id}->${gB.id}`;
          groupHitCount.set(key, (groupHitCount.get(key) || 0) + 1);
        }
      }
    }
  }

  // 의미 태그 중첩 점수 (무방향 쌍)
  for (let i = 0; i < groups.length; i++) {
    for (let j = i + 1; j < groups.length; j++) {
      const tagsA = new Set(groups[i].tags || []);
      const tagsB = groups[j].tags || [];
      let pairShared = 0;
      for (const t of tagsB) {
        if (tagsA.has(t)) {
          sharedTags.add(t);
          pairShared++;
        }
      }
      // 한 쌍에서 1~2개 겹치면 좋은 간섭(+2씩), 너무 많이 겹치면 중복 위험
      if (pairShared > 0) {
        score += Math.min(pairShared, 2) * 2;
        if (pairShared >= 3) score -= 2;
      }
    }
  }

  // 백업 스왑으로 억지 해소된 경우 약한 감점 (원래 단어 우선)
  const swapCount = groups.reduce((acc, g) => acc + (g.swapped?.length || 0), 0);
  score -= swapCount * 1;

  // 다의어 태그가 있는 그룹이 많을수록 난이도 가산
  const polysemyGroups = groups.filter((g) => (g.tags || []).includes("다의어")).length;
  score += polysemyGroups * 1;

  // 중복 정답 위험 판단
  const maxDirectionalHits = Math.max(0, ...groupHitCount.values());
  const ambiguousRisk = maxDirectionalHits >= 3 || decoyHits.length >= 6;
  if (ambiguousRisk) {
    score -= 8;
  }

  // 너무 쉬운(미끼가 거의 없는) 퍼즐 감점
  if (decoyHits.length === 0) {
    score -= 6;
  }

  return {
    score,
    decoyHits,
    sharedTags: [...sharedTags],
    swapCount,
    ambiguousRisk
  };
}

// -----------------------------
// 미니게임 해금 단어(unlockWords) 1:1 매핑
// -----------------------------
const MINIGAME_SLOTS = [
  { key: "jamoMix", ok: (w) => isHangulWord(w) && w.length >= 2 && w.length <= 4 },
  { key: "chosung", ok: (w) => isHangulWord(w) && w.length >= 2 && w.length <= 4 },
  { key: "crossword", ok: (w) => isHangulWord(w) && w.length >= 2 && w.length <= 3 },
  { key: "commonChar", ok: (w) => isHangulWord(w) && w.length >= 2 && w.length <= 3 }
];

function assignUnlockWords(groups) {
  const result = {};

  function backtrack(slotIdx, usedGroupIdx) {
    if (slotIdx === MINIGAME_SLOTS.length) return true;
    const slot = MINIGAME_SLOTS[slotIdx];

    for (let gi = 0; gi < groups.length; gi++) {
      if (usedGroupIdx.has(gi)) continue;
      const candidate = groups[gi].words.find(slot.ok);
      if (!candidate) continue;

      result[slot.key] = candidate;
      usedGroupIdx.add(gi);
      if (backtrack(slotIdx + 1, usedGroupIdx)) return true;
      usedGroupIdx.delete(gi);
      delete result[slot.key];
    }
    return false;
  }

  const ok = backtrack(0, new Set());
  return ok ? result : null;
}

// -----------------------------
// 결정적 셔플 (보드 미리보기용)
// -----------------------------
function shuffleWithSeed(arr, seedStr) {
  let seed = 0;
  for (let i = 0; i < seedStr.length; i++) {
    seed = (seed * 31 + seedStr.charCodeAt(i)) >>> 0;
  }
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    const j = seed % (i + 1);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// -----------------------------
// 메인 파이프라인
// -----------------------------
function main() {
  const pool = JSON.parse(fs.readFileSync(POOL_PATH, "utf-8"));
  const activeGroups = pool.groups.filter((g) => g.reviewStatus !== "excluded");

  const byTier = {
    1: activeGroups.filter((g) => g.difficulty === 1),
    2: activeGroups.filter((g) => g.difficulty === 2),
    3: activeGroups.filter((g) => g.difficulty === 3),
    4: activeGroups.filter((g) => g.difficulty === 4)
  };

  console.log(
    `[풀 현황] 활성 그룹 총 ${activeGroups.length}개 ` +
      `(Amber ${byTier[1].length} / Moss ${byTier[2].length} / Surf ${byTier[3].length} / Void ${byTier[4].length})`
  );

  const candidates = [];
  let rejectedDuplicate = 0;
  let rejectedRule = 0;
  let rejectedConflict = 0;
  let rejectedMinigame = 0;
  let totalChecked = 0;

  for (const g1 of byTier[1]) {
    for (const g2 of byTier[2]) {
      for (const g3 of byTier[3]) {
        for (const g4 of byTier[4]) {
          totalChecked++;
          const resolved = resolveUniqueWords([g1, g2, g3, g4]);
          if (!resolved) {
            rejectedDuplicate++;
            continue;
          }

          const ruleRes = checkRuleUniqueness(resolved);
          if (!ruleRes.ok) {
            rejectedRule++;
            continue;
          }

          const conflictRes = checkTrueConflictWords(resolved);
          if (!conflictRes.ok) {
            rejectedConflict++;
            continue;
          }

          const unlockWords = assignUnlockWords(resolved);
          if (!unlockWords) {
            rejectedMinigame++;
            continue;
          }

          const scored = scoreCombo(resolved);
          if (scored.score < MIN_DECOY_SCORE) continue;
          if (scored.ambiguousRisk) continue;

          candidates.push({
            idKey: `${g1.id}+${g2.id}+${g3.id}+${g4.id}`,
            score: scored.score,
            decoyHits: scored.decoyHits,
            sharedTags: scored.sharedTags,
            swapCount: scored.swapCount,
            ambiguousRisk: scored.ambiguousRisk,
            ruleChecks: ruleRes.checks,
            unlockWords,
            groups: resolved.map((g) => ({
              groupId: g.id,
              difficulty: g.difficulty,
              color: g.color,
              type: g.type,
              theme: g.theme,
              words: g.words,
              swapped: g.swapped
            }))
          });
        }
      }
    }
  }

  candidates.sort((a, b) => b.score - a.score);

  console.log(
    `[조합 통계] 전체 ${totalChecked}조합 탐색 → ` +
      `중복 탈락 ${rejectedDuplicate}, 규칙 충돌 탈락 ${rejectedRule}, 중복정답 탈락 ${rejectedConflict}, 미니게임 매핑 실패 ${rejectedMinigame}, ` +
      `기준(score≥${MIN_DECOY_SCORE}) 통과 ${candidates.length}개`
  );

  // 그룹 재사용 횟수 제한으로 다양성 있게 상위 N세트 선택
  const selected = [];
  const usageCount = new Map();

  for (const c of candidates) {
    if (selected.length >= TARGET_COUNT) break;
    const canUse = c.groups.every((g) => (usageCount.get(g.groupId) || 0) < MAX_GROUP_REUSE);
    if (!canUse) continue;

    for (const g of c.groups) {
      usageCount.set(g.groupId, (usageCount.get(g.groupId) || 0) + 1);
    }

    const idx = selected.length + 1;
    const allWords = c.groups.flatMap((g) => g.words);
    selected.push({
      id: `gen_${String(idx).padStart(3, "0")}`,
      maxMistakes: 3,
      score: c.score,
      decoyHits: c.decoyHits,
      sharedTags: c.sharedTags,
      swapCount: c.swapCount,
      ruleChecks: c.ruleChecks,
      unlockWords: c.unlockWords,
      shuffledBoard: shuffleWithSeed(allWords, c.idKey),
      groups: c.groups
    });
  }

  const output = {
    generatedAt: new Date().toISOString(),
    config: {
      targetCount: TARGET_COUNT,
      maxGroupReuse: MAX_GROUP_REUSE,
      allowBackupSwap: ALLOW_BACKUP_SWAP,
      minDecoyScore: MIN_DECOY_SCORE
    },
    stats: {
      totalChecked,
      rejectedDuplicate,
      rejectedRule,
      rejectedConflict,
      rejectedMinigame,
      qualifiedCandidates: candidates.length,
      selectedCount: selected.length
    },
    puzzles: selected
  };

  fs.writeFileSync(OUT_PATH, JSON.stringify(output, null, 2), "utf-8");

  console.log(`\n[완료] 상위 ${selected.length}개 퍼즐 저장 → ${OUT_PATH}\n`);
  for (const p of selected.slice(0, 5)) {
    const decoyText =
      p.decoyHits.map((d) => `${d.word}(${d.from}→${d.traps})`).join(", ") || "없음";
    console.log(`• ${p.id} | 점수: ${p.score} | 미끼: ${decoyText}`);
    for (const g of p.groups) {
      const swapInfo =
        g.swapped && g.swapped.length > 0
          ? ` [스왑: ${g.swapped.map((s) => `${s.from}→${s.to}`).join(",")}]`
          : "";
      console.log(`   - [${g.color.toUpperCase()}] ${g.groupId} (${g.theme}): ${g.words.join(", ")}${swapInfo}`);
    }
    console.log(
      `   - 해금단어: 자모(${p.unlockWords.jamoMix}) / 초성(${p.unlockWords.chosung}) / 가로세로(${p.unlockWords.crossword}) / 공통글자(${p.unlockWords.commonChar})\n`
    );
  }
}

main();
