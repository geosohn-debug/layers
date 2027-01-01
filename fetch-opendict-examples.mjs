#!/usr/bin/env node
// 우리말샘 OpenDict API로 가로세로 세로 단어의 공식 예문(example)을 가져와 minigame-templates.json에 반영합니다.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createOpenDictClient } from "./opendict-client.mjs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const TEMPLATES_PATH = path.join(__dirname, "minigame-templates.json");

function pickBestExample(examples, word) {
  if (!Array.isArray(examples) || examples.length === 0) return null;
  const cleaned = examples
    .map((ex) => {
      // {도덕성} 또는 {도덕성을} -> ___ (또는 ___을)
      const masked = ex.replace(/\{([^}]+)\}/g, (_, inside) => {
        if (inside.startsWith(word) && inside.length > word.length) {
          return "___" + inside.slice(word.length);
        }
        return "___";
      });
      return masked.replace(/\s+/g, " ").trim();
    })
    .filter((s) => s.includes("___") && !s.includes(word));

  if (cleaned.length === 0) return null;
  // 너무 짧거나 긴 것 제외하고 자연스러운 한 문장(14~55자) 선호
  const ideal = cleaned.filter((s) => s.length >= 14 && s.length <= 55 && s.endsWith("."));
  if (ideal.length > 0) return ideal[0];
  const decent = cleaned.filter((s) => s.length >= 10 && s.length <= 65);
  return decent[0] || cleaned[0];
}

async function main() {
  const client = createOpenDictClient();
  if (!client.hasKey) {
    console.error("OPENDICT_API_KEY가 로컬 .env에 없습니다.");
    process.exit(1);
  }

  const templates = JSON.parse(fs.readFileSync(TEMPLATES_PATH, "utf-8"));
  const verticalWords = new Set();
  for (const cw of Object.values(templates.crosswords || {})) {
    for (const clue of cw.clues || []) {
      if (!clue.isUnlockTarget) verticalWords.add(clue.answer);
    }
  }

  templates.crosswordExamples = templates.crosswordExamples || {};
  let updated = 0;
  let kept = 0;

  for (const word of [...verticalWords]) {
    const s = await client.searchExact(word);
    const code = s?.items?.[0]?.target_code;
    if (!code) {
      kept++;
      continue;
    }
    const v = await client.viewExample(code);
    const best = pickBestExample(v?.examples || [], word);
    if (best) {
      templates.crosswordExamples[word] = best;
      updated++;
    } else {
      kept++;
    }
  }

  client.saveCache();
  fs.writeFileSync(TEMPLATES_PATH, JSON.stringify(templates, null, 2), "utf-8");
  console.log(`[완료] 우리말샘 예문 동기화: 공식 예문 적용 ${updated}개 / 기존 유지 ${kept}개 (API 호출 ${client.getApiCalls()}회)`);
}

main();
