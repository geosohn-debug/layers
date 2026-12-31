#!/usr/bin/env node
// generated-puzzles.json + minigame-templates.json -> puzzle-archive.js
// 브라우저에서 빌드/서버 없이 바로 열 수 있도록 window.PUZZLE_ARCHIVE 스크립트로 변환합니다.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const GENERATED_PATH = path.join(__dirname, "generated-puzzles.json");
const TEMPLATES_PATH = path.join(__dirname, "minigame-templates.json");
const OUT_PATH = path.join(__dirname, "puzzle-archive.js");

const HANGUL_BASE = 0xac00;
const HANGUL_END = 0xd7a3;
const CHO_LIST = [
  "ㄱ", "ㄲ", "ㄴ", "ㄷ", "ㄸ", "ㄹ", "ㅁ", "ㅂ", "ㅃ", "ㅅ",
  "ㅆ", "ㅇ", "ㅈ", "ㅉ", "ㅊ", "ㅋ", "ㅌ", "ㅍ", "ㅎ"
];

const COLOR_MAP = {
  amber: "yellow",
  moss: "green",
  surf: "blue",
  void: "purple",
  yellow: "yellow",
  green: "green",
  blue: "blue",
  purple: "purple"
};

function normalize(str) {
  return String(str || "").normalize("NFC").trim();
}

function extractChosung(text) {
  return Array.from(normalize(text))
    .map((ch) => {
      const code = ch.charCodeAt(0);
      if (code < HANGUL_BASE || code > HANGUL_END) return ch;
      const idx = Math.floor((code - HANGUL_BASE) / 588);
      return CHO_LIST[idx] || ch;
    })
    .join("");
}

function hashString(str) {
  let h = 0;
  for (let i = 0; i < str.length; i += 1) {
    h = (h * 31 + str.charCodeAt(i)) >>> 0;
  }
  return h;
}

function hasHardJamo(word) {
  const doubleCho = new Set([1, 4, 8, 10, 13]); // ㄲ, ㄸ, ㅃ, ㅆ, ㅉ
  const compJung = new Set([9, 10, 11, 14, 15, 16, 19]); // ㅘ, ㅙ, ㅚ, ㅝ, ㅞ, ㅟ, ㅢ
  const compJong = new Set([2, 3, 5, 6, 9, 10, 11, 12, 13, 14, 15, 18, 20]); // ㄲ, ㄳ, ㄵ, ㄶ, ㄺ..ㅄ, ㅆ
  return Array.from(normalize(word)).some((ch) => {
    const code = ch.charCodeAt(0);
    if (code < HANGUL_BASE || code > HANGUL_END) return false;
    const offset = code - HANGUL_BASE;
    const cho = Math.floor(offset / 588);
    const jung = Math.floor((offset % 588) / 28);
    const jong = offset % 28;
    return doubleCho.has(cho) || compJung.has(jung) || compJong.has(jong);
  });
}

function isHangulWord(word) {
  return /^[가-힣]+$/.test(normalize(word));
}

function pickWordSearchTarget(allWords, usedSet, seedStr) {
  const candidates = allWords.filter(
    (w) => !usedSet.has(w) && isHangulWord(w) && w.length >= 2 && w.length <= 4
  );
  if (candidates.length === 0) return null;
  // 3~4글자 단어를 우선 선택해 4×4 단어 찾기 재미 확보
  candidates.sort((a, b) => b.length - a.length || (hashString(seedStr + a) - hashString(seedStr + b)));
  return candidates[0];
}

function validateCrossword(unlockWord, cw) {
  const grid = new Map();
  for (const clue of cw.clues) {
    const chars = Array.from(normalize(clue.answer));
    for (let i = 0; i < chars.length; i += 1) {
      const r = clue.direction === "across" ? clue.row : clue.row + i;
      const c = clue.direction === "across" ? clue.col + i : clue.col;
      if (r < 0 || r >= cw.rows || c < 0 || c >= cw.cols) {
        throw new Error(`crossword "${unlockWord}" (${clue.id}) 범위 초과: (${r},${c})`);
      }
      const key = `${r},${c}`;
      if (grid.has(key) && grid.get(key) !== chars[i]) {
        throw new Error(
          `crossword "${unlockWord}" 충돌 (${r},${c}): "${grid.get(key)}" vs "${chars[i]}"`
        );
      }
      grid.set(key, chars[i]);
    }
  }
  const target = cw.clues.find((c) => c.isUnlockTarget);
  if (!target || normalize(target.answer) !== normalize(unlockWord)) {
    throw new Error(`crossword "${unlockWord}" 해금 단어 불일치`);
  }
}

function convertPuzzle(raw, index, templates) {
  const unlock = raw.unlockWords || {};
  const allWords = raw.groups.flatMap((g) => g.words.map(normalize));
  const uniqueWords = new Set(allWords);
  if (allWords.length !== 16 || uniqueWords.size !== 16) {
    throw new Error(`${raw.id}: 단어 16개 중복 검사 실패 (count=${allWords.length}, unique=${uniqueWords.size})`);
  }

  for (const key of ["jamoMix", "chosung", "crossword", "commonChar"]) {
    const w = normalize(unlock[key]);
    if (!w || !uniqueWords.has(w)) {
      throw new Error(`${raw.id}: unlockWords.${key}("${w}")가 보드 16개 단어에 없습니다.`);
    }
  }

  // ① 자모 섞기 (정답 1문제 집중 + 쌍자음/복합모음/겹받침 단어 우선 선정)
  const otherUnlockSet = new Set(
    ["chosung", "crossword", "commonChar"].map((k) => normalize(unlock[k]))
  );
  let jamoWord = normalize(unlock.jamoMix);
  if (!hasHardJamo(jamoWord)) {
    const hardCandidate = allWords.find(
      (w) => !otherUnlockSet.has(w) && isHangulWord(w) && w.length >= 2 && w.length <= 4 && hasHardJamo(w)
    );
    if (hardCandidate) jamoWord = hardCandidate;
  }
  const jamoHint = templates.jamoHints?.[jamoWord];
  if (!jamoHint) {
    console.warn(`[경고] ${raw.id}: jamoHints["${jamoWord}"] 없음 — 기본 힌트 사용`);
  }
  const jamoRounds = [{ answer: jamoWord }];

  // ② 초성 퀴즈
  const chosungWord = normalize(unlock.chosung);
  const chosungHint = templates.chosungHints?.[chosungWord];
  if (!chosungHint) {
    console.warn(`[경고] ${raw.id}: chosungHints["${chosungWord}"] 없음 — 기본 힌트 사용`);
  }
  const chosungRounds = [
    {
      answer: chosungWord,
      chosung: extractChosung(chosungWord),
      hint: chosungHint || "초성에 맞는 단어를 추리해 보세요."
    }
  ];

  // ③ 미니 가로세로
  const cwWord = normalize(unlock.crossword);
  const cwTpl = templates.crosswords?.[cwWord];
  if (!cwTpl) {
    throw new Error(`${raw.id}: minigame-templates.json에 crosswords["${cwWord}"] 템플릿이 없습니다.`);
  }
  validateCrossword(cwWord, cwTpl);
  const verticalCount = cwTpl.clues.filter((c) => c.direction === "down").length;

  // ④ 공통 글자 추리 (제시어 4개, 정답 단어/역순 단어가 힌트 단어로 노출되지 않도록 필터링)
  const commonWord = normalize(unlock.commonChar);
  const reversedCommonWord = Array.from(commonWord).reverse().join("");
  const commonChars = Array.from(commonWord);
  const commonRounds = commonChars.map((ch, idx) => {
    const rawWords = templates.commonCharClues?.[ch];
    if (!Array.isArray(rawWords) || rawWords.length < 4) {
      throw new Error(
        `${raw.id}: minigame-templates.json에 commonCharClues["${ch}"] (해금단어: ${commonWord})가 부족합니다.`
      );
    }
    const filtered = rawWords.filter((pattern) => {
      const filled = normalize(pattern.replaceAll("□", ch));
      return filled !== commonWord && filled !== reversedCommonWord;
    });
    if (filtered.length < 4) {
      throw new Error(
        `${raw.id}: commonCharClues["${ch}"]에서 정답("${commonWord}")을 제외하면 4개 미만입니다.`
      );
    }
    return {
      words: filtered.slice(0, 4),
      common: ch,
      hint: `${idx + 1}번째 글자`
    };
  });
  if (commonRounds.map((r) => r.common).join("") !== commonWord) {
    throw new Error(`${raw.id}: commonChar 조합 불일치`);
  }

  // ⑤ 단어 찾기 (generate-puzzles.mjs가 배정한 단어 우선 사용)
  const usedForMinigames = new Set([jamoWord, chosungWord, cwWord, commonWord]);
  const wsWord = (unlock.wordSearch && !usedForMinigames.has(normalize(unlock.wordSearch)) && uniqueWords.has(normalize(unlock.wordSearch)))
    ? normalize(unlock.wordSearch)
    : pickWordSearchTarget(allWords, usedForMinigames, raw.id);
  if (!wsWord) {
    throw new Error(`${raw.id}: wordSearch용 해금 단어를 찾을 수 없습니다.`);
  }
  const wsHint = templates.wordSearchHints?.[wsWord];
  if (!wsHint) {
    console.warn(`[경고] ${raw.id}: wordSearchHints["${wsWord}"] 없음 — 기본 힌트 사용`);
  }

  // 날짜는 오늘부터 순차 배정(생성 데이터 순서대로 1일 1퍼즐용 메타데이터)
  const baseDate = new Date("2026-12-30T00:00:00");
  baseDate.setDate(baseDate.getDate() + index);
  const dateStr = [
    baseDate.getFullYear(),
    String(baseDate.getMonth() + 1).padStart(2, "0"),
    String(baseDate.getDate()).padStart(2, "0")
  ].join("-");

  const cwExamples = templates.crosswordExamples || {};
  const cwClues = cwTpl.clues.map((clue) => ({
    ...clue,
    ...(clue.example || cwExamples[clue.answer] ? { example: clue.example || cwExamples[clue.answer] } : {})
  }));

  // 퍼즐 내용(보드 16단어·그룹·미니게임 정답/힌트) 기반 결정적 리비전 해시
  const revisionSource = JSON.stringify({
    maxMistakes: raw.maxMistakes || 4,
    groups: raw.groups.map((g) => ({ theme: g.theme, words: g.words.map(normalize) })),
    jamoWord,
    jamoHint,
    chosungWord,
    chosungHint,
    cwWord,
    cwClues: cwClues.map((c) => ({ id: c.id, answer: c.answer, hint: c.hint, example: c.example || "" })),
    commonWord,
    commonRounds,
    wsWord,
    wsHint
  });
  const revision = `rev_${hashString(revisionSource).toString(16).padStart(8, "0")}`;

  return {
    id: raw.id,
    revision,
    date: dateStr,
    score: raw.score ?? null,
    sharedTags: raw.sharedTags || [],
    minigames: {
      jamoMix: {
        title: "자모 섞기",
        subtitle: "흩어진 자모를 조합해 숨겨진 단어를 완성하세요. (ㅗ+ㅏ=ㅘ, ㄱ+ㄱ=ㄲ, ㄱ+ㅅ=ㄳ 자동 결합)",
        unlockWord: jamoWord,
        hint: jamoHint || "단어의 뜻을 떠올리며 자모를 조합해 보세요.",
        rounds: jamoRounds
      },
      chosung: {
        title: "초성 퀴즈",
        subtitle: "초성과 한 줄 힌트를 보고 숨겨진 단어를 맞히세요.",
        unlockWord: chosungWord,
        rounds: chosungRounds
      },
      crossword: {
        title: "미니 가로세로",
        subtitle: `세로 단어 ${verticalCount}개를 모두 맞혀 가로(해금 단어)를 자동으로 완성하세요.`,
        rows: cwTpl.rows,
        cols: cwTpl.cols,
        unlockAcrossHintAfterVerticals: cwTpl.unlockAcrossHintAfterVerticals !== false,
        unlockWord: cwWord,
        clues: cwClues
      },
      commonChar: {
        title: "공통 글자 추리",
        subtitle: "제시어 4개에 공통으로 들어갈 글자를 모아 핵심 단어를 완성하세요.",
        unlockWord: commonWord,
        rounds: commonRounds
      },
      wordSearch: {
        title: "단어 찾기",
        subtitle: "의미 힌트를 보고 가로·세로·대각선 한 줄로 이어진 단어를 찾으세요.",
        gridSize: 5,
        unlockWord: wsWord,
        hint: wsHint || "격자 안에 직선으로 숨어 있는 단어를 찾아보세요."
      }
    },
    finalBoard: {
      maxMistakes: raw.maxMistakes || 4,
      groups: raw.groups.map((g) => ({
        groupId: g.groupId,
        difficulty: g.difficulty,
        theme: g.theme,
        color: COLOR_MAP[g.color] || "yellow",
        words: g.words.map(normalize)
      }))
    }
  };
}

function main() {
  const generated = JSON.parse(fs.readFileSync(GENERATED_PATH, "utf-8"));
  const templates = JSON.parse(fs.readFileSync(TEMPLATES_PATH, "utf-8"));

  const rawArchive = generated.puzzles.map((raw, idx) => convertPuzzle(raw, idx, templates));

  // 가로세로·단어 찾기 모두 3글자 이상인 퍼즐을 최우선 정렬 (동률 시 점수 내림차순)
  rawArchive.sort((a, b) => {
    const aCwLong = Array.from(a.minigames.crossword.unlockWord).length >= 3 ? 1 : 0;
    const bCwLong = Array.from(b.minigames.crossword.unlockWord).length >= 3 ? 1 : 0;
    const aWsLong = Array.from(a.minigames.wordSearch.unlockWord).length >= 3 ? 1 : 0;
    const bWsLong = Array.from(b.minigames.wordSearch.unlockWord).length >= 3 ? 1 : 0;
    const aBoth = aCwLong + aWsLong;
    const bBoth = bCwLong + bWsLong;
    if (bBoth !== aBoth) return bBoth - aBoth;
    if (bCwLong !== aCwLong) return bCwLong - aCwLong;
    if (bWsLong !== aWsLong) return bWsLong - aWsLong;
    return (b.score || 0) - (a.score || 0);
  });

  // 연속된 퍼즐 간 같은 그룹/해금 단어가 겹치지 않도록 쿨다운 재배열
  if (rawArchive.length > 1) {
    const ordered = [rawArchive[0]];
    const remaining = rawArchive.slice(1);
    while (remaining.length > 0) {
      const prev = ordered[ordered.length - 1];
      const prevGroups = new Set(prev.finalBoard.groups.map((g) => g.groupId || g.theme));
      const prevUnlocks = new Set(Object.values(prev.minigames).map((m) => m.unlockWord));
      let pickIdx = remaining.findIndex((p) => {
        const gOv = p.finalBoard.groups.some((g) => prevGroups.has(g.groupId || g.theme));
        const uOv = Object.values(p.minigames).some((m) => prevUnlocks.has(m.unlockWord));
        return !gOv && !uOv;
      });
      if (pickIdx === -1) {
        pickIdx = remaining.findIndex((p) =>
          !p.finalBoard.groups.some((g) => prevGroups.has(g.groupId || g.theme))
        );
      }
      if (pickIdx === -1) pickIdx = 0;
      ordered.push(remaining.splice(pickIdx, 1)[0]);
    }
    rawArchive.length = 0;
    rawArchive.push(...ordered);
  }

  // 정렬된 순서대로 날짜 재부여
  const baseDate = new Date("2026-12-30T00:00:00");
  const archive = rawArchive.map((p, idx) => {
    const d = new Date(baseDate);
    d.setDate(d.getDate() + idx);
    const dateStr = [
      d.getFullYear(),
      String(d.getMonth() + 1).padStart(2, "0"),
      String(d.getDate()).padStart(2, "0")
    ].join("-");
    return { ...p, date: dateStr };
  });

  const fileContent =
    "// 자동 생성 파일 — node sync-puzzles.mjs 로 generated-puzzles.json 과 minigame-templates.json 에서 생성됩니다.\n" +
    "// 직접 수정하지 말고 원본 JSON을 수정한 뒤 다시 실행하세요.\n" +
    `window.PUZZLE_ARCHIVE = ${JSON.stringify(archive, null, 2)};\n`;

  fs.writeFileSync(OUT_PATH, fileContent, "utf-8");
  console.log(`[완료] ${archive.length}개 퍼즐 변환 및 검증 통과 → ${OUT_PATH}`);
  archive.forEach((p) => {
    const u = Object.values(p.minigames).map((m) => m.unlockWord).join(", ");
    console.log(`  - ${p.id} (${p.date}, score=${p.score}, maxMistakes=${p.finalBoard.maxMistakes}) | 해금: ${u}`);
  });
}

main();
