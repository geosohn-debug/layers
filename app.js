(function () {
  "use strict";

  // =========================================================
  // 1. 유니코드 기반 한글 처리 유틸 (NFC 정규화 + 복합 자모 분해/결합)
  // =========================================================
  const HANGUL_BASE = 0xac00;
  const HANGUL_END = 0xd7a3;

  const CHO_LIST = [
    "ㄱ", "ㄲ", "ㄴ", "ㄷ", "ㄸ", "ㄹ", "ㅁ", "ㅂ", "ㅃ", "ㅅ",
    "ㅆ", "ㅇ", "ㅈ", "ㅉ", "ㅊ", "ㅋ", "ㅌ", "ㅍ", "ㅎ"
  ];
  const JUNG_TABLE = [
    "ㅏ", "ㅐ", "ㅑ", "ㅒ", "ㅓ", "ㅔ", "ㅕ", "ㅖ", "ㅗ", "ㅘ",
    "ㅙ", "ㅚ", "ㅛ", "ㅜ", "ㅝ", "ㅞ", "ㅟ", "ㅠ", "ㅡ", "ㅢ", "ㅣ"
  ];
  const JONG_LIST = [
    "", "ㄱ", "ㄲ", "ㄳ", "ㄴ", "ㄵ", "ㄶ", "ㄷ", "ㄹ", "ㄺ",
    "ㄻ", "ㄼ", "ㄽ", "ㄾ", "ㄿ", "ㅀ", "ㅁ", "ㅂ", "ㅄ", "ㅅ",
    "ㅆ", "ㅇ", "ㅈ", "ㅊ", "ㅋ", "ㅌ", "ㅍ", "ㅎ"
  ];

  // 복합모음 / 쌍자음 / 겹받침 분해·결합 테이블
  const SPLIT_VOWEL_MAP = {
    "ㅘ": ["ㅗ", "ㅏ"],
    "ㅙ": ["ㅗ", "ㅐ"],
    "ㅚ": ["ㅗ", "ㅣ"],
    "ㅝ": ["ㅜ", "ㅓ"],
    "ㅞ": ["ㅜ", "ㅔ"],
    "ㅟ": ["ㅜ", "ㅣ"],
    "ㅢ": ["ㅡ", "ㅣ"]
  };
  const SPLIT_CONSONANT_MAP = {
    "ㄲ": ["ㄱ", "ㄱ"],
    "ㄸ": ["ㄷ", "ㄷ"],
    "ㅃ": ["ㅂ", "ㅂ"],
    "ㅆ": ["ㅅ", "ㅅ"],
    "ㅉ": ["ㅈ", "ㅈ"],
    "ㄳ": ["ㄱ", "ㅅ"],
    "ㄵ": ["ㄴ", "ㅈ"],
    "ㄶ": ["ㄴ", "ㅎ"],
    "ㄺ": ["ㄹ", "ㄱ"],
    "ㄻ": ["ㄹ", "ㅁ"],
    "ㄼ": ["ㄹ", "ㅂ"],
    "ㄽ": ["ㄹ", "ㅅ"],
    "ㄾ": ["ㄹ", "ㅌ"],
    "ㄿ": ["ㄹ", "ㅍ"],
    "ㅀ": ["ㄹ", "ㅎ"],
    "ㅄ": ["ㅂ", "ㅅ"]
  };

  const MERGE_VOWEL_MAP = {
    "ㅗㅏ": "ㅘ",
    "ㅗㅐ": "ㅙ",
    "ㅗㅣ": "ㅚ",
    "ㅜㅓ": "ㅝ",
    "ㅜㅔ": "ㅞ",
    "ㅜㅣ": "ㅟ",
    "ㅡㅣ": "ㅢ"
  };
  const MERGE_DOUBLE_CHO_MAP = {
    "ㄱㄱ": "ㄲ",
    "ㄷㄷ": "ㄸ",
    "ㅂㅂ": "ㅃ",
    "ㅅㅅ": "ㅆ",
    "ㅈㅈ": "ㅉ"
  };
  const MERGE_JONG_MAP = {
    "ㄱㄱ": "ㄲ",
    "ㄱㅅ": "ㄳ",
    "ㄴㅈ": "ㄵ",
    "ㄴㅎ": "ㄶ",
    "ㄹㄱ": "ㄺ",
    "ㄹㅁ": "ㄻ",
    "ㄹㅂ": "ㄼ",
    "ㄹㅅ": "ㄽ",
    "ㄹㅌ": "ㄾ",
    "ㄹㅍ": "ㄿ",
    "ㄹㅎ": "ㅀ",
    "ㅂㅅ": "ㅄ",
    "ㅅㅅ": "ㅆ"
  };
  const SPLIT_COMPOUND_JONG_MAP = {
    "ㄳ": ["ㄱ", "ㅅ"],
    "ㄵ": ["ㄴ", "ㅈ"],
    "ㄶ": ["ㄴ", "ㅎ"],
    "ㄺ": ["ㄹ", "ㄱ"],
    "ㄻ": ["ㄹ", "ㅁ"],
    "ㄼ": ["ㄹ", "ㅂ"],
    "ㄽ": ["ㄹ", "ㅅ"],
    "ㄾ": ["ㄹ", "ㅌ"],
    "ㄿ": ["ㄹ", "ㅍ"],
    "ㅀ": ["ㄹ", "ㅎ"],
    "ㅄ": ["ㅂ", "ㅅ"]
  };

  const HangulUtil = {
    normalize(str) {
      return String(str || "").normalize("NFC").trim();
    },

    isSyllable(ch) {
      if (!ch) return false;
      const code = ch.charCodeAt(0);
      return code >= HANGUL_BASE && code <= HANGUL_END;
    },

    extractChosung(text) {
      const normalized = HangulUtil.normalize(text);
      return Array.from(normalized)
        .map((ch) => {
          if (!HangulUtil.isSyllable(ch)) return ch;
          const idx = Math.floor((ch.charCodeAt(0) - HANGUL_BASE) / 588);
          return CHO_LIST[idx] || ch;
        })
        .join("");
    },

    // 기본 자모 단위로 분해 (ㅘ→ㅗ,ㅏ / ㄲ→ㄱ,ㄱ / ㄳ→ㄱ,ㅅ)
    decomposeToJamo(text) {
      const normalized = HangulUtil.normalize(text);
      const result = [];
      const pushConsonant = (c) => {
        if (SPLIT_CONSONANT_MAP[c]) result.push(...SPLIT_CONSONANT_MAP[c]);
        else result.push(c);
      };
      const pushVowel = (v) => {
        if (SPLIT_VOWEL_MAP[v]) result.push(...SPLIT_VOWEL_MAP[v]);
        else result.push(v);
      };

      for (const ch of normalized) {
        if (HangulUtil.isSyllable(ch)) {
          const offset = ch.charCodeAt(0) - HANGUL_BASE;
          const choIdx = Math.floor(offset / 588);
          const jungIdx = Math.floor((offset % 588) / 28);
          const jongIdx = offset % 28;
          pushConsonant(CHO_LIST[choIdx]);
          pushVowel(JUNG_TABLE[jungIdx]);
          if (jongIdx > 0) {
            pushConsonant(JONG_LIST[jongIdx]);
          }
        } else {
          result.push(ch);
        }
      }
      return result;
    },

    // 복합모음(ㅗ+ㅏ→ㅘ), 쌍자음(ㄱ+ㄱ→ㄲ), 겹받침(ㄱ+ㅅ→ㄳ) 결합 지원 조합기
    composeJamoList(jamoList) {
      let output = "";
      let cho = -1;
      let jung = -1;
      let jong = 0;

      const flush = () => {
        if (cho !== -1 && jung !== -1) {
          output += String.fromCharCode(HANGUL_BASE + cho * 588 + jung * 28 + jong);
        } else if (cho !== -1) {
          output += CHO_LIST[cho];
        } else if (jung !== -1) {
          output += JUNG_TABLE[jung];
        }
        cho = -1;
        jung = -1;
        jong = 0;
      };

      for (const ch of jamoList) {
        const choIdx = CHO_LIST.indexOf(ch);
        const jungIdx = JUNG_TABLE.indexOf(ch);
        const jongIdx = JONG_LIST.indexOf(ch);

        if (jungIdx !== -1) {
          if (cho !== -1 && jung === -1) {
            jung = jungIdx;
          } else if (cho !== -1 && jung !== -1) {
            if (jong > 0) {
              const jongChar = JONG_LIST[jong];
              const splitPair = SPLIT_COMPOUND_JONG_MAP[jongChar];
              if (splitPair) {
                jong = JONG_LIST.indexOf(splitPair[0]);
                flush();
                cho = CHO_LIST.indexOf(splitPair[1]);
                jung = jungIdx;
                continue;
              }
              const carryCho = CHO_LIST.indexOf(jongChar);
              if (carryCho !== -1) {
                jong = 0;
                flush();
                cho = carryCho;
                jung = jungIdx;
                continue;
              }
            }
            // 종성이 없을 때 복합모음 결합 시도 (ㅗ + ㅏ → ㅘ)
            const mergedVowel = MERGE_VOWEL_MAP[JUNG_TABLE[jung] + ch];
            if (mergedVowel) {
              jung = JUNG_TABLE.indexOf(mergedVowel);
              continue;
            }
            flush();
            jung = jungIdx;
          } else if (cho === -1 && jung !== -1) {
            const mergedVowel = MERGE_VOWEL_MAP[JUNG_TABLE[jung] + ch];
            if (mergedVowel) {
              jung = JUNG_TABLE.indexOf(mergedVowel);
              continue;
            }
            flush();
            jung = jungIdx;
          } else {
            flush();
            jung = jungIdx;
          }
        } else if (choIdx !== -1 || jongIdx > 0) {
          if (cho !== -1 && jung === -1) {
            // 초성 위치에서 쌍자음 결합 시도 (ㄱ + ㄱ → ㄲ)
            const mergedCho = MERGE_DOUBLE_CHO_MAP[CHO_LIST[cho] + ch];
            if (mergedCho) {
              cho = CHO_LIST.indexOf(mergedCho);
              continue;
            }
            flush();
            if (choIdx !== -1) cho = choIdx;
            else output += ch;
          } else if (cho !== -1 && jung !== -1 && jong === 0 && jongIdx > 0) {
            jong = jongIdx;
          } else if (cho !== -1 && jung !== -1 && jong > 0) {
            // 종성 위치에서 쌍자음/겹받침 결합 시도 (ㄱ+ㄱ→ㄲ, ㄱ+ㅅ→ㄳ)
            const mergedJong = MERGE_JONG_MAP[JONG_LIST[jong] + ch];
            if (mergedJong) {
              jong = JONG_LIST.indexOf(mergedJong);
              continue;
            }
            flush();
            if (choIdx !== -1) cho = choIdx;
            else output += ch;
          } else if (cho === -1 && jung === -1 && choIdx !== -1) {
            cho = choIdx;
          } else {
            flush();
            if (choIdx !== -1) cho = choIdx;
            else output += ch;
          }
        } else {
          flush();
          output += ch;
        }
      }

      flush();
      return output.normalize("NFC");
    }
  };

  // =========================================================
  // 2. 상태 및 localStorage 관리
  // =========================================================
  let DATA = window.PUZZLE_DATA;
  const STORAGE_KEY_STATS = "kr_layers_stats_v3";
  const STORAGE_KEY_DAILY_PREFIX = "kr_layers_daily_v4_";
  const STORAGE_KEY_SELECTED_PUZZLE = window.PUZZLE_SELECTED_KEY || "kr_layers_selected_puzzle";
  const STORAGE_KEY_ONBOARDING = "kr_layers_onboarding_seen_v1";
  const STORAGE_KEY_SURVEY = "kr_layers_survey_v1";
  const STORAGE_KEY_PREFS = "kr_layers_prefs_v1";
  const STORAGE_KEY_NICKNAME = "kr_layers_nickname_v1";

  function getSupabaseConfig() {
    const cfg = window.SUPABASE_CONFIG;
    if (!cfg || !cfg.url || !cfg.publishableKey) return null;
    return cfg;
  }

  async function supabaseRequest(path, options = {}) {
    const cfg = getSupabaseConfig();
    if (!cfg) return null;
    const headers = Object.assign(
      {
        apikey: cfg.publishableKey,
        "Content-Type": "application/json"
      },
      options.headers || {}
    );
    const res = await fetch(`${cfg.url}/rest/v1/${path}`, {
      ...options,
      headers
    });
    if (!res.ok) {
      throw new Error(`Supabase HTTP ${res.status}`);
    }
    if (res.status === 204) return null;
    const text = await res.text();
    return text ? JSON.parse(text) : null;
  }

  async function loadGlobalStatsAndLeaderboard() {
    const gWrap = $("global-stats-grid");
    const lWrap = $("leaderboard-list");
    if (!gWrap || !lWrap) return;

    if (!getSupabaseConfig()) {
      gWrap.innerHTML = `<p class="lb-empty">Supabase 설정이 필요합니다.</p>`;
      lWrap.innerHTML = `<p class="lb-empty">Supabase 설정이 필요합니다.</p>`;
      return;
    }

    const pid = encodeURIComponent(DATA.id || DATA.date);
    gWrap.innerHTML = `<p class="lb-empty">불러오는 중...</p>`;
    lWrap.innerHTML = `<p class="lb-empty">불러오는 중...</p>`;

    try {
      const [statsRows, scoreRows] = await Promise.all([
        supabaseRequest(`puzzle_stats_view?puzzle_id=eq.${pid}&select=*`),
        supabaseRequest(`puzzle_scores?puzzle_id=eq.${pid}&status=eq.won&order=mistakes.asc,elapsed_sec.asc&limit=10&select=nickname,mistakes,elapsed_sec,used_hint`)
      ]);

      const st = Array.isArray(statsRows) && statsRows[0] ? statsRows[0] : null;
      if (!st) {
        gWrap.innerHTML = `<p class="lb-empty" style="grid-column:1/-1;">아직 등록된 기록이 없습니다. 첫 번째 기록을 남겨보세요!</p>`;
      } else {
        const items = [
          { label: "도전 수", value: `${st.total_attempts}회` },
          { label: "클리어율", value: `${st.clear_rate ?? 0}%` },
          { label: "평균 오답", value: `${st.avg_mistakes ?? "-"}` },
          { label: "평균 시간", value: st.avg_elapsed_sec ? formatDuration(st.avg_elapsed_sec) : "-" }
        ];
        gWrap.innerHTML = items
          .map((i) => `<div class="kpi-tile"><span class="kpi-value">${i.value}</span><span class="kpi-label">${i.label}</span></div>`)
          .join("");
      }

      if (!Array.isArray(scoreRows) || scoreRows.length === 0) {
        lWrap.innerHTML = `<p class="lb-empty">아직 랭킹이 비어 있습니다. 클리어 후 등록해 보세요!</p>`;
      } else {
        lWrap.innerHTML = "";
        scoreRows.forEach((row, idx) => {
          const el = document.createElement("div");
          el.className = "lb-row";
          const rank = document.createElement("span");
          rank.className = "lb-rank";
          rank.textContent = idx === 0 ? "🥇" : idx === 1 ? "🥈" : idx === 2 ? "🥉" : String(idx + 1);
          const name = document.createElement("span");
          name.className = "lb-name";
          name.textContent = row.nickname || "익명";
          const meta = document.createElement("span");
          meta.className = "lb-meta";
          meta.textContent = `오답 ${row.mistakes} · ${formatDuration(row.elapsed_sec)}${row.used_hint ? " · 힌트" : ""}`;
          el.appendChild(rank);
          el.appendChild(name);
          el.appendChild(meta);
          lWrap.appendChild(el);
        });
      }
    } catch (_) {
      gWrap.innerHTML = `<p class="lb-empty" style="grid-column:1/-1;">전체 통계를 불러오지 못했습니다.</p>`;
      lWrap.innerHTML = `<p class="lb-empty">랭킹을 불러오지 못했습니다.</p>`;
    }
  }

  async function submitLeaderboardScore() {
    const input = $("lb-nickname-input");
    const btn = $("lb-submit-btn");
    if (!input || !btn) return;
    if (state.daily.final.status !== "won") return;

    const nickname = HangulUtil.normalize(input.value).slice(0, 16);
    if (!nickname) {
      setFeedback("lb-submit-feedback", "닉네임을 입력해 주세요.", "warning");
      return;
    }

    try {
      localStorage.setItem(STORAGE_KEY_NICKNAME, nickname);
    } catch (_) {
      // ignore
    }

    btn.disabled = true;
    try {
      await supabaseRequest("puzzle_scores", {
        method: "POST",
        headers: { Prefer: "return=minimal" },
        body: JSON.stringify({
          puzzle_id: DATA.id || DATA.date,
          nickname,
          status: "won",
          mistakes: Math.min(10, Math.max(0, Number(state.daily.final.mistakes) || 0)),
          elapsed_sec: Math.min(86400, Math.max(1, Math.floor(Number(state.daily.elapsedSec) || 1))),
          used_hint: Boolean(state.daily.usedAnyHint)
        })
      });
      state.daily.final.submittedLeaderboard = true;
      saveDaily();
      setFeedback("lb-submit-feedback", `"${nickname}" 기록이 실시간 랭킹에 등록되었습니다!`, "success");
    } catch (_) {
      btn.disabled = false;
      setFeedback("lb-submit-feedback", "랭킹 등록에 실패했습니다. 잠시 후 다시 시도해 주세요.", "error");
    }
  }

  const BADGE_DEFS = [
    { id: "first_clear", icon: "🎉", name: "첫 클리어", desc: "첫 퍼즐 해결" },
    { id: "streak_3", icon: "🔥", name: "3연승 달성", desc: "연속 3회 클리어" },
    { id: "streak_7", icon: "👑", name: "7연승 달성", desc: "연속 7회 클리어" },
    { id: "perfect", icon: "💎", name: "무실수 퍼펙트", desc: "보드 오답 0회" },
    { id: "no_hint", icon: "🧠", name: "노힌트 마스터", desc: "자모·단어찾기 힌트 미사용" },
    { id: "cw_oneshot", icon: "✏️", name: "가로세로 원샷", desc: "가로세로 오답 0회" },
    { id: "speed_3m", icon: "⚡", name: "스피드 러너", desc: "3분 이내 클리어" },
    { id: "all_clear", icon: "🏆", name: "전 퍼즐 제패", desc: "수록 퍼즐 모두 클리어" }
  ];

  let prefs = { theme: "light", sound: true };
  let audioCtx = null;
  let timerInterval = null;

  function loadPrefs() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_PREFS);
      if (!raw) return { theme: "light", sound: true };
      return Object.assign({ theme: "light", sound: true }, JSON.parse(raw));
    } catch (_) {
      return { theme: "light", sound: true };
    }
  }

  function savePrefs() {
    try {
      localStorage.setItem(STORAGE_KEY_PREFS, JSON.stringify(prefs));
    } catch (_) {
      // ignore
    }
  }

  function applyPrefs() {
    document.body.classList.toggle("theme-dark", prefs.theme === "dark");
    const themeBtn = document.getElementById("theme-toggle-btn");
    const soundBtn = document.getElementById("sound-toggle-btn");
    if (themeBtn) themeBtn.textContent = prefs.theme === "dark" ? "☀️" : "🌙";
    if (soundBtn) soundBtn.textContent = prefs.sound ? "🔊" : "🔇";
  }

  function playSound(kind) {
    if (!prefs.sound) return;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === "suspended") audioCtx.resume();
      const now = audioCtx.currentTime;
      const tone = (freq, start, dur, type = "sine", vol = 0.08) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, now + start);
        gain.gain.setValueAtTime(vol, now + start);
        gain.gain.exponentialRampToValueAtTime(0.001, now + start + dur);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now + start);
        osc.stop(now + start + dur);
      };
      if (kind === "unlock") {
        tone(523.25, 0, 0.12);
        tone(659.25, 0.09, 0.16);
      } else if (kind === "win") {
        tone(523.25, 0, 0.12);
        tone(659.25, 0.1, 0.12);
        tone(783.99, 0.2, 0.16);
        tone(1046.5, 0.32, 0.28);
      } else if (kind === "error") {
        tone(190, 0, 0.14, "triangle", 0.09);
        tone(150, 0.1, 0.16, "triangle", 0.08);
      }
    } catch (_) {
      // ignore
    }
  }

  function formatDuration(sec) {
    const s = Math.max(0, Math.floor(Number(sec) || 0));
    const mm = String(Math.floor(s / 60)).padStart(2, "0");
    const ss = String(s % 60).padStart(2, "0");
    return `${mm}:${ss}`;
  }
  const MINIGAME_ORDER = ["jamoMix", "chosung", "crossword", "commonChar", "wordSearch"];
  const MINIGAME_LABELS = {
    jamoMix: "① 자모 섞기",
    chosung: "② 초성 퀴즈",
    crossword: "③ 가로세로",
    commonChar: "④ 공통 글자",
    wordSearch: "⑤ 단어 찾기"
  };

  function getActiveMinigameKeys() {
    return MINIGAME_ORDER.filter((key) => Boolean(DATA && DATA.minigames && DATA.minigames[key]));
  }

  function getTodayKey() {
    const keyPart = DATA && (DATA.id || DATA.date) ? (DATA.id || DATA.date) : "default";
    return STORAGE_KEY_DAILY_PREFIX + keyPart;
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function getAllBoardWords() {
    return DATA.finalBoard.groups.flatMap((g) => g.words.map((w) => HangulUtil.normalize(w)));
  }

  function getWordToMinigameMap() {
    const map = {};
    getActiveMinigameKeys().forEach((key) => {
      map[HangulUtil.normalize(DATA.minigames[key].unlockWord)] = key;
    });
    return map;
  }

  function createDefaultStats() {
    return {
      streak: 0,
      bestStreak: 0,
      clears: 0,
      attempts: 0,
      lastClearedDate: null,
      mistakeDist: { "0": 0, "1": 0, "2": 0, "3": 0, fail: 0 },
      totalClearSec: 0,
      bestClearSec: null,
      badges: []
    };
  }

  function loadStats() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_STATS);
      if (!raw) return createDefaultStats();
      const base = createDefaultStats();
      const parsed = JSON.parse(raw);
      return Object.assign(base, parsed, {
        mistakeDist: Object.assign(base.mistakeDist, parsed.mistakeDist || {}),
        badges: Array.isArray(parsed.badges) ? parsed.badges : []
      });
    } catch (_) {
      return createDefaultStats();
    }
  }

  function saveStats() {
    try {
      localStorage.setItem(STORAGE_KEY_STATS, JSON.stringify(state.stats));
    } catch (_) {
      // ignore
    }
  }

  function createDefaultDaily() {
    return {
      date: DATA.date,
      revision: DATA.revision || null,
      unlocked: {
        jamoMix: false,
        chosung: false,
        crossword: false,
        commonChar: false,
        wordSearch: false
      },
      progress: {
        jamoMix: 0,
        chosung: 0,
        commonChar: 0
      },
      crosswordSolvedIds: [],
      crosswordWrongCounts: {},
      elapsedSec: 0,
      usedAnyHint: false,
      final: {
        solvedGroupIndices: [],
        guessHistory: [],
        mistakes: 0,
        status: "playing",
        wordOrder: [],
        recordedClear: false
      }
    };
  }

  function loadDaily() {
    const fallback = createDefaultDaily();
    try {
      const raw = localStorage.getItem(getTodayKey());
      if (!raw) {
        fallback.final.wordOrder = shuffleArray(getAllBoardWords());
        return fallback;
      }
      const parsed = JSON.parse(raw);

      // 1) 퍼즐 리비전 해시 불일치 시(단어·힌트·정답 변경) 구 캐시 폐기
      if (DATA.revision && parsed.revision !== DATA.revision) {
        return resetStaleCache(fallback);
      }

      const merged = {
        date: DATA.date,
        revision: DATA.revision || null,
        unlocked: Object.assign(fallback.unlocked, parsed.unlocked || {}),
        progress: Object.assign(fallback.progress, parsed.progress || {}),
        crosswordSolvedIds: Array.isArray(parsed.crosswordSolvedIds) ? parsed.crosswordSolvedIds : [],
        crosswordWrongCounts: parsed.crosswordWrongCounts && typeof parsed.crosswordWrongCounts === "object"
          ? parsed.crosswordWrongCounts
          : {},
        final: Object.assign(fallback.final, parsed.final || {})
      };

      // 2) 보드 16단어 집합 불일치 시 구 캐시 폐기
      const currentWords = getAllBoardWords();
      const currentSet = new Set(currentWords);
      const savedOrder = Array.isArray(merged.final.wordOrder) ? merged.final.wordOrder : [];
      const orderMatches =
        savedOrder.length === currentWords.length &&
        savedOrder.every((w) => currentSet.has(HangulUtil.normalize(w)));
      if (!orderMatches) {
        return resetStaleCache(fallback);
      }

      // 3) 그룹 인덱스·가로세로 ID 범위 무결성 방어
      const groupCount = DATA.finalBoard.groups.length;
      if (!Array.isArray(merged.final.solvedGroupIndices) ||
          merged.final.solvedGroupIndices.some((i) => !Number.isInteger(i) || i < 0 || i >= groupCount)) {
        return resetStaleCache(fallback);
      }
      const validClueIds = new Set((DATA.minigames.crossword?.clues || []).map((c) => c.id));
      merged.crosswordSolvedIds = merged.crosswordSolvedIds.filter((id) => validClueIds.has(id));

      return merged;
    } catch (_) {
      fallback.final.wordOrder = shuffleArray(getAllBoardWords());
      return fallback;
    }
  }

  function resetStaleCache(fallback) {
    fallback.final.wordOrder = shuffleArray(getAllBoardWords());
    try {
      localStorage.setItem(getTodayKey(), JSON.stringify(fallback));
    } catch (_) {
      // ignore
    }
    return fallback;
  }

  function saveDaily() {
    try {
      localStorage.setItem(getTodayKey(), JSON.stringify(state.daily));
    } catch (_) {
      // ignore
    }
  }

  function getPrevDateString(dateStr) {
    const d = new Date(dateStr + "T00:00:00");
    if (Number.isNaN(d.getTime())) return null;
    d.setDate(d.getDate() - 1);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function recordDailyClear() {
    if (state.daily.final.recordedClear) return;
    state.daily.final.recordedClear = true;
    const prevDate = getPrevDateString(DATA.date);
    if (state.stats.lastClearedDate === DATA.date) {
      // already recorded today
    } else if (state.stats.lastClearedDate === prevDate) {
      state.stats.streak += 1;
      state.stats.clears += 1;
      state.stats.lastClearedDate = DATA.date;
    } else {
      state.stats.streak = 1;
      state.stats.clears += 1;
      state.stats.lastClearedDate = DATA.date;
    }
    state.stats.attempts = (state.stats.attempts || 0) + 1;
    state.stats.bestStreak = Math.max(state.stats.bestStreak || 0, state.stats.streak);

    const mKey = String(Math.min(3, Math.max(0, state.daily.final.mistakes || 0)));
    state.stats.mistakeDist[mKey] = (state.stats.mistakeDist[mKey] || 0) + 1;

    const elapsed = Math.max(1, Math.floor(Number(state.daily.elapsedSec) || 0));
    state.stats.totalClearSec = (state.stats.totalClearSec || 0) + elapsed;
    if (state.stats.bestClearSec === null || elapsed < state.stats.bestClearSec) {
      state.stats.bestClearSec = elapsed;
    }

    // 업적 판정
    const earned = new Set(state.stats.badges || []);
    earned.add("first_clear");
    if (state.stats.streak >= 3) earned.add("streak_3");
    if (state.stats.streak >= 7) earned.add("streak_7");
    if ((state.daily.final.mistakes || 0) === 0) earned.add("perfect");
    if (!state.daily.usedAnyHint) earned.add("no_hint");
    const cwWrongs = Object.values(state.daily.crosswordWrongCounts || {}).reduce((a, b) => a + (Number(b) || 0), 0);
    if (cwWrongs === 0) earned.add("cw_oneshot");
    if (elapsed <= 180) earned.add("speed_3m");
    const archive = getPuzzleArchive();
    if (archive.length > 0 && archive.every((p) => p.id === DATA.id || isPuzzleCleared(p))) {
      earned.add("all_clear");
    }
    state.stats.badges = [...earned];

    saveStats();
    saveDaily();
    playSound("win");
    renderHeaderStats();
    renderPuzzleSwitcher();
  }

  function recordDailyLoss() {
    if (state.daily.final.recordedLoss) return;
    state.daily.final.recordedLoss = true;
    state.stats.attempts = (state.stats.attempts || 0) + 1;
    state.stats.mistakeDist.fail = (state.stats.mistakeDist.fail || 0) + 1;
    state.stats.streak = 0;
    saveStats();
    saveDaily();
    renderHeaderStats();
  }

  function startTimer() {
    if (timerInterval) clearInterval(timerInterval);
    timerInterval = setInterval(() => {
      if (document.hidden) return;
      if (!state.daily || state.daily.final.status !== "playing") return;
      state.daily.elapsedSec = (Number(state.daily.elapsedSec) || 0) + 1;
      const timerEl = $("stat-timer");
      if (timerEl) timerEl.textContent = formatDuration(state.daily.elapsedSec);
      if (state.daily.elapsedSec % 5 === 0) saveDaily();
    }, 1000);
  }

  function renderStatsModal() {
    const kpiWrap = $("stats-kpi-grid");
    const distWrap = $("stats-dist");
    const badgeWrap = $("badges-grid");
    const badgeProg = $("stats-badge-progress");
    if (!kpiWrap || !distWrap || !badgeWrap) return;

    const attempts = state.stats.attempts || 0;
    const clears = state.stats.clears || 0;
    const winRate = attempts > 0 ? Math.round((clears / attempts) * 100) : 0;
    const avgSec = clears > 0 ? Math.round((state.stats.totalClearSec || 0) / clears) : null;

    const kpis = [
      { label: "총 클리어", value: `${clears}회` },
      { label: "승률", value: `${winRate}%` },
      { label: "현재 연승", value: `${state.stats.streak || 0}일` },
      { label: "최장 연승", value: `${state.stats.bestStreak || 0}일` },
      { label: "평균 시간", value: avgSec !== null ? formatDuration(avgSec) : "-" },
      { label: "최단 기록", value: state.stats.bestClearSec !== null ? formatDuration(state.stats.bestClearSec) : "-" }
    ];
    kpiWrap.innerHTML = kpis
      .map((k) => `<div class="kpi-tile"><span class="kpi-value">${k.value}</span><span class="kpi-label">${k.label}</span></div>`)
      .join("");

    const dist = state.stats.mistakeDist || { "0": 0, "1": 0, "2": 0, "3": 0, fail: 0 };
    const rows = [
      { key: "0", label: "0오답", cls: "" },
      { key: "1", label: "1오답", cls: "" },
      { key: "2", label: "2오답", cls: "" },
      { key: "3", label: "3오답", cls: "" },
      { key: "fail", label: "실패", cls: "is-fail" }
    ];
    const maxVal = Math.max(1, ...rows.map((r) => Number(dist[r.key]) || 0));
    distWrap.innerHTML = rows
      .map((r) => {
        const val = Number(dist[r.key]) || 0;
        const pct = val > 0 ? Math.max(12, Math.round((val / maxVal) * 100)) : 8;
        const zeroCls = val === 0 ? " is-zero" : "";
        return `<div class="dist-row"><span class="dist-label">${r.label}</span><div class="dist-bar-wrap"><div class="dist-bar ${r.cls}${zeroCls}" style="width:${pct}%">${val}</div></div></div>`;
      })
      .join("");

    const earnedSet = new Set(state.stats.badges || []);
    if (badgeProg) badgeProg.textContent = `${earnedSet.size} / ${BADGE_DEFS.length}`;
    badgeWrap.innerHTML = BADGE_DEFS
      .map((b) => `
        <div class="badge-item${earnedSet.has(b.id) ? " is-earned" : ""}">
          <span class="badge-icon">${b.icon}</span>
          <span class="badge-meta">
            <span class="badge-name">${b.name}</span>
            <span class="badge-desc">${b.desc}</span>
          </span>
        </div>
      `)
      .join("");
  }

  const state = {
    stats: loadStats(),
    daily: null,
    activeModalGame: null,
    wordToMinigame: {},
    jamo: {
      roundLoaded: -1,
      pool: [],
      selectedIndices: [],
      hintShown: false
    },
    cw: {
      activeClueId: null,
      gridCells: []
    },
    ws: {
      puzzleKey: null,
      size: 4,
      grid: [],
      answerPath: [],
      selectedPath: [],
      hintShown: false
    },
    selectedWords: []
  };

  // =========================================================
  // 3. DOM 헬퍼 및 IME 안전 처리
  // =========================================================
  const $ = (id) => document.getElementById(id);

  function setFeedback(elId, message, type) {
    const el = $(elId);
    if (!el) return;
    el.textContent = message;
    el.className = "feedback";
    if (message) {
      el.classList.add("is-visible");
      if (type) el.classList.add(type);
    }
  }

  function renderRoundDots(containerId, total, currentIdx, isAllDone) {
    const wrap = $(containerId);
    if (!wrap) return;
    wrap.innerHTML = "";
    if (total <= 1) return;
    for (let i = 0; i < total; i += 1) {
      const dot = document.createElement("span");
      dot.className = "round-dot";
      if (isAllDone || i < currentIdx) {
        dot.classList.add("is-done");
      } else if (i === currentIdx) {
        dot.classList.add("is-current");
      }
      wrap.appendChild(dot);
    }
  }

  function attachImeSafeEnter(inputEl, onSubmit) {
    let isComposing = false;
    inputEl.addEventListener("compositionstart", () => {
      isComposing = true;
    });
    inputEl.addEventListener("compositionend", () => {
      isComposing = false;
    });
    inputEl.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && (isComposing || e.isComposing || e.keyCode === 229)) {
        e.preventDefault();
      }
    });
    if (inputEl.form) {
      inputEl.form.addEventListener("submit", (e) => {
        e.preventDefault();
        if (isComposing) return;
        onSubmit();
      });
    }
  }

  function getUnlockedCount() {
    return getActiveMinigameKeys().filter((key) => state.daily.unlocked[key]).length;
  }

  // 자연스러운 한국어 조사 선택 유틸 (예: josa("도깨비", "이/가") → "가")
  function josa(word, pair) {
    const clean = HangulUtil.normalize(word);
    if (!clean) return pair.split("/")[0];
    const lastChar = clean[clean.length - 1];
    const code = lastChar.charCodeAt(0);
    const hasBatchim = code >= HANGUL_BASE && code <= HANGUL_END
      ? (code - HANGUL_BASE) % 28 !== 0
      : false;
    const [withBatchim, withoutBatchim] = pair.split("/");
    return hasBatchim ? withBatchim : withoutBatchim;
  }

  function isDevMode() {
    try {
      const params = new URLSearchParams(window.location.search);
      return params.get("dev") === "1";
    } catch (_) {
      return false;
    }
  }

  function renderHeaderStats() {
    const archive = getPuzzleArchive();
    const currentIdx = Math.max(0, archive.findIndex((p) => p.id === DATA.id));
    const metaParts = [DATA.date];
    if (isDevMode()) {
      if (DATA.id) metaParts.push(DATA.id);
      if (typeof DATA.score === "number") metaParts.push(`미끼 점수 ${DATA.score}`);
    } else {
      metaParts.push(`${currentIdx + 1}번 퍼즐`);
    }
    $("puzzle-date").textContent = metaParts.join(" · ");
    const timerEl = $("stat-timer");
    if (timerEl) timerEl.textContent = formatDuration(state.daily ? state.daily.elapsedSec : 0);
    $("stat-unlocked").textContent = `${getUnlockedCount()} / ${getActiveMinigameKeys().length}`;
    $("stat-streak").textContent = `${state.stats.streak}일`;
    $("stat-clears").textContent = `${state.stats.clears}회`;
  }

  // =========================================================
  // 4. 모달 제어
  // =========================================================
  function updateModalHeader(gameKey) {
    const cfg = DATA.minigames[gameKey];
    $("modal-game-badge").textContent = MINIGAME_LABELS[gameKey];

    if (gameKey === "crossword") {
      const verticalClues = cfg.clues.filter((c) => c.direction === "down");
      const solvedVerticals = verticalClues.filter((c) =>
        state.daily.crosswordSolvedIds.includes(c.id)
      ).length;
      const doneAll = state.daily.unlocked.crossword;
      $("modal-progress").textContent = doneAll
        ? "완료"
        : `세로 ${solvedVerticals} / ${verticalClues.length}`;
    } else if (gameKey === "wordSearch") {
      const len = Array.from(HangulUtil.normalize(cfg.unlockWord)).length;
      $("modal-progress").textContent = state.daily.unlocked.wordSearch ? "완료" : `${len}글자 찾기`;
    } else {
      const total = cfg.rounds.length;
      const solved = state.daily.unlocked[gameKey];
      const cur = Math.min(state.daily.progress[gameKey] + 1, total);
      $("modal-progress").textContent = solved ? `완료 (${total}/${total})` : `문제 ${cur} / ${total}`;
    }

    $("modal-unlocked-footer").classList.toggle("hidden", !state.daily.unlocked[gameKey]);
  }

  function openMinigameModal(gameKey) {
    state.activeModalGame = gameKey;
    MINIGAME_ORDER.forEach((key) => {
      const viewEl = $(`game-${key}`);
      if (viewEl) viewEl.classList.toggle("hidden", key !== gameKey);
    });
    $("minigame-modal").classList.remove("hidden");
    updateModalHeader(gameKey);

    if (gameKey === "jamoMix") {
      ensureJamoPoolForRound();
      renderJamoGame();
      if (!state.daily.unlocked.jamoMix) $("jamo-input").focus();
    } else if (gameKey === "chosung") {
      renderChosungGame();
      if (!state.daily.unlocked.chosung) $("chosung-input").focus();
    } else if (gameKey === "crossword") {
      renderCrosswordGame();
      if (!state.daily.unlocked.crossword && !$("cw-input").disabled) $("cw-input").focus();
    } else if (gameKey === "commonChar") {
      renderCommonCharGame();
      if (!state.daily.unlocked.commonChar) $("common-input").focus();
    } else if (gameKey === "wordSearch") {
      ensureWordSearchGrid();
      renderWordSearchGame();
    }
  }

  function closeMinigameModal() {
    state.activeModalGame = null;
    $("minigame-modal").classList.add("hidden");
    renderFinalBoard();
  }

  function markMinigameUnlocked(key) {
    state.daily.unlocked[key] = true;
    saveDaily();
    playSound("unlock");
    renderHeaderStats();
    updateModalHeader(key);
    renderFinalBoard();
  }

  // =========================================================
  // 5. ① 자모 섞기 (힌트 없음 + 복합모음/쌍자음/겹받침 분해·결합)
  // =========================================================
  function getJamoRound() {
    const rounds = DATA.minigames.jamoMix.rounds;
    const idx = Math.min(state.daily.progress.jamoMix, rounds.length - 1);
    return { idx, total: rounds.length, data: rounds[idx] };
  }

  function initJamoPool(word) {
    const jamos = HangulUtil.decomposeToJamo(word);
    let shuffled = shuffleArray(jamos);
    if (shuffled.length > 1 && shuffled.join("") === jamos.join("")) {
      shuffled = shuffleArray(jamos);
    }
    state.jamo.pool = shuffled;
    state.jamo.selectedIndices = [];
  }

  function ensureJamoPoolForRound() {
    const { idx, data } = getJamoRound();
    if (state.jamo.roundLoaded !== idx) {
      state.jamo.roundLoaded = idx;
      state.jamo.hintShown = false;
      initJamoPool(data.answer);
      $("jamo-input").value = "";
      setFeedback("jamo-feedback", "", "");
    }
  }

  function renderJamoGame() {
    const cfg = DATA.minigames.jamoMix;
    const solved = state.daily.unlocked.jamoMix;
    const { idx, total } = getJamoRound();

    $("jamo-subtitle").textContent = cfg.subtitle;
    $("jamo-solved-pill").classList.toggle("hidden", !solved);
    $("jamo-input").disabled = solved;
    $("jamo-submit-btn").disabled = solved;
    $("jamo-clear-btn").disabled = solved;
    $("jamo-shuffle-btn").disabled = solved;
    const jamoHintBtn = $("jamo-hint-btn");
    const jamoMeaning = $("jamo-meaning");
    if (jamoHintBtn) {
      jamoHintBtn.disabled = solved || state.jamo.hintShown;
      jamoHintBtn.textContent = state.jamo.hintShown ? "의미 힌트 표시됨" : "의미 힌트 보기";
    }
    if (jamoMeaning) {
      const showMeaning = solved || state.jamo.hintShown;
      jamoMeaning.classList.toggle("hidden", !showMeaning);
      jamoMeaning.textContent = solved
        ? `해금된 핵심 단어: ${cfg.unlockWord}`
        : `힌트: ${cfg.hint || "단어의 뜻을 떠올리며 자모를 조합해 보세요."}`;
    }

    renderRoundDots("jamo-round-dots", total, idx, solved);

    const selectedJamos = state.jamo.selectedIndices.map((i) => state.jamo.pool[i]);
    const composed = HangulUtil.composeJamoList(selectedJamos);
    $("jamo-composed").textContent = solved ? cfg.unlockWord : (composed || "-");

    const chipsWrap = $("jamo-selected-chips");
    chipsWrap.innerHTML = "";
    if (!solved) {
      state.jamo.selectedIndices.forEach((poolIdx, orderIdx) => {
        const chip = document.createElement("button");
        chip.type = "button";
        chip.className = "jamo-selected-chip";
        chip.textContent = state.jamo.pool[poolIdx];
        chip.title = "클릭하여 제거";
        chip.addEventListener("click", () => {
          state.jamo.selectedIndices.splice(orderIdx, 1);
          const nextJamos = state.jamo.selectedIndices.map((i) => state.jamo.pool[i]);
          $("jamo-input").value = HangulUtil.composeJamoList(nextJamos);
          renderJamoGame();
        });
        chipsWrap.appendChild(chip);
      });
    }

    const poolWrap = $("jamo-pool");
    poolWrap.innerHTML = "";
    state.jamo.pool.forEach((jamo, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      const used = state.jamo.selectedIndices.includes(i);
      btn.className = `jamo-tile${used ? " is-used" : ""}`;
      btn.textContent = jamo;
      btn.disabled = solved || used;
      btn.addEventListener("click", () => {
        state.jamo.selectedIndices.push(i);
        const nextJamos = state.jamo.selectedIndices.map((k) => state.jamo.pool[k]);
        $("jamo-input").value = HangulUtil.composeJamoList(nextJamos);
        setFeedback("jamo-feedback", "", "");
        renderJamoGame();
      });
      poolWrap.appendChild(btn);
    });

    if (solved) {
      $("jamo-input").value = cfg.unlockWord;
      setFeedback("jamo-feedback", `"${cfg.unlockWord}"${josa(cfg.unlockWord, "이/가")} 해금되었습니다.`, "success");
    }
  }

  function submitJamo() {
    if (state.daily.unlocked.jamoMix) return;
    const cfg = DATA.minigames.jamoMix;
    const { idx, total, data } = getJamoRound();
    const typed = HangulUtil.normalize($("jamo-input").value);
    const composed = HangulUtil.composeJamoList(
      state.jamo.selectedIndices.map((i) => state.jamo.pool[i])
    );
    const candidate = typed || composed;

    if (!candidate) {
      setFeedback("jamo-feedback", "자모를 조합하거나 단어를 입력해 주세요.", "warning");
      return;
    }

    if (candidate === HangulUtil.normalize(data.answer)) {
      if (idx + 1 >= total) {
        state.daily.progress.jamoMix = total;
        markMinigameUnlocked("jamoMix");
        renderJamoGame();
      } else {
        state.daily.progress.jamoMix = idx + 1;
        saveDaily();
        ensureJamoPoolForRound();
        updateModalHeader("jamoMix");
        setFeedback("jamo-feedback", `"${data.answer}" 정답! 다음 문제(${idx + 2}/${total})로 넘어갑니다.`, "success");
        renderJamoGame();
        $("jamo-input").focus();
      }
    } else {
      setFeedback("jamo-feedback", `"${candidate}"${josa(candidate, "은/는")} 정답이 아닙니다. 다시 조합해 보세요!`, "error");
    }
  }

  // =========================================================
  // 6. ② 초성 퀴즈 (1문제 바로 해금)
  // =========================================================
  function getChosungRound() {
    const rounds = DATA.minigames.chosung.rounds;
    const idx = Math.min(state.daily.progress.chosung, rounds.length - 1);
    return { idx, total: rounds.length, data: rounds[idx] };
  }

  function renderChosungGame() {
    const cfg = DATA.minigames.chosung;
    const solved = state.daily.unlocked.chosung;
    const { idx, total, data } = getChosungRound();
    const chosungStr = data.chosung || HangulUtil.extractChosung(data.answer);

    $("chosung-subtitle").textContent = cfg.subtitle;
    $("chosung-meaning").textContent = solved ? `해금된 핵심 단어: ${cfg.unlockWord}` : `힌트: ${data.hint}`;
    $("chosung-solved-pill").classList.toggle("hidden", !solved);
    $("chosung-input").disabled = solved;
    $("chosung-submit-btn").disabled = solved;

    renderRoundDots("chosung-round-dots", total, idx, solved);

    const tilesWrap = $("chosung-tiles");
    tilesWrap.innerHTML = "";
    const chars = solved ? Array.from(cfg.unlockWord) : Array.from(chosungStr);
    chars.forEach((ch) => {
      const tile = document.createElement("span");
      tile.className = "chosung-tile";
      tile.textContent = ch;
      tilesWrap.appendChild(tile);
    });

    if (solved) {
      $("chosung-input").value = cfg.unlockWord;
      setFeedback("chosung-feedback", `"${cfg.unlockWord}"${josa(cfg.unlockWord, "이/가")} 해금되었습니다.`, "success");
    } else {
      $("chosung-input").value = "";
    }
  }

  function submitChosung() {
    if (state.daily.unlocked.chosung) return;
    const cfg = DATA.minigames.chosung;
    const { idx, total, data } = getChosungRound();
    const guess = HangulUtil.normalize($("chosung-input").value);

    if (!guess) {
      setFeedback("chosung-feedback", "단어를 입력한 뒤 제출해 주세요.", "warning");
      return;
    }

    if (guess === HangulUtil.normalize(data.answer)) {
      $("chosung-input").value = "";
      if (idx + 1 >= total) {
        state.daily.progress.chosung = total;
        markMinigameUnlocked("chosung");
        renderChosungGame();
      } else {
        state.daily.progress.chosung = idx + 1;
        saveDaily();
        updateModalHeader("chosung");
        renderChosungGame();
        $("chosung-input").focus();
      }
    } else {
      setFeedback("chosung-feedback", `"${guess}"${josa(guess, "은/는")} 정답이 아닙니다. 다시 도전해 보세요!`, "error");
    }
  }

  // =========================================================
  // 7. ③ 미니 가로세로 (가로 1 + 교차 세로 여러 개, 세로 완료 시 가로 힌트 공개)
  // =========================================================
  function getClueCoords(clue) {
    return Array.from(HangulUtil.normalize(clue.answer)).map((ch, idx) => ({
      row: clue.direction === "across" ? clue.row : clue.row + idx,
      col: clue.direction === "across" ? clue.col + idx : clue.col,
      char: ch
    }));
  }

  function getCrosswordDimensions() {
    const cfg = DATA.minigames.crossword;
    return {
      rows: cfg.rows || cfg.size,
      cols: cfg.cols || cfg.size
    };
  }

  function areAllVerticalsSolved() {
    const cfg = DATA.minigames.crossword;
    return cfg.clues
      .filter((c) => c.direction === "down")
      .every((c) => state.daily.crosswordSolvedIds.includes(c.id));
  }

  function buildCrosswordGrid() {
    const cfg = DATA.minigames.crossword;
    const { rows, cols } = getCrosswordDimensions();
    const grid = Array.from({ length: rows }, () =>
      Array.from({ length: cols }, () => ({
        isBlock: true,
        answerChar: "",
        number: null,
        clueIds: [],
        isUnlockTarget: false
      }))
    );

    cfg.clues.forEach((clue) => {
      getClueCoords(clue).forEach((pt, idx) => {
        const cell = grid[pt.row][pt.col];
        cell.isBlock = false;
        cell.answerChar = pt.char;
        if (!cell.clueIds.includes(clue.id)) {
          cell.clueIds.push(clue.id);
        }
        if (idx === 0 && cell.number === null) {
          cell.number = clue.number;
        }
        if (clue.isUnlockTarget) {
          cell.isUnlockTarget = true;
        }
      });
    });

    state.cw.gridCells = grid;
    // 초기 선택은 첫 번째 세로 단어로 시작
    const firstVertical = cfg.clues.find((c) => c.direction === "down") || cfg.clues[0];
    if (!state.cw.activeClueId && firstVertical) {
      state.cw.activeClueId = firstVertical.id;
    }
  }

  function getActiveClue() {
    return DATA.minigames.crossword.clues.find((c) => c.id === state.cw.activeClueId) || null;
  }

  function isCellSolved(row, col) {
    return state.cw.gridCells[row][col].clueIds.some((cid) =>
      state.daily.crosswordSolvedIds.includes(cid)
    );
  }

  function renderCrosswordGame() {
    const cfg = DATA.minigames.crossword;
    const solved = state.daily.unlocked.crossword;
    const { rows, cols } = getCrosswordDimensions();
    const verticalsDone = areAllVerticalsSolved();
    const acrossLocked = Boolean(cfg.unlockAcrossHintAfterVerticals && !verticalsDone);
    const activeClue = getActiveClue();
    const activeCoords = activeClue ? getClueCoords(activeClue) : [];
    const cellSize = window.innerWidth <= 680 ? 52 : 58;

    const verticalCountForNote = cfg.clues.filter((c) => c.direction === "down").length;
    $("cw-subtitle").textContent = cfg.subtitle;
    $("cw-solved-pill").classList.toggle("hidden", !solved);
    $("cw-rule-note").textContent = acrossLocked
      ? `세로 단어 ${verticalCountForNote}개를 모두 맞히면 가로(해금 단어)가 자동 완성됩니다.`
      : `모든 글자가 완성되었습니다! 해금 단어: "${cfg.unlockWord}"`;

    const gridEl = $("cw-grid");
    gridEl.style.gridTemplateColumns = `repeat(${cols}, ${cellSize}px)`;
    gridEl.innerHTML = "";

    for (let r = 0; r < rows; r += 1) {
      for (let c = 0; c < cols; c += 1) {
        const cellData = state.cw.gridCells[r][c];
        const cellEl = document.createElement("button");
        cellEl.type = "button";
        cellEl.className = "cw-cell";
        cellEl.style.width = `${cellSize}px`;
        cellEl.style.height = `${cellSize}px`;

        if (cellData.isBlock) {
          cellEl.classList.add("is-block");
          cellEl.disabled = true;
          cellEl.setAttribute("aria-hidden", "true");
          gridEl.appendChild(cellEl);
          continue;
        }

        const isActive = activeCoords.some((pt) => pt.row === r && pt.col === c);
        const cellSolved = isCellSolved(r, c);
        const firstCharHint = !cellSolved && cellData.clueIds.find((cid) => {
          const clueObj = cfg.clues.find((cl) => cl.id === cid);
          if (!clueObj || clueObj.isUnlockTarget) return false;
          const wrong = (state.daily.crosswordWrongCounts && state.daily.crosswordWrongCounts[cid]) || 0;
          const coords = getClueCoords(clueObj);
          return wrong >= 2 && coords.length > 0 && coords[0].row === r && coords[0].col === c;
        });

        if (cellData.isUnlockTarget) cellEl.classList.add("is-unlock-target");
        if (isActive) cellEl.classList.add("is-active-clue");
        if (cellSolved) cellEl.classList.add("is-correct");
        else if (firstCharHint) cellEl.classList.add("is-first-char-hint");

        if (cellData.number !== null) {
          const numSpan = document.createElement("span");
          numSpan.className = "cw-cell-num";
          numSpan.textContent = String(cellData.number);
          cellEl.appendChild(numSpan);
        }

        const charSpan = document.createElement("span");
        charSpan.textContent = cellSolved || firstCharHint ? cellData.answerChar : "";
        cellEl.appendChild(charSpan);

        cellEl.addEventListener("click", () => {
          const ids = cellData.clueIds;
          if (ids.length === 1) {
            state.cw.activeClueId = ids[0];
          } else {
            const curIdx = ids.indexOf(state.cw.activeClueId);
            state.cw.activeClueId = ids[(curIdx + 1) % ids.length];
          }
          setFeedback("cw-feedback", "", "");
          renderCrosswordGame();
          if (!$("cw-input").disabled) $("cw-input").focus();
        });

        gridEl.appendChild(cellEl);
      }
    }

    const clueListEl = $("cw-clue-list");
    clueListEl.innerHTML = "";
    const verticalCount = cfg.clues.filter((c) => c.direction === "down").length;
    const verticalSolvedCount = cfg.clues.filter(
      (c) => c.direction === "down" && state.daily.crosswordSolvedIds.includes(c.id)
    ).length;

    cfg.clues.forEach((clue) => {
      const clueSolved = state.daily.crosswordSolvedIds.includes(clue.id);
      const isHintLocked = clue.isUnlockTarget && acrossLocked;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cw-clue-item";
      if (clue.id === state.cw.activeClueId) btn.classList.add("is-active");
      if (clue.isUnlockTarget) btn.classList.add("is-target");
      if (clueSolved) btn.classList.add("is-solved");

      const badge = document.createElement("span");
      badge.className = `cw-dir-badge${clue.isUnlockTarget ? " target" : ""}`;
      const dirLabel = clue.direction === "across" ? "가로" : "세로";
      badge.textContent = `${clue.number} ${dirLabel}${clue.isUnlockTarget ? " ★" : ""}`;

      const text = document.createElement("span");
      const len = Array.from(clue.answer).length;
      if (isHintLocked) {
        text.textContent = `🔒 세로 완료 후 힌트 공개 (${verticalSolvedCount}/${verticalCount})`;
      } else {
        text.textContent = `${clue.hint} (${len}글자)${clueSolved ? " — " + clue.answer : ""}`;
      }

      btn.appendChild(badge);
      btn.appendChild(text);
      btn.addEventListener("click", () => {
        state.cw.activeClueId = clue.id;
        setFeedback("cw-feedback", "", "");
        renderCrosswordGame();
        if (!$("cw-input").disabled) $("cw-input").focus();
      });

      clueListEl.appendChild(btn);
    });

    if (activeClue) {
      const dirLabel = activeClue.direction === "across" ? "가로" : "세로";
      const len = Array.from(activeClue.answer).length;
      const clueSolved = state.daily.crosswordSolvedIds.includes(activeClue.id);
      const isHintLocked = activeClue.isUnlockTarget && acrossLocked;

      if (isHintLocked) {
        $("cw-active-hint").textContent = `[가로 해금 단어] 세로 단어(${verticalSolvedCount}/${verticalCount})를 모두 맞히면 힌트가 공개됩니다.`;
        $("cw-input").disabled = true;
        $("cw-submit-btn").disabled = true;
        $("cw-input").value = "";
      } else {
        const wrongCount = (state.daily.crosswordWrongCounts && state.daily.crosswordWrongCounts[activeClue.id]) || 0;
        const extraHints = [];
        if (wrongCount >= 1 && activeClue.example) {
          extraHints.push(`예문: ${activeClue.example}`);
        }
        if (wrongCount >= 2) {
          extraHints.push(`첫 글자: "${Array.from(HangulUtil.normalize(activeClue.answer))[0]}"`);
        }
        const baseText = `[${activeClue.number}번 ${dirLabel}${activeClue.isUnlockTarget ? " · 해금 단어" : ""}] ${activeClue.hint} (${len}글자)`;
        $("cw-active-hint").textContent = extraHints.length > 0
          ? `${baseText} · ${extraHints.join(" · ")}`
          : baseText;
        $("cw-input").disabled = clueSolved;
        $("cw-submit-btn").disabled = clueSolved;
        $("cw-input").value = clueSolved ? activeClue.answer : "";
      }
    }

    if (solved && $("cw-feedback").textContent === "") {
      setFeedback("cw-feedback", `"${cfg.unlockWord}"${josa(cfg.unlockWord, "이/가")} 해금되었습니다.`, "success");
    }
  }

  function submitCrossword() {
    const cfg = DATA.minigames.crossword;
    const activeClue = getActiveClue();
    if (!activeClue) return;
    if (state.daily.crosswordSolvedIds.includes(activeClue.id)) return;
    if (activeClue.isUnlockTarget && cfg.unlockAcrossHintAfterVerticals && !areAllVerticalsSolved()) {
      setFeedback("cw-feedback", "먼저 세로 단어를 모두 완성해 주세요.", "warning");
      return;
    }

    const guess = HangulUtil.normalize($("cw-input").value);
    if (!guess) {
      setFeedback("cw-feedback", "단어를 입력해 주세요.", "warning");
      return;
    }

    if (guess === HangulUtil.normalize(activeClue.answer)) {
      state.daily.crosswordSolvedIds.push(activeClue.id);
      saveDaily();
      updateModalHeader("crossword");

      const acrossClue = cfg.clues.find((c) => c.isUnlockTarget);
      const acrossFilled = acrossClue
        ? getClueCoords(acrossClue).every((pt) => isCellSolved(pt.row, pt.col))
        : false;

      if (activeClue.isUnlockTarget && !state.daily.unlocked.crossword) {
        markMinigameUnlocked("crossword");
        setFeedback("cw-feedback", `정답! "${cfg.unlockWord}"${josa(cfg.unlockWord, "이/가")} 해금되었습니다. (Enter로 닫기)`, "success");
      } else if (acrossClue && acrossFilled && !state.daily.unlocked.crossword) {
        if (!state.daily.crosswordSolvedIds.includes(acrossClue.id)) {
          state.daily.crosswordSolvedIds.push(acrossClue.id);
        }
        state.cw.activeClueId = acrossClue.id;
        markMinigameUnlocked("crossword");
        setFeedback(
          "cw-feedback",
          `모든 글자가 채워져 "${cfg.unlockWord}"${josa(cfg.unlockWord, "이/가")} 자동 해금되었습니다! (Enter로 닫기)`,
          "success"
        );
      } else {
        const nextVertical = cfg.clues.find(
          (c) => c.direction === "down" && !state.daily.crosswordSolvedIds.includes(c.id)
        );
        if (nextVertical) {
          state.cw.activeClueId = nextVertical.id;
          setFeedback("cw-feedback", `"${activeClue.answer}" 정답! 다음 세로 단어로 이동합니다.`, "success");
        } else if (acrossClue) {
          state.cw.activeClueId = acrossClue.id;
          setFeedback("cw-feedback", "세로 단어 완료! 이제 가로(해금 단어) 힌트가 공개되었습니다.", "success");
        }
      }
      renderCrosswordGame();
      if (!state.daily.unlocked.crossword && !$("cw-input").disabled) $("cw-input").focus();
    } else {
      if (!state.daily.crosswordWrongCounts || typeof state.daily.crosswordWrongCounts !== "object") {
        state.daily.crosswordWrongCounts = {};
      }
      const nextWrong = (state.daily.crosswordWrongCounts[activeClue.id] || 0) + 1;
      state.daily.crosswordWrongCounts[activeClue.id] = nextWrong;
      saveDaily();
      renderCrosswordGame();
      const firstChar = Array.from(HangulUtil.normalize(activeClue.answer))[0];
      if (nextWrong === 1) {
        const msg = activeClue.example
          ? `"${guess}"은(는) 맞지 않습니다. [예문 힌트] ${activeClue.example}`
          : `"${guess}"은(는) 맞지 않습니다. 힌트를 다시 확인해 보세요.`;
        setFeedback("cw-feedback", msg, "warning");
      } else {
        setFeedback(
          "cw-feedback",
          `"${guess}"은(는) 맞지 않습니다. [첫 글자 힌트] "${firstChar}"로 시작하는 단어입니다!`,
          "warning"
        );
      }
    }
  }

  // =========================================================
  // 8. ④ 공통 글자 추리 (공통 글자의 합 = 해금 단어)
  // =========================================================
  function getCommonRound() {
    const rounds = DATA.minigames.commonChar.rounds;
    const idx = Math.min(state.daily.progress.commonChar, rounds.length - 1);
    return { idx, total: rounds.length, data: rounds[idx] };
  }

  function renderCommonCharGame() {
    const cfg = DATA.minigames.commonChar;
    const solved = state.daily.unlocked.commonChar;
    const { idx, total, data } = getCommonRound();

    $("common-subtitle").textContent = cfg.subtitle;
    $("common-hint-text").textContent = solved
      ? `해금된 핵심 단어: ${cfg.unlockWord}`
      : `${data.hint} — 제시어 ${data.words.length}개에 공통으로 들어갈 한 글자를 입력하세요.`;
    $("common-solved-pill").classList.toggle("hidden", !solved);
    $("common-input").disabled = solved;
    $("common-submit-btn").disabled = solved;

    renderRoundDots("common-round-dots", total, idx, solved);

    // 조합 중인 해금 단어 슬롯 표시 ([마] [술] [?])
    const assembledWrap = $("common-assembled");
    assembledWrap.innerHTML = "";
    cfg.rounds.forEach((r, rIdx) => {
      const slot = document.createElement("span");
      slot.className = "common-assembled-slot";
      const isFilled = solved || rIdx < idx;
      if (isFilled) {
        slot.classList.add("is-filled");
        slot.textContent = r.common;
      } else if (rIdx === idx) {
        slot.classList.add("is-current");
        slot.textContent = "?";
      } else {
        slot.textContent = "·";
      }
      assembledWrap.appendChild(slot);
    });

    const cardsWrap = $("common-cards");
    cardsWrap.innerHTML = "";
    data.words.forEach((pattern) => {
      const card = document.createElement("div");
      card.className = "common-word-card";
      const parts = pattern.split("□");
      parts.forEach((part, partIdx) => {
        if (part) card.appendChild(document.createTextNode(part));
        if (partIdx < parts.length - 1) {
          const blank = document.createElement("span");
          blank.className = `common-blank${solved ? " is-filled" : ""}`;
          blank.textContent = solved ? data.common : "□";
          card.appendChild(blank);
        }
      });
      cardsWrap.appendChild(card);
    });

    if (solved) {
      $("common-input").value = cfg.unlockWord;
      setFeedback("common-feedback", `"${cfg.unlockWord}"${josa(cfg.unlockWord, "이/가")} 해금되었습니다.`, "success");
    } else {
      $("common-input").value = "";
    }
  }

  function submitCommonChar() {
    if (state.daily.unlocked.commonChar) return;
    const cfg = DATA.minigames.commonChar;
    const { idx, total, data } = getCommonRound();
    const guess = HangulUtil.normalize($("common-input").value);

    if (!guess) {
      setFeedback("common-feedback", "빈칸에 들어갈 한 글자를 입력해 주세요.", "warning");
      return;
    }
    if (Array.from(guess).length !== 1) {
      setFeedback("common-feedback", "공통으로 들어갈 한 글자만 입력해 주세요.", "warning");
      return;
    }

    if (guess === HangulUtil.normalize(data.common)) {
      $("common-input").value = "";
      if (idx + 1 >= total) {
        state.daily.progress.commonChar = total;
        markMinigameUnlocked("commonChar");
        renderCommonCharGame();
      } else {
        state.daily.progress.commonChar = idx + 1;
        saveDaily();
        updateModalHeader("commonChar");
        setFeedback("common-feedback", `"${data.common}" 확보! 다음 글자(${idx + 2}/${total})를 찾으세요.`, "success");
        renderCommonCharGame();
        $("common-input").focus();
      }
    } else {
      setFeedback("common-feedback", `"${guess}"${josa(guess, "은/는")} 모든 단어와 어울리지 않습니다.`, "error");
    }
  }

  // =========================================================
  // 8-2. ⑤ 단어 찾기 (4×4 인접 글자 연결 퍼즐)
  // =========================================================
  const WS_DISTRACTOR_POOL = Array.from(
    "가나다라마바사아자차카타파하고노도로모보소오조초코토포호구누두루무부수우주추쿠투푸후기니디리미비시이지치키티피히개내대래매배새애재채"
  );

  function createSeededRng(seedStr) {
    let seed = 0;
    for (let i = 0; i < seedStr.length; i += 1) {
      seed = (seed * 31 + seedStr.charCodeAt(i)) >>> 0;
    }
    return () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };
  }

  function buildWordSearchBoard(word, size, seedStr) {
    const chars = Array.from(HangulUtil.normalize(word));
    const rng = createSeededRng(seedStr);
    const dirs = [
      [0, 1],   // 가로 →
      [0, -1],  // 가로 ←
      [1, 0],   // 세로 ↓
      [-1, 0],  // 세로 ↑
      [1, 1],   // 대각선 ↘
      [-1, -1], // 대각선 ↖
      [1, -1],  // 대각선 ↙
      [-1, 1]   // 대각선 ↗
    ];

    const candidates = [];
    for (const [dr, dc] of dirs) {
      for (let r = 0; r < size; r += 1) {
        for (let c = 0; c < size; c += 1) {
          const endR = r + dr * (chars.length - 1);
          const endC = c + dc * (chars.length - 1);
          if (endR >= 0 && endR < size && endC >= 0 && endC < size) {
            const path = chars.map((_, idx) => ({ r: r + dr * idx, c: c + dc * idx }));
            candidates.push(path);
          }
        }
      }
    }

    const foundPath = candidates.length > 0
      ? candidates[Math.floor(rng() * candidates.length)]
      : chars.map((_, idx) => ({ r: 0, c: idx % size }));

    const answerCharSet = new Set(chars);
    const distractors = WS_DISTRACTOR_POOL.filter((ch) => !answerCharSet.has(ch));
    const grid = Array.from({ length: size }, () =>
      Array.from({ length: size }, () => distractors[Math.floor(rng() * distractors.length)] || "가")
    );

    foundPath.forEach((pt, idx) => {
      grid[pt.r][pt.c] = chars[idx];
    });

    return { grid, answerPath: foundPath };
  }

  function ensureWordSearchGrid() {
    const cfg = DATA.minigames.wordSearch;
    if (!cfg) return;
    const minSize = Math.max(5, Array.from(HangulUtil.normalize(cfg.unlockWord)).length);
    const size = Math.max(cfg.gridSize || 5, minSize);
    const key = `${DATA.id || DATA.date}_${cfg.unlockWord}_${size}`;
    if (state.ws.puzzleKey === key) return;
    const built = buildWordSearchBoard(cfg.unlockWord, size, key);
    state.ws.puzzleKey = key;
    state.ws.size = size;
    state.ws.grid = built.grid;
    state.ws.answerPath = built.answerPath;
    state.ws.selectedPath = [];
    state.ws.hintShown = false;
    setFeedback("ws-feedback", "", "");
  }

  function isAdjacentCell(a, b) {
    return Math.abs(a.r - b.r) <= 1 && Math.abs(a.c - b.c) <= 1 && !(a.r === b.r && a.c === b.c);
  }

  function renderWordSearchGame() {
    const cfg = DATA.minigames.wordSearch;
    if (!cfg) return;
    const solved = Boolean(state.daily.unlocked.wordSearch);
    const targetWord = HangulUtil.normalize(cfg.unlockWord);
    const targetLen = Array.from(targetWord).length;

    $("ws-subtitle").textContent = cfg.subtitle;
    $("ws-solved-pill").classList.toggle("hidden", !solved);
    $("ws-length-badge").textContent = `찾을 단어: ${targetLen}글자`;
    const meaningEl = $("ws-meaning");
    if (meaningEl) {
      const showMeaning = solved || state.ws.hintShown;
      meaningEl.classList.toggle("hidden", !showMeaning);
      meaningEl.textContent = solved
        ? `해금된 핵심 단어: ${targetWord}`
        : `힌트: ${cfg.hint || "의미를 떠올려 격자에서 직선으로 찾아보세요."}`;
    }
    $("ws-hint-btn").disabled = solved || state.ws.hintShown;
    $("ws-hint-btn").textContent = state.ws.hintShown ? "의미 힌트 표시됨" : "의미 힌트 보기";
    $("ws-clear-btn").disabled = solved || state.ws.selectedPath.length === 0;

    const currentText = state.ws.selectedPath.map((pt) => state.ws.grid[pt.r][pt.c]).join("");
    $("ws-current-word").textContent = solved ? targetWord : (currentText || "-");

    const gridEl = $("ws-grid");
    gridEl.style.gridTemplateColumns = `repeat(${state.ws.size}, 1fr)`;
    gridEl.innerHTML = "";

    const activePath = solved ? state.ws.answerPath : state.ws.selectedPath;

    for (let r = 0; r < state.ws.size; r += 1) {
      for (let c = 0; c < state.ws.size; c += 1) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "ws-cell";
        btn.textContent = state.ws.grid[r][c];
        const pathIdx = activePath.findIndex((pt) => pt.r === r && pt.c === c);

        if (solved) {
          if (pathIdx !== -1) btn.classList.add("is-solved");
          btn.disabled = true;
        } else {
          if (pathIdx !== -1) {
            btn.classList.add("is-selected");
            if (pathIdx === activePath.length - 1) btn.classList.add("is-last");
          }

          btn.addEventListener("click", () => handleWordSearchCellClick(r, c));
        }
        gridEl.appendChild(btn);
      }
    }

    if (solved && $("ws-feedback").textContent === "") {
      setFeedback("ws-feedback", `"${targetWord}"${josa(targetWord, "을/를")} 찾았습니다. (Enter로 닫기)`, "success");
    }
  }

  function handleWordSearchCellClick(r, c) {
    if (state.daily.unlocked.wordSearch) return;
    const cfg = DATA.minigames.wordSearch;
    const targetWord = HangulUtil.normalize(cfg.unlockWord);
    const path = state.ws.selectedPath;
    const existingIdx = path.findIndex((pt) => pt.r === r && pt.c === c);

    if (existingIdx !== -1) {
      if (existingIdx === path.length - 1) {
        path.pop();
        setFeedback("ws-feedback", "", "");
      } else {
        setFeedback("ws-feedback", "이미 선택한 글자입니다. 마지막 글자부터 되돌릴 수 있어요.", "warning");
      }
      renderWordSearchGame();
      return;
    }

    if (path.length === 1 && !isAdjacentCell(path[0], { r, c })) {
      setFeedback("ws-feedback", "첫 글자와 인접한(상하좌우·대각선) 칸을 선택해 주세요.", "warning");
      return;
    }

    if (path.length >= 2) {
      const dr = path[1].r - path[0].r;
      const dc = path[1].c - path[0].c;
      const last = path[path.length - 1];
      if (r - last.r !== dr || c - last.c !== dc) {
        setFeedback("ws-feedback", "꺾지 말고 같은 방향 한 줄로 이어서 선택해 주세요.", "warning");
        return;
      }
    }

    path.push({ r, c });
    const current = path.map((pt) => state.ws.grid[pt.r][pt.c]).join("");

    if (current === targetWord) {
      markMinigameUnlocked("wordSearch");
      setFeedback("ws-feedback", `정답! "${targetWord}"${josa(targetWord, "을/를")} 찾았습니다! (Enter로 닫기)`, "success");
      renderWordSearchGame();
      return;
    }

    if (Array.from(current).length >= Array.from(targetWord).length) {
      setFeedback("ws-feedback", `"${current}"${josa(current, "은/는")} 정답이 아닙니다. 다시 이어 보세요!`, "error");
      state.ws.selectedPath = [];
    } else {
      setFeedback("ws-feedback", "", "");
    }
    renderWordSearchGame();
  }

  // =========================================================
  // 9. 메인 화면: 4x4 Final Board
  // =========================================================
  function buildMinigameThumbnail(miniKey) {
    if (miniKey === "jamoMix") {
      return `
        <div class="tile-thumb thumb-jamo" aria-hidden="true">
          <div class="thumb-jamo-row">
            <span class="thumb-jamo-tile">ㄱ</span>
            <span class="thumb-jamo-tile">ㅏ</span>
            <span class="thumb-jamo-tile">ㅅ</span>
            <span class="thumb-jamo-tile">ㅗ</span>
          </div>
          <div class="thumb-jamo-row">
            <span class="thumb-jamo-tile">ㅁ</span>
            <span class="thumb-jamo-tile">ㅣ</span>
            <span class="thumb-jamo-tile">ㄹ</span>
          </div>
          <svg class="thumb-jamo-shuffle" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="16 3 21 3 21 8"></polyline>
            <line x1="4" y1="20" x2="21" y2="3"></line>
            <polyline points="21 16 21 21 16 21"></polyline>
            <line x1="15" y1="15" x2="21" y2="21"></line>
            <line x1="4" y1="4" x2="9" y2="9"></line>
          </svg>
        </div>
      `;
    }

    if (miniKey === "chosung") {
      return `
        <div class="tile-thumb thumb-chosung" aria-hidden="true">
          <div class="thumb-chosung-row">
            <span class="thumb-chosung-tile">ㄱ</span>
            <span class="thumb-chosung-tile">ㄴ</span>
            <span class="thumb-chosung-tile">ㄷ</span>
          </div>
          <div class="thumb-chosung-bars">
            <span class="is-lit"></span>
            <span class="is-lit"></span>
            <span></span>
          </div>
        </div>
      `;
    }

    if (miniKey === "crossword") {
      return `
        <div class="tile-thumb" aria-hidden="true">
          <svg class="thumb-cw-svg" viewBox="0 0 64 64">
            <rect x="28" y="4" width="9" height="9" rx="1.5" fill="#e2e8f0"/>
            <rect x="42" y="4" width="9" height="9" rx="1.5" fill="#e2e8f0"/>
            <rect x="14" y="18" width="9" height="9" rx="1.5" fill="#f59e0b"/>
            <rect x="28" y="18" width="9" height="9" rx="1.5" fill="#f59e0b"/>
            <rect x="42" y="18" width="9" height="9" rx="1.5" fill="#f59e0b"/>
            <rect x="14" y="32" width="9" height="9" rx="1.5" fill="#e2e8f0"/>
            <rect x="28" y="32" width="9" height="9" rx="1.5" fill="#e2e8f0"/>
            <rect x="42" y="32" width="9" height="9" rx="1.5" fill="#e2e8f0"/>
            <rect x="14" y="46" width="9" height="9" rx="1.5" fill="#e2e8f0"/>
          </svg>
        </div>
      `;
    }

    if (miniKey === "commonChar") {
      return `
        <div class="tile-thumb thumb-common" aria-hidden="true">
          <div class="thumb-common-row">
            <span class="thumb-common-cell is-match"></span>
            <span class="thumb-common-cell"></span>
            <span class="thumb-common-cell"></span>
          </div>
          <div class="thumb-common-row">
            <span class="thumb-common-cell"></span>
            <span class="thumb-common-cell is-match"></span>
            <span class="thumb-common-cell"></span>
          </div>
          <div class="thumb-common-row">
            <span class="thumb-common-cell is-match"></span>
            <span class="thumb-common-cell"></span>
            <span class="thumb-common-cell"></span>
          </div>
        </div>
      `;
    }

    if (miniKey === "wordSearch") {
      return `
        <div class="tile-thumb" aria-hidden="true">
          <svg class="thumb-ws-svg" viewBox="0 0 64 64">
            <rect x="6" y="6" width="10" height="10" rx="2" fill="#334155"/>
            <rect x="20" y="6" width="10" height="10" rx="2" fill="#10b981"/>
            <rect x="34" y="6" width="10" height="10" rx="2" fill="#334155"/>
            <rect x="48" y="6" width="10" height="10" rx="2" fill="#334155"/>
            <rect x="6" y="20" width="10" height="10" rx="2" fill="#334155"/>
            <rect x="20" y="20" width="10" height="10" rx="2" fill="#334155"/>
            <rect x="34" y="20" width="10" height="10" rx="2" fill="#10b981"/>
            <rect x="48" y="20" width="10" height="10" rx="2" fill="#334155"/>
            <rect x="6" y="34" width="10" height="10" rx="2" fill="#334155"/>
            <rect x="20" y="34" width="10" height="10" rx="2" fill="#334155"/>
            <rect x="34" y="34" width="10" height="10" rx="2" fill="#334155"/>
            <rect x="48" y="34" width="10" height="10" rx="2" fill="#f59e0b"/>
            <rect x="6" y="48" width="10" height="10" rx="2" fill="#334155"/>
            <rect x="20" y="48" width="10" height="10" rx="2" fill="#334155"/>
            <rect x="34" y="48" width="10" height="10" rx="2" fill="#334155"/>
            <rect x="48" y="48" width="10" height="10" rx="2" fill="#334155"/>
            <path d="M25 11 L39 25 L53 39" stroke="#ecfdf5" stroke-width="2.5" stroke-linecap="round" fill="none" opacity="0.85"/>
          </svg>
        </div>
      `;
    }

    return "";
  }

  function buildUnlockedTileVisual(word, miniKey) {
    const chars = Array.from(word);

    if (miniKey === "jamoMix") {
      return `
        <span class="solved-mini solved-mini-jamo">
          <svg class="sm-arrow" viewBox="0 0 60 10" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <line x1="6" y1="5" x2="54" y2="5"></line>
            <polyline points="49 1.5 54 5 49 8.5"></polyline>
          </svg>
          <span class="sm-word">${word}</span>
          <svg class="sm-arrow" viewBox="0 0 60 10" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <line x1="54" y1="5" x2="6" y2="5"></line>
            <polyline points="11 1.5 6 5 11 8.5"></polyline>
          </svg>
        </span>
      `;
    }

    if (miniKey === "chosung") {
      const cells = chars.map((ch) => `<span class="sm-box sm-box-blue">${ch}</span>`).join("");
      return `<span class="solved-mini solved-mini-row">${cells}</span>`;
    }

    if (miniKey === "commonChar") {
      const cells = chars.map((ch) => `<span class="sm-box sm-box-green">${ch}</span>`).join("");
      return `<span class="solved-mini solved-mini-row">${cells}</span>`;
    }

    if (miniKey === "crossword") {
      const cells = chars.map((ch) => `
        <span class="sm-cw-col">
          <span class="sm-cw-stub" aria-hidden="true"></span>
          <span class="sm-box sm-box-amber">${ch}</span>
          <span class="sm-cw-stub" aria-hidden="true"></span>
        </span>
      `).join("");
      return `<span class="solved-mini solved-mini-cw">${cells}</span>`;
    }

    if (miniKey === "wordSearch") {
      const items = chars
        .map((ch, idx) => `<span class="sm-ws-char" style="margin-left:${idx * (chars.length >= 4 ? 14 : 20)}%">${ch}</span>`)
        .join("");
      return `<span class="solved-mini solved-mini-ws">${items}</span>`;
    }

    return word;
  }

  function renderFinalBoard() {
    const groups = DATA.finalBoard.groups;
    const maxMistakes = DATA.finalBoard.maxMistakes || 4;
    const finalState = state.daily.final;

    const dotsWrap = $("mistakes-dots");
    dotsWrap.innerHTML = "";
    for (let i = 0; i < maxMistakes; i += 1) {
      const dot = document.createElement("span");
      dot.className = `mistake-dot${i < finalState.mistakes ? " is-used" : ""}`;
      dotsWrap.appendChild(dot);
    }

    const solvedWrap = $("solved-groups");
    solvedWrap.innerHTML = "";
    const displayIndices = finalState.status === "lost"
      ? groups.map((_, idx) => idx)
      : finalState.solvedGroupIndices;

    const solvedWords = new Set();
    displayIndices.forEach((groupIdx) => {
      const group = groups[groupIdx];
      group.words.forEach((w) => solvedWords.add(HangulUtil.normalize(w)));
      const banner = document.createElement("div");
      banner.className = `solved-group-banner ${group.color}`;
      const title = document.createElement("h4");
      title.textContent = group.theme;
      const wordsLine = document.createElement("p");
      wordsLine.textContent = group.words.join(" · ");
      banner.appendChild(title);
      banner.appendChild(wordsLine);
      solvedWrap.appendChild(banner);
    });

    const gridEl = $("board-grid");
    gridEl.innerHTML = "";
    const remainingWords = finalState.wordOrder.filter((w) => !solvedWords.has(w));
    const isGameOver = finalState.status !== "playing";

    remainingWords.forEach((word) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "board-tile";
      const miniKey = state.wordToMinigame[word];
      const isLocked = Boolean(miniKey && !state.daily.unlocked[miniKey]);
      const isSelected = state.selectedWords.includes(word);

      if (isLocked) {
        btn.classList.add("is-locked");
        btn.setAttribute("aria-label", `${MINIGAME_LABELS[miniKey]} 열기`);
        btn.title = MINIGAME_LABELS[miniKey];
        btn.innerHTML = buildMinigameThumbnail(miniKey);
        btn.disabled = isGameOver;
        btn.addEventListener("click", () => {
          openMinigameModal(miniKey);
        });
      } else {
        if (miniKey) {
          btn.classList.add("is-unlocked-accent");
          btn.classList.add(`is-mini-${miniKey}`);
          btn.innerHTML = buildUnlockedTileVisual(word, miniKey);
          btn.setAttribute("aria-label", `${word} (${MINIGAME_LABELS[miniKey]} 해금)`);
          btn.title = `${MINIGAME_LABELS[miniKey]}으로 해금한 단어`;
        } else {
          btn.textContent = word;
        }
        if (isSelected) btn.classList.add("is-selected");
        btn.disabled = isGameOver;
        btn.addEventListener("click", () => {
          toggleWordSelection(word);
        });
      }

      gridEl.appendChild(btn);
    });

    $("board-controls").classList.toggle("hidden", isGameOver);
    $("board-shuffle-btn").disabled = isGameOver;
    $("board-deselect-btn").disabled = isGameOver || state.selectedWords.length === 0;
    const submitBtn = $("board-submit-btn");
    submitBtn.disabled = isGameOver || state.selectedWords.length !== 4;
    submitBtn.textContent = `제출 (${state.selectedWords.length}/4)`;

    const resultPanel = $("final-result-panel");
    resultPanel.classList.toggle("hidden", !isGameOver);
    const lbBox = $("lb-submit-box");
    if (lbBox) {
      const showLb = finalState.status === "won" && Boolean(getSupabaseConfig());
      lbBox.classList.toggle("hidden", !showLb);
      if (showLb) {
        const nickInput = $("lb-nickname-input");
        const lbBtn = $("lb-submit-btn");
        if (nickInput && !nickInput.value) {
          try {
            nickInput.value = localStorage.getItem(STORAGE_KEY_NICKNAME) || "";
          } catch (_) {
            // ignore
          }
        }
        if (lbBtn) lbBtn.disabled = Boolean(finalState.submittedLeaderboard);
        if (finalState.submittedLeaderboard) {
          setFeedback("lb-submit-feedback", "이미 실시간 랭킹에 등록된 기록입니다.", "success");
        }
      }
    }
    if (finalState.status === "won") {
      $("final-result-title").textContent = "축하합니다! 오늘의 Layers를 클리어했습니다!";
      $("final-result-desc").textContent = `오답 ${finalState.mistakes}회 · 현재 연승 ${state.stats.streak}일 · 누적 클리어 ${state.stats.clears}회`;
    } else if (finalState.status === "lost") {
      $("final-result-title").textContent = "아쉽습니다! 오답 기회를 모두 사용했습니다.";
      $("final-result-desc").textContent = "위에 공개된 정답 그룹을 확인하고 다시 도전해 보세요.";
    }
  }

  function toggleWordSelection(word) {
    const idx = state.selectedWords.indexOf(word);
    if (idx !== -1) {
      state.selectedWords.splice(idx, 1);
    } else if (state.selectedWords.length < 4) {
      state.selectedWords.push(word);
    } else {
      setFeedback("board-feedback", "한 번에 4개 단어까지만 선택할 수 있습니다.", "warning");
      return;
    }
    setFeedback("board-feedback", "", "");
    renderFinalBoard();
  }

  function submitBoardGuess() {
    if (state.selectedWords.length !== 4) return;
    if (state.daily.final.status !== "playing") return;

    const groups = DATA.finalBoard.groups;
    const maxMistakes = DATA.finalBoard.maxMistakes || 4;
    const selectedSet = new Set(state.selectedWords);

    // 제출 기록(이모지 공유용) 저장
    const wordColorMap = {};
    groups.forEach((g) => {
      g.words.forEach((w) => {
        wordColorMap[HangulUtil.normalize(w)] = g.color || "yellow";
      });
    });
    if (!Array.isArray(state.daily.final.guessHistory)) {
      state.daily.final.guessHistory = [];
    }
    state.daily.final.guessHistory.push(
      state.selectedWords.map((w) => wordColorMap[HangulUtil.normalize(w)] || "yellow")
    );

    let matchedIdx = -1;
    let bestOverlap = 0;

    groups.forEach((group, idx) => {
      if (state.daily.final.solvedGroupIndices.includes(idx)) return;
      const overlap = group.words.filter((w) => selectedSet.has(HangulUtil.normalize(w))).length;
      if (overlap === 4) matchedIdx = idx;
      if (overlap > bestOverlap) bestOverlap = overlap;
    });

    if (matchedIdx !== -1) {
      state.daily.final.solvedGroupIndices.push(matchedIdx);
      state.selectedWords = [];
      const theme = groups[matchedIdx].theme;

      if (state.daily.final.solvedGroupIndices.length === groups.length) {
        state.daily.final.status = "won";
        recordDailyClear();
        setFeedback("board-feedback", `정답! 모든 그룹("${theme}" 포함)을 완성했습니다!`, "success");
      } else {
        setFeedback("board-feedback", `정답! [${theme}] 그룹을 찾았습니다.`, "success");
      }
      saveDaily();
      renderFinalBoard();
      return;
    }

    state.daily.final.mistakes += 1;
    const remaining = maxMistakes - state.daily.final.mistakes;
    if (remaining <= 0) {
      state.daily.final.status = "lost";
      state.selectedWords = [];
      recordDailyLoss();
      playSound("error");
      setFeedback("board-feedback", "기회를 모두 사용했습니다. 정답 그룹이 공개되었습니다.", "error");
    } else if (bestOverlap === 3) {
      playSound("error");
      setFeedback("board-feedback", `아깝습니다! 한 단어만 달라요. (남은 기회 ${remaining}회)`, "warning");
    } else {
      state.selectedWords = [];
      playSound("error");
      setFeedback("board-feedback", `일치하는 그룹이 아닙니다. (남은 기회 ${remaining}회)`, "error");
    }
    saveDaily();
    renderFinalBoard();
    triggerBoardShake();
  }

  function triggerBoardShake() {
    const gridEl = $("board-grid");
    if (!gridEl) return;
    gridEl.classList.remove("is-shake");
    void gridEl.offsetWidth;
    gridEl.classList.add("is-shake");
  }

  function buildShareText() {
    const COLOR_EMOJI = {
      yellow: "🟨",
      amber: "🟨",
      green: "🟩",
      moss: "🟩",
      blue: "🟦",
      surf: "🟦",
      purple: "🟪",
      void: "🟪"
    };
    const statusLabel = state.daily.final.status === "won" ? "클리어" : "도전 종료";
    const lines = [
      `한국어판 Layers · ${DATA.id || DATA.date} (${statusLabel})`,
      `오답 ${state.daily.final.mistakes}회 · 시간 ${formatDuration(state.daily.elapsedSec || 0)}`
    ];
    const history = Array.isArray(state.daily.final.guessHistory) ? state.daily.final.guessHistory : [];
    if (history.length > 0) {
      lines.push("");
      history.forEach((row) => {
        lines.push(row.map((c) => COLOR_EMOJI[c] || "⬜").join(""));
      });
    }
    const baseUrl = window.location.href.split("?")[0].split("#")[0];
    if (baseUrl.startsWith("http")) {
      lines.push("");
      lines.push(`${baseUrl}?puzzle=${encodeURIComponent(DATA.id || DATA.date)}`);
    }
    return lines.join("\n");
  }

  async function shareResult() {
    const btn = $("share-result-btn");
    const text = buildShareText();
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      if (btn) {
        const prev = btn.textContent;
        btn.textContent = "복사 완료!";
        setTimeout(() => { btn.textContent = prev; }, 1600);
      }
      setFeedback("board-feedback", "결과가 클립보드에 복사되었습니다. 원하는 곳에 붙여넣어 공유해 보세요!", "success");
    } catch (_) {
      setFeedback("board-feedback", "복사에 실패했습니다. 브라우저 권한을 확인해 주세요.", "error");
    }
  }

  function resetTodayPuzzle() {
    state.daily = createDefaultDaily();
    state.daily.final.wordOrder = shuffleArray(getAllBoardWords());
    state.selectedWords = [];
    state.jamo.roundLoaded = -1;
    state.ws.puzzleKey = null;
    state.ws.selectedPath = [];
    state.ws.hintShown = false;
    const firstVertical = DATA.minigames.crossword.clues.find((c) => c.direction === "down");
    state.cw.activeClueId = firstVertical ? firstVertical.id : DATA.minigames.crossword.clues[0].id;
    saveDaily();

    setFeedback("jamo-feedback", "", "");
    setFeedback("chosung-feedback", "", "");
    setFeedback("cw-feedback", "", "");
    setFeedback("common-feedback", "", "");
    setFeedback("ws-feedback", "", "");
    setFeedback("board-feedback", "오늘 진행 상태가 초기화되었습니다.", "warning");

    renderHeaderStats();
    renderFinalBoard();
  }

  function resetAllData() {
    try {
      localStorage.removeItem(STORAGE_KEY_STATS);
      localStorage.removeItem(getTodayKey());
    } catch (_) {
      // ignore
    }
    state.stats = createDefaultStats();
    resetTodayPuzzle();
    setFeedback("board-feedback", "연승·클리어 기록을 포함한 전체 데이터가 초기화되었습니다.", "warning");
  }

  function devUnlockAll() {
    getActiveMinigameKeys().forEach((key) => {
      state.daily.unlocked[key] = true;
    });
    saveDaily();
    renderHeaderStats();
    renderFinalBoard();
    setFeedback("board-feedback", `[DEV] ${getActiveMinigameKeys().length}개 핵심 단어가 모두 해금되었습니다.`, "success");
  }

  function getPuzzleArchive() {
    return Array.isArray(window.PUZZLE_ARCHIVE) && window.PUZZLE_ARCHIVE.length > 0
      ? window.PUZZLE_ARCHIVE
      : [DATA];
  }

  function isPuzzleCleared(puzzle) {
    try {
      const keyPart = puzzle.id || puzzle.date || "default";
      const raw = localStorage.getItem(STORAGE_KEY_DAILY_PREFIX + keyPart);
      if (!raw) return false;
      const parsed = JSON.parse(raw);
      return Boolean(parsed && parsed.final && parsed.final.status === "won");
    } catch (_) {
      return false;
    }
  }

  function renderPuzzleSwitcher() {
    const select = $("puzzle-select");
    const prevBtn = $("puzzle-prev-btn");
    const nextBtn = $("puzzle-next-btn");
    const nextResultBtn = $("next-puzzle-result-btn");
    const archive = getPuzzleArchive();
    const currentIdx = Math.max(0, archive.findIndex((p) => p.id === DATA.id));

    if (select) {
      select.innerHTML = "";
      archive.forEach((p, idx) => {
        const opt = document.createElement("option");
        opt.value = p.id;
        const clearedMark = isPuzzleCleared(p) ? "✓ " : "";
        if (isDevMode()) {
          const scoreText = typeof p.score === "number" ? ` · 점수 ${p.score}` : " · 기본";
          opt.textContent = `${clearedMark}${idx + 1}/${archive.length} · ${p.id}${scoreText}`;
        } else {
          opt.textContent = `${clearedMark}${idx + 1} / ${archive.length}번 퍼즐 (${p.date})`;
        }
        if (p.id === DATA.id) opt.selected = true;
        select.appendChild(opt);
      });
    }

    if (prevBtn) prevBtn.disabled = currentIdx <= 0;
    if (nextBtn) nextBtn.disabled = currentIdx >= archive.length - 1;
    if (nextResultBtn) nextResultBtn.disabled = currentIdx >= archive.length - 1;
  }

  function switchPuzzle(puzzleId) {
    const archive = getPuzzleArchive();
    const nextPuzzle = archive.find((p) => p.id === puzzleId);
    if (!nextPuzzle) return;

    DATA = nextPuzzle;
    window.PUZZLE_DATA = nextPuzzle;
    try {
      localStorage.setItem(STORAGE_KEY_SELECTED_PUZZLE, puzzleId);
    } catch (_) {
      // ignore
    }

    state.daily = loadDaily();
    state.wordToMinigame = getWordToMinigameMap();
    state.selectedWords = [];
    state.jamo.roundLoaded = -1;
    state.jamo.pool = [];
    state.jamo.selectedIndices = [];
    state.jamo.hintShown = false;
    state.cw.activeClueId = null;
    state.ws.puzzleKey = null;
    state.ws.selectedPath = [];
    state.ws.hintShown = false;
    buildCrosswordGrid();

    // 퍼즐 전환 시 이전 입력값 누수 방지
    ["jamo-input", "chosung-input", "cw-input", "common-input"].forEach((id) => {
      const el = $(id);
      if (el) el.value = "";
    });

    const nextIdx = Math.max(0, archive.findIndex((p) => p.id === DATA.id));
    setFeedback("jamo-feedback", "", "");
    setFeedback("chosung-feedback", "", "");
    setFeedback("cw-feedback", "", "");
    setFeedback("common-feedback", "", "");
    setFeedback("ws-feedback", "", "");
    setFeedback("board-feedback", `${nextIdx + 1}번 퍼즐을 불러왔습니다.`, "success");

    renderHeaderStats();
    renderPuzzleSwitcher();
    renderFinalBoard();
    renderSurveyForCurrentPuzzle();
  }

  function bindPuzzleSwitcher() {
    const select = $("puzzle-select");
    const prevBtn = $("puzzle-prev-btn");
    const nextBtn = $("puzzle-next-btn");
    const nextResultBtn = $("next-puzzle-result-btn");

    if (select) {
      select.addEventListener("change", (e) => {
        switchPuzzle(e.target.value);
      });
    }
    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        const archive = getPuzzleArchive();
        const idx = archive.findIndex((p) => p.id === DATA.id);
        if (idx > 0) switchPuzzle(archive[idx - 1].id);
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        const archive = getPuzzleArchive();
        const idx = archive.findIndex((p) => p.id === DATA.id);
        if (idx !== -1 && idx < archive.length - 1) switchPuzzle(archive[idx + 1].id);
      });
    }
    if (nextResultBtn) {
      nextResultBtn.addEventListener("click", () => {
        const archive = getPuzzleArchive();
        const idx = archive.findIndex((p) => p.id === DATA.id);
        if (idx !== -1 && idx < archive.length - 1) switchPuzzle(archive[idx + 1].id);
      });
    }
  }

  function setupOnboarding() {
    const modal = $("onboarding-modal");
    const slides = Array.from(document.querySelectorAll(".ob-slide"));
    const dotsWrap = $("ob-dots");
    const stepLabel = $("ob-step-label");
    const prevBtn = $("ob-prev-btn");
    const nextBtn = $("ob-next-btn");
    const skipBtn = $("ob-skip-btn");
    const closeBtn = $("ob-close-btn");
    const openBtn = $("help-open-btn");
    if (!modal || slides.length === 0) return;

    let step = 0;

    const renderStep = () => {
      slides.forEach((s, idx) => s.classList.toggle("is-active", idx === step));
      stepLabel.textContent = `${step + 1} / ${slides.length}`;
      prevBtn.disabled = step === 0;
      nextBtn.textContent = step === slides.length - 1 ? "시작하기" : "다음 ›";

      dotsWrap.innerHTML = "";
      slides.forEach((_, idx) => {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.className = `ob-dot${idx === step ? " is-active" : ""}`;
        dot.setAttribute("aria-label", `${idx + 1}번째 안내`);
        dot.addEventListener("click", () => {
          step = idx;
          renderStep();
        });
        dotsWrap.appendChild(dot);
      });
    };

    const open = () => {
      step = 0;
      renderStep();
      modal.classList.remove("hidden");
    };

    const close = () => {
      modal.classList.add("hidden");
      try {
        localStorage.setItem(STORAGE_KEY_ONBOARDING, "1");
      } catch (_) {
        // ignore
      }
    };

    if (openBtn) openBtn.addEventListener("click", open);
    if (closeBtn) closeBtn.addEventListener("click", close);
    if (skipBtn) skipBtn.addEventListener("click", close);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) close();
    });
    prevBtn.addEventListener("click", () => {
      if (step > 0) {
        step -= 1;
        renderStep();
      }
    });
    nextBtn.addEventListener("click", () => {
      if (step < slides.length - 1) {
        step += 1;
        renderStep();
      } else {
        close();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (modal.classList.contains("hidden")) return;
      if (e.key === "Escape") close();
      else if (e.key === "ArrowLeft" && step > 0) {
        step -= 1;
        renderStep();
      } else if (e.key === "ArrowRight") {
        if (step < slides.length - 1) {
          step += 1;
          renderStep();
        }
      } else if (e.key === "Enter") {
        e.preventDefault();
        if (step < slides.length - 1) {
          step += 1;
          renderStep();
        } else {
          close();
        }
      }
    });

    let seen = false;
    try {
      seen = localStorage.getItem(STORAGE_KEY_ONBOARDING) === "1";
    } catch (_) {
      seen = false;
    }
    if (!seen) open();
  }

  let surveyState = { rating: 0, tags: [] };

  function loadSurveyMap() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_SURVEY);
      return raw ? JSON.parse(raw) : {};
    } catch (_) {
      return {};
    }
  }

  function renderSurveyForCurrentPuzzle() {
    const starsWrap = $("survey-stars");
    const tagsWrap = $("survey-tags");
    const commentEl = $("survey-comment");
    if (!starsWrap || !tagsWrap || !commentEl) return;

    const map = loadSurveyMap();
    const saved = map[DATA.id || DATA.date] || { rating: 0, tags: [], comment: "" };
    surveyState = {
      rating: Number(saved.rating) || 0,
      tags: Array.isArray(saved.tags) ? saved.tags.slice() : []
    };

    Array.from(starsWrap.querySelectorAll(".star-btn")).forEach((btn) => {
      const val = Number(btn.getAttribute("data-star"));
      btn.classList.toggle("is-active", val <= surveyState.rating);
    });
    Array.from(tagsWrap.querySelectorAll(".survey-tag")).forEach((btn) => {
      const tag = btn.getAttribute("data-tag");
      btn.classList.toggle("is-active", surveyState.tags.includes(tag));
    });
    commentEl.value = saved.comment || "";
    setFeedback("survey-feedback", "", "");
  }

  async function saveAndCopySurvey() {
    const comment = HangulUtil.normalize($("survey-comment") ? $("survey-comment").value : "");
    if (surveyState.rating === 0 && surveyState.tags.length === 0 && !comment) {
      setFeedback("survey-feedback", "별점이나 태그, 한줄평 중 하나 이상을 입력해 주세요.", "warning");
      return;
    }

    const key = DATA.id || DATA.date;
    const map = loadSurveyMap();
    map[key] = {
      rating: surveyState.rating,
      tags: surveyState.tags.slice(),
      comment,
      updatedAt: new Date().toISOString()
    };
    try {
      localStorage.setItem(STORAGE_KEY_SURVEY, JSON.stringify(map));
    } catch (_) {
      // ignore
    }

    let remoteSaved = false;
    if (getSupabaseConfig()) {
      try {
        await supabaseRequest("puzzle_feedback", {
          method: "POST",
          headers: { Prefer: "return=minimal" },
          body: JSON.stringify({
            puzzle_id: key,
            rating: surveyState.rating > 0 ? surveyState.rating : null,
            tags: surveyState.tags.slice(),
            comment: comment.slice(0, 400)
          })
        });
        remoteSaved = true;
      } catch (_) {
        remoteSaved = false;
      }
    }

    const starsText = surveyState.rating > 0
      ? "★".repeat(surveyState.rating) + "☆".repeat(5 - surveyState.rating) + ` (${surveyState.rating}/5)`
      : "미선택";
    const lines = [
      `[Layers 한국어판 피드백]`,
      `퍼즐: ${key}`,
      `별점: ${starsText}`,
      `태그: ${surveyState.tags.length > 0 ? surveyState.tags.join(", ") : "없음"}`,
      `의견: ${comment || "없음"}`
    ];
    const text = lines.join("\n");

    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      }
      setFeedback(
        "survey-feedback",
        remoteSaved
          ? "피드백이 서버에 전송되었고 클립보드에도 복사되었습니다. 감사합니다!"
          : "저장 및 복사 완료! 카톡/메시지에 붙여넣어 전달해 주세요.",
        "success"
      );
    } catch (_) {
      setFeedback(
        "survey-feedback",
        remoteSaved
          ? "피드백이 서버에 성공적으로 전송되었습니다. 감사합니다!"
          : "이 기기에 저장되었습니다. (자동 복사는 브라우저 권한으로 차단됨)",
        "success"
      );
    }
  }

  function bindSurveyControls() {
    const starsWrap = $("survey-stars");
    const tagsWrap = $("survey-tags");
    const copyBtn = $("survey-copy-btn");
    if (!starsWrap || !tagsWrap || !copyBtn) return;

    Array.from(starsWrap.querySelectorAll(".star-btn")).forEach((btn) => {
      btn.addEventListener("click", () => {
        surveyState.rating = Number(btn.getAttribute("data-star"));
        Array.from(starsWrap.querySelectorAll(".star-btn")).forEach((b) => {
          b.classList.toggle("is-active", Number(b.getAttribute("data-star")) <= surveyState.rating);
        });
      });
    });

    Array.from(tagsWrap.querySelectorAll(".survey-tag")).forEach((btn) => {
      btn.addEventListener("click", () => {
        const tag = btn.getAttribute("data-tag");
        const idx = surveyState.tags.indexOf(tag);
        if (idx === -1) surveyState.tags.push(tag);
        else surveyState.tags.splice(idx, 1);
        btn.classList.toggle("is-active", idx === -1);
      });
    });

    copyBtn.addEventListener("click", saveAndCopySurvey);
  }

  // =========================================================
  // 10. 초기화 및 이벤트 바인딩
  // =========================================================
  function init() {
    if (!DATA || !DATA.minigames || !DATA.finalBoard) return;

    state.daily = loadDaily();
    state.wordToMinigame = getWordToMinigameMap();
    buildCrosswordGrid();

    // 모달 닫기
    $("modal-close-btn").addEventListener("click", closeMinigameModal);
    $("modal-return-btn").addEventListener("click", closeMinigameModal);
    $("minigame-modal").addEventListener("click", (e) => {
      if (e.target === $("minigame-modal")) closeMinigameModal();
    });
    document.addEventListener("keydown", (e) => {
      if (!state.activeModalGame) return;
      if (e.key === "Escape") {
        closeMinigameModal();
        return;
      }
      if (
        e.key === "Enter" &&
        !e.isComposing &&
        e.keyCode !== 229 &&
        state.daily.unlocked[state.activeModalGame]
      ) {
        e.preventDefault();
        closeMinigameModal();
      }
    });

    // ① 자모 섞기
    const jamoHintBtn = $("jamo-hint-btn");
    if (jamoHintBtn) {
      jamoHintBtn.addEventListener("click", () => {
        state.jamo.hintShown = true;
        state.daily.usedAnyHint = true;
        saveDaily();
        renderJamoGame();
      });
    }
    $("jamo-shuffle-btn").addEventListener("click", () => {
      const { data } = getJamoRound();
      initJamoPool(data.answer);
      $("jamo-input").value = "";
      renderJamoGame();
    });
    $("jamo-clear-btn").addEventListener("click", () => {
      state.jamo.selectedIndices = [];
      $("jamo-input").value = "";
      setFeedback("jamo-feedback", "", "");
      renderJamoGame();
    });
    attachImeSafeEnter($("jamo-input"), submitJamo);

    // ② 초성 퀴즈
    attachImeSafeEnter($("chosung-input"), submitChosung);

    // ③ 미니 가로세로
    attachImeSafeEnter($("cw-input"), submitCrossword);

    // ④ 공통 글자 추리
    attachImeSafeEnter($("common-input"), submitCommonChar);

    // ⑤ 단어 찾기
    $("ws-hint-btn").addEventListener("click", () => {
      state.ws.hintShown = true;
      state.daily.usedAnyHint = true;
      saveDaily();
      renderWordSearchGame();
      setFeedback("ws-feedback", "의미 힌트가 공개되었습니다!", "warning");
    });
    $("ws-clear-btn").addEventListener("click", () => {
      state.ws.selectedPath = [];
      setFeedback("ws-feedback", "", "");
      renderWordSearchGame();
    });

    // Final Board 컨트롤
    $("board-shuffle-btn").addEventListener("click", () => {
      state.daily.final.wordOrder = shuffleArray(state.daily.final.wordOrder);
      saveDaily();
      renderFinalBoard();
    });
    $("board-deselect-btn").addEventListener("click", () => {
      state.selectedWords = [];
      setFeedback("board-feedback", "", "");
      renderFinalBoard();
    });
    $("board-submit-btn").addEventListener("click", submitBoardGuess);
    const shareBtn = $("share-result-btn");
    if (shareBtn) shareBtn.addEventListener("click", shareResult);
    $("reset-today-btn").addEventListener("click", resetTodayPuzzle);

    // 퍼즐 전환 및 개발자 모드 (?dev=1 일 때만 노출)
    bindPuzzleSwitcher();
    const devToggleBtn = $("dev-toggle-btn");
    if (isDevMode() && devToggleBtn) {
      devToggleBtn.classList.remove("hidden");
    }
    devToggleBtn.addEventListener("click", () => {
      $("dev-panel").classList.toggle("hidden");
    });
    $("dev-reset-today-btn").addEventListener("click", resetTodayPuzzle);
    $("dev-reset-all-btn").addEventListener("click", resetAllData);
    $("dev-unlock-all-btn").addEventListener("click", devUnlockAll);

    // 설정 / 통계 모달
    prefs = loadPrefs();
    applyPrefs();
    const themeBtn = $("theme-toggle-btn");
    if (themeBtn) {
      themeBtn.addEventListener("click", () => {
        prefs.theme = prefs.theme === "dark" ? "light" : "dark";
        savePrefs();
        applyPrefs();
      });
    }
    const soundBtn = $("sound-toggle-btn");
    if (soundBtn) {
      soundBtn.addEventListener("click", () => {
        prefs.sound = !prefs.sound;
        savePrefs();
        applyPrefs();
        if (prefs.sound) playSound("unlock");
      });
    }
    const statsModal = $("stats-modal");
    const statsOpenBtn = $("stats-open-btn");
    const statsCloseBtn = $("stats-close-btn");
    if (statsOpenBtn && statsModal) {
      statsOpenBtn.addEventListener("click", () => {
        renderStatsModal();
        statsModal.classList.remove("hidden");
        loadGlobalStatsAndLeaderboard();
      });
    }
    const lbSubmitBtn = $("lb-submit-btn");
    if (lbSubmitBtn) lbSubmitBtn.addEventListener("click", submitLeaderboardScore);
    if (statsCloseBtn && statsModal) {
      statsCloseBtn.addEventListener("click", () => statsModal.classList.add("hidden"));
    }
    if (statsModal) {
      statsModal.addEventListener("click", (e) => {
        if (e.target === statsModal) statsModal.classList.add("hidden");
      });
    }

    // 초기 렌더링
    bindSurveyControls();
    renderHeaderStats();
    renderPuzzleSwitcher();
    renderFinalBoard();
    renderSurveyForCurrentPuzzle();
    startTimer();
    setupOnboarding();
  }

  init();
})();
