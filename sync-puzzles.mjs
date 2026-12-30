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

function pickWarmups(warmups, excludeSet, count, seedStr) {
  const candidates = warmups.filter((w) => !excludeSet.has(normalize(w)));
  const start = candidates.length > 0 ? hashString(seedStr) % candidates.length : 0;
  const result = [];
  for (let i = 0; i < candidates.length && result.length < count; i += 1) {
    result.push(candidates[(start + i) % candidates.length]);
  }
  return result;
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

  // ① 자모 섞기
  const jamoWord = normalize(unlock.jamoMix);
  const warmups = pickWarmups(templates.jamoWarmups || [], uniqueWords, 2, `${raw.id}_jamo`);
  const jamoRounds = [...warmups, jamoWord].map((answer) => ({ answer }));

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

  // ④ 공통 글자 추리
  const commonWord = normalize(unlock.commonChar);
  const commonChars = Array.from(commonWord);
  const commonRounds = commonChars.map((ch, idx) => {
    const words = templates.commonCharClues?.[ch];
    if (!Array.isArray(words) || words.length < 3) {
      throw new Error(
        `${raw.id}: minigame-templates.json에 commonCharClues["${ch}"] (해금단어: ${commonWord})가 부족합니다.`
      );
    }
    return {
      words: words.slice(0, 5),
      common: ch,
      hint: `${idx + 1}번째 글자`
    };
  });
  if (commonRounds.map((r) => r.common).join("") !== commonWord) {
    throw new Error(`${raw.id}: commonChar 조합 불일치`);
  }

  // 날짜는 오늘부터 순차 배정(생성 데이터 순서대로 1일 1퍼즐용 메타데이터)
  const baseDate = new Date("2026-12-30T00:00:00");
  baseDate.setDate(baseDate.getDate() + index);
  const dateStr = [
    baseDate.getFullYear(),
    String(baseDate.getMonth() + 1).padStart(2, "0"),
    String(baseDate.getDate()).padStart(2, "0")
  ].join("-");

  return {
    id: raw.id,
    date: dateStr,
    score: raw.score ?? null,
    sharedTags: raw.sharedTags || [],
    minigames: {
      jamoMix: {
        title: "자모 섞기",
        subtitle: "흩어진 자모를 조합해 3개 단어를 차례대로 완성하세요. (ㅗ+ㅏ=ㅘ, ㄱ+ㄱ=ㄲ, ㄱ+ㅅ=ㄳ 자동 결합)",
        unlockWord: jamoWord,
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
        subtitle: `세로 단어 ${verticalCount}개를 모두 맞히면 가로(해금 단어) 힌트가 공개됩니다.`,
        rows: cwTpl.rows,
        cols: cwTpl.cols,
        unlockAcrossHintAfterVerticals: cwTpl.unlockAcrossHintAfterVerticals !== false,
        unlockWord: cwWord,
        clues: cwTpl.clues
      },
      commonChar: {
        title: "공통 글자 추리",
        subtitle: "각 문제의 공통 글자를 순서대로 모아 핵심 단어를 완성하세요.",
        unlockWord: commonWord,
        rounds: commonRounds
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

  const archive = generated.puzzles.map((raw, idx) => convertPuzzle(raw, idx, templates));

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
