#!/usr/bin/env node
// 전체 자동 QA 검증 + 한눈에 보는 qa-report.md 생성기
// 사용법:
//   node verify-all.mjs                 (구조/규칙/충돌/힌트 전수 검사 + qa-report.md 생성)
//   KRDICT_API_KEY=... node verify-all.mjs  (국립국어원 우리말샘/표준국어대사전 API 키가 있을 때 단어 실존 검증 추가)
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ARCHIVE_PATH = path.join(__dirname, "puzzle-archive.js");
const TEMPLATES_PATH = path.join(__dirname, "minigame-templates.json");
const POOL_PATH = path.join(__dirname, "groups-pool.json");
const REPORT_PATH = path.join(__dirname, "qa-report.md");

const ENV_PATH = path.join(__dirname, ".env");

function loadLocalEnv() {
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

function loadArchive() {
  const code = fs.readFileSync(ARCHIVE_PATH, "utf-8");
  const ctx = { window: {} };
  vm.createContext(ctx);
  vm.runInContext(code, ctx);
  return ctx.window.PUZZLE_ARCHIVE || [];
}

function norm(s) {
  return String(s || "").normalize("NFC").trim();
}

function checkCommonCharTemplates(templates, errors, warnings) {
  const filledWords = [];
  for (const [ch, patterns] of Object.entries(templates.commonCharClues || {})) {
    if (!Array.isArray(patterns) || patterns.length < 4) {
      errors.push(`[commonCharClues] "${ch}": 제시어 4개 미만 (${(patterns || []).length}개)`);
      continue;
    }
    for (const pat of patterns) {
      if (!pat.includes("□")) {
        errors.push(`[commonCharClues] "${ch}": "□" 빈칸 누락 (${pat})`);
        continue;
      }
      const filled = norm(pat.replaceAll("□", ch));
      if (filled.length < 2 || filled.length > 3) {
        warnings.push(`[commonCharClues] "${ch}": 길이 주의 (${pat} → ${filled}, ${filled.length}글자)`);
      }
      filledWords.push({ ch, pat, filled });
    }
  }
  return filledWords;
}

function checkCrosswords(templates, errors, warnings) {
  const cwExamples = templates.crosswordExamples || {};
  const verticalWords = new Set();

  for (const [target, cw] of Object.entries(templates.crosswords || {})) {
    const grid = new Map();
    for (const clue of cw.clues || []) {
      const chars = Array.from(norm(clue.answer));
      for (let i = 0; i < chars.length; i++) {
        const r = clue.direction === "across" ? clue.row : clue.row + i;
        const c = clue.direction === "across" ? clue.col + i : clue.col;
        if (r < 0 || r >= cw.rows || c < 0 || c >= cw.cols) {
          errors.push(`[crossword] "${target}" (${clue.id}): 범위 초과 (${r},${c})`);
        }
        const key = `${r},${c}`;
        if (grid.has(key) && grid.get(key) !== chars[i]) {
          errors.push(`[crossword] "${target}" 충돌 (${r},${c}): "${grid.get(key)}" vs "${chars[i]}"`);
        }
        grid.set(key, chars[i]);
      }
      if (!clue.isUnlockTarget) {
        verticalWords.add(norm(clue.answer));
        const ex = clue.example || cwExamples[clue.answer];
        if (!ex) {
          warnings.push(`[crossword] "${target}" 세로 "${clue.answer}": 예문(example) 누락`);
        } else if (!ex.includes("___")) {
          warnings.push(`[crossword] "${target}" 세로 "${clue.answer}": 예문에 빈칸(___) 없음`);
        }
      }
    }
  }
  return [...verticalWords];
}

function checkArchive(archive, pool, errors, warnings) {
  const poolById = new Map(pool.groups.map((g) => [g.id, g]));
  const DEFAULT_HINT_SNIPPETS = [
    "초성에 맞는 단어를 추리해 보세요.",
    "단어의 뜻을 떠올리며 자모를 조합해 보세요.",
    "격자 안에 직선으로 숨어 있는 단어를 찾아보세요."
  ];

  for (const p of archive) {
    const words = p.finalBoard.groups.flatMap((g) => g.words.map(norm));
    const wordSet = new Set(words);
    if (words.length !== 16 || wordSet.size !== 16) {
      errors.push(`[${p.id}] 보드 16단어 중복/개수 오류 (count=${words.length}, unique=${wordSet.size})`);
    }

    const keys = ["jamoMix", "chosung", "crossword", "commonChar", "wordSearch"];
    const unlocks = keys.map((k) => norm(p.minigames[k]?.unlockWord));
    if (new Set(unlocks).size !== 5) {
      errors.push(`[${p.id}] 해금 단어 5종 중복: ${unlocks.join(", ")}`);
    }
    unlocks.forEach((w, idx) => {
      if (!wordSet.has(w)) {
        errors.push(`[${p.id}] 해금 단어 ${keys[idx]}("${w}")가 보드 16단어에 없음`);
      }
    });

    // trueConflictWords + void_06 역순 재검사
    const void06 = p.finalBoard.groups.find((g) => g.groupId === "void_06");
    const revSet = void06 ? new Set(void06.words.map((w) => Array.from(norm(w)).reverse().join(""))) : new Set();
    for (let i = 0; i < p.finalBoard.groups.length; i++) {
      for (let j = 0; j < p.finalBoard.groups.length; j++) {
        if (i === j) continue;
        const gA = p.finalBoard.groups[i];
        const gB = p.finalBoard.groups[j];
        const rawB = poolById.get(gB.groupId);
        const forbidden = new Set((rawB && rawB.trueConflictWords) || []);
        for (const w of gA.words.map(norm)) {
          if (forbidden.has(w)) {
            errors.push(`[${p.id}] 중복 정답 충돌: "${w}" (${gA.groupId} ∈ ${gB.groupId})`);
          }
          if (gB.groupId === "void_06" && revSet.has(w)) {
            errors.push(`[${p.id}] void_06 역순 충돌: "${w}" (${gA.groupId})`);
          }
        }
      }
    }

    // commonChar 정답/역순 노출 및 2,2,2,3 비율 검사
    const ccAns = norm(p.minigames.commonChar.unlockWord);
    const ccRev = Array.from(ccAns).reverse().join("");
    for (const r of p.minigames.commonChar.rounds) {
      if (r.words.length !== 4) {
        errors.push(`[${p.id}] commonChar "${ccAns}" 제시어 4개 아님 (${r.words.length})`);
      }
      const lens = r.words.map((pat) => norm(pat.replaceAll("□", r.common)).length).sort().join(",");
      if (lens !== "2,2,2,3") {
        warnings.push(`[${p.id}] commonChar "${ccAns}"(${r.common}) 길이 비율=${lens} (권장: 2,2,2,3)`);
      }
      for (const pat of r.words) {
        const f = norm(pat.replaceAll("□", r.common));
        if (f === ccAns || f === ccRev) {
          errors.push(`[${p.id}] commonChar 정답/역순 노출: ${pat} → ${f}`);
        }
      }
    }

    // 기본 폴백 힌트 사용 여부 검사
    const hintChecks = [
      ["jamoMix", p.minigames.jamoMix.hint],
      ["chosung", p.minigames.chosung.rounds[0]?.hint],
      ["wordSearch", p.minigames.wordSearch.hint]
    ];
    for (const [label, h] of hintChecks) {
      if (!h || DEFAULT_HINT_SNIPPETS.includes(h)) {
        warnings.push(`[${p.id}] ${label}: 의미 힌트 누락 또는 기본 문구`);
      }
    }
  }
}

async function main() {
  loadLocalEnv();
  const archive = loadArchive();
  const templates = JSON.parse(fs.readFileSync(TEMPLATES_PATH, "utf-8"));
  const pool = JSON.parse(fs.readFileSync(POOL_PATH, "utf-8"));

  const errors = [];
  const warnings = [];

  const filledWords = checkCommonCharTemplates(templates, errors, warnings);
  const verticalWords = checkCrosswords(templates, errors, warnings);
  checkArchive(archive, pool, errors, warnings);

  // 선택: 우리말샘(OPENDICT_API_KEY) 또는 한국어기초사전(KRDICT_API_KEY) API 키가 있을 때 실제 사전 등재 여부 확인
  const dictMissing = [];
  const openDictKey = process.env.OPENDICT_API_KEY;
  const krDictKey = process.env.KRDICT_API_KEY;
  const dictRan = Boolean(openDictKey || krDictKey);
  if (openDictKey) {
    console.log("[사전 검증] 우리말샘(OPENDICT_API_KEY) 감지 — 실제 사전 등재 여부 확인 중...");
    const uniqueToCheck = [...new Set([...filledWords.map((x) => x.filled), ...verticalWords])];
    for (const w of uniqueToCheck) {
      try {
        const url =
          `https://opendict.korean.go.kr/api/search?key=${encodeURIComponent(openDictKey)}` +
          `&q=${encodeURIComponent(w)}&req_type=json&advanced=y&method=exact&type1=word`;
        const res = await fetch(url);
        const data = await res.json();
        const total = Number(data?.channel?.total || 0);
        if (total === 0) {
          dictMissing.push(w);
        }
      } catch (e) {
        warnings.push(`[우리말샘 API] "${w}" 조회 실패: ${e.message}`);
      }
    }
  } else if (krDictKey) {
    console.log("[사전 검증] KRDICT_API_KEY 감지 — 실제 사전 등재 여부 확인 중...");
    const uniqueToCheck = [...new Set([...filledWords.map((x) => x.filled), ...verticalWords])];
    for (const w of uniqueToCheck) {
      try {
        const url = `https://krdict.korean.go.kr/api/search?key=${encodeURIComponent(krDictKey)}&q=${encodeURIComponent(w)}&part=word`;
        const res = await fetch(url);
        const xml = await res.text();
        if (!xml.includes("<word>")) {
          dictMissing.push(w);
        }
      } catch (e) {
        warnings.push(`[사전 API] "${w}" 조회 실패: ${e.message}`);
      }
    }
  }

  // qa-report.md 작성 (사람이 1분 만에 눈으로 훑어볼 수 있는 검수표)
  const report = [
    `# Layers QA 리포트`,
    `- 생성 시각: ${new Date().toISOString()}`,
    `- 퍼즐 수: ${archive.length}개`,
    `- 오류(Error): **${errors.length}건** | 경고(Warning): **${warnings.length}건**`,
    `- 사전 API 검증: ${dictRan ? `실행 완료 (미등재 의심 ${dictMissing.length}건)` : "미실행 (로컬 .env에 OPENDICT_API_KEY 설정 시 자동 검사)"}`,
    ""
  ];

  if (errors.length > 0) {
    report.push("## ❌ 오류", ...errors.map((e) => `- ${e}`), "");
  }
  if (warnings.length > 0) {
    report.push("## ⚠️ 경고", ...warnings.map((w) => `- ${w}`), "");
  }
  if (dictMissing.length > 0) {
    report.push("## 📖 사전 미등재 의심 단어", ...dictMissing.map((w) => `- ${w}`), "");
  }

  report.push("## 1. 퍼즐별 요약표 (30일치)", "| ID | 점수 | 자모 | 초성 | 가로세로 | 공통글자 | 단어찾기 |", "| :--- | :---: | :---: | :---: | :---: | :---: | :---: |");
  for (const p of archive) {
    const m = p.minigames;
    report.push(`| ${p.id} | ${p.score ?? "-"} | ${m.jamoMix.unlockWord} | ${m.chosung.unlockWord} | ${m.crossword.unlockWord} | ${m.commonChar.unlockWord} | ${m.wordSearch.unlockWord} |`);
  }

  report.push("", "## 2. 공통 글자 완성 단어 전수 목록 (눈으로 오타 30초 검수용)");
  const byChar = new Map();
  for (const item of filledWords) {
    if (!byChar.has(item.ch)) byChar.set(item.ch, []);
    byChar.get(item.ch).push(`${item.filled}(${item.pat})`);
  }
  for (const [ch, list] of byChar.entries()) {
    report.push(`- **${ch}**: ${list.join(" · ")}`);
  }

  fs.writeFileSync(REPORT_PATH, report.join("\n") + "\n", "utf-8");

  console.log(`[QA 완료] 퍼즐 ${archive.length}개 | 오류 ${errors.length}건 | 경고 ${warnings.length}건`);
  console.log(`  - 리포트 저장: ${REPORT_PATH}`);
  if (errors.length > 0) {
    console.error("\n[오류 목록]");
    errors.forEach((e) => console.error("  ❌", e));
    process.exitCode = 1;
  }
  if (warnings.length > 0) {
    console.warn("\n[경고 목록]");
    warnings.slice(0, 15).forEach((w) => console.warn("  ⚠️", w));
    if (warnings.length > 15) console.warn(`  ... 외 ${warnings.length - 15}건 (qa-report.md 참고)`);
  }
}

main();
