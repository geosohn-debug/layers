#!/usr/bin/env node
// 우리말샘 OpenDict API로 공통 글자 추리(commonChar) 제시어 4개에 복수 정답(다른 1글자)이 있는지 자동 탐지합니다.
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";
import { createOpenDictClient } from "./opendict-client.mjs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ARCHIVE_PATH = path.join(__dirname, "puzzle-archive.js");

// 공통 글자 추리에서 자주 복수 정답이 되는 고빈도 한자어/고유어 음절 후보
const TEST_SYLLABLES = Array.from(
  "가각간감강개거건경고공과관광교구국군귀기김나남내너다단대덕도동두라랑력로리마만말명모무문미민바박반발방배백버변보복부북분비사산상서석선설성세소속손송수숙순술시식신실심아악안암양어업여역연열영오옥온완용우운울원위유육은음의이인일임입자작장재전절정제조종주죽중지진직참창천철청체초총추축춘출치친카타태통파판편평포표풍피하학한합항해행허현형호화환활회효후훈휴"
);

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
  // 고유한 (정답 글자, 제시어 4개) 라운드만 중복 제거해 검사 속도 최적화
  const uniqueRounds = new Map();
  for (const p of archive) {
    for (const r of p.minigames.commonChar.rounds) {
      const k = `${r.common}|${r.words.join(",")}`;
      if (!uniqueRounds.has(k)) uniqueRounds.set(k, { common: r.common, words: r.words, puzzles: [] });
      uniqueRounds.get(k).puzzles.push(p.id);
    }
  }

  const ambiguous = [];
  for (const round of uniqueRounds.values()) {
    const alts = [];
    for (const ch of TEST_SYLLABLES) {
      if (ch === round.common) continue;
      let allExist = true;
      for (const pat of round.words) {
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
      ambiguous.push({ ...round, alts });
    }
  }

  client.saveCache();
  console.log(`[완료] 공통 글자 고유 라운드 ${uniqueRounds.size}개 복수 정답 검사 (API 호출 ${client.getApiCalls()}회)`);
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
