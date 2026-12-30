// 한국어판 Layers (일일 단어 연결 퍼즐) 데이터 로더
// puzzle-archive.js (generated-puzzles.json 기반)에서 퍼즐을 불러와 window.PUZZLE_DATA를 설정합니다.
(function () {
  const SELECTED_KEY = "kr_layers_selected_puzzle";

  const FALLBACK_PUZZLE = {
    id: "classic_001",
    date: "2026-12-29",
    score: null,
    minigames: {
      jamoMix: {
        title: "자모 섞기",
        subtitle: "흩어진 자모를 조합해 숨겨진 단어를 완성하세요. (ㅗ+ㅏ=ㅘ, ㄱ+ㄱ=ㄲ, ㄱ+ㅅ=ㄳ 자동 결합)",
        unlockWord: "파인애플",
        hint: "껍질이 거칠고 단맛과 신맛이 강한 열대 과일",
        rounds: [
          { answer: "파인애플" }
        ]
      },
      chosung: {
        title: "초성 퀴즈",
        subtitle: "초성과 한 줄 힌트를 보고 숨겨진 단어를 맞히세요.",
        unlockWord: "비행기",
        rounds: [
          { answer: "비행기", chosung: "ㅂㅎㄱ", hint: "하늘을 나는 대표적인 교통수단" }
        ]
      },
      crossword: {
        title: "미니 가로세로",
        subtitle: "세로 단어 3개를 모두 맞혀 가로(해금 단어)를 자동으로 완성하세요.",
        rows: 4,
        cols: 3,
        unlockAcrossHintAfterVerticals: true,
        unlockWord: "저수지",
        clues: [
          {
            id: "across-target",
            direction: "across",
            number: 1,
            row: 1,
            col: 0,
            answer: "저수지",
            hint: "농사나 생활에 쓰기 위해 물을 가두어 둔 곳",
            isUnlockTarget: true
          },
          {
            id: "down-1",
            direction: "down",
            number: 1,
            row: 1,
            col: 0,
            answer: "저금통",
            hint: "동전이나 지폐를 차곡차곡 모아 두는 통",
            isUnlockTarget: false
          },
          {
            id: "down-2",
            direction: "down",
            number: 2,
            row: 0,
            col: 1,
            answer: "옥수수",
            hint: "노란 알갱이가 촘촘히 달린 여름 간식",
            isUnlockTarget: false
          },
          {
            id: "down-3",
            direction: "down",
            number: 3,
            row: 0,
            col: 2,
            answer: "무지개",
            hint: "비 온 뒤 하늘에 뜨는 일곱 색깔 띠",
            isUnlockTarget: false
          }
        ]
      },
      commonChar: {
        title: "공통 글자 추리",
        subtitle: "제시어 4개에 공통으로 들어갈 글자를 모아 핵심 단어를 완성하세요.",
        unlockWord: "마술사",
        rounds: [
          {
            words: ["□법사", "□라톤", "□지막", "□음씨"],
            common: "마",
            hint: "1번째 글자"
          },
          {
            words: ["미□관", "예□가", "기□자", "수□료"],
            common: "술",
            hint: "2번째 글자"
          },
          {
            words: ["□과나무", "□진기", "□탕수수", "역□책"],
            common: "사",
            hint: "3번째 글자"
          }
        ]
      },
      wordSearch: {
        title: "단어 찾기",
        subtitle: "의미 힌트를 보고 가로·세로·대각선 한 줄로 이어진 단어를 찾으세요.",
        gridSize: 5,
        unlockWord: "열기구",
        hint: "뜨거운 공기의 부력으로 하늘을 나는 기구"
      }
    },
    finalBoard: {
      maxMistakes: 4,
      groups: [
        {
          theme: "대표적인 과일 이름",
          color: "yellow",
          words: ["파인애플", "수박", "딸기", "포도"]
        },
        {
          theme: "하늘을 날아다니는 것",
          color: "green",
          words: ["비행기", "열기구", "헬리콥터", "드론"]
        },
        {
          theme: "물이 흐르거나 고인 자연",
          color: "blue",
          words: ["저수지", "계곡", "폭포", "호수"]
        },
        {
          theme: "무대·방송에서 활약하는 직업",
          color: "purple",
          words: ["마술사", "배우", "개그맨", "아나운서"]
        }
      ]
    }
  };

  function getLocalTodayString() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  const generatedArchive = Array.isArray(window.PUZZLE_ARCHIVE) ? window.PUZZLE_ARCHIVE : [];
  const allPuzzles = generatedArchive.length > 0
    ? [...generatedArchive, FALLBACK_PUZZLE]
    : [FALLBACK_PUZZLE];

  window.PUZZLE_ARCHIVE = allPuzzles;

  function findPuzzleById(id) {
    if (!id) return null;
    return allPuzzles.find((p) => p.id === id) || null;
  }

  let selected = null;
  try {
    const params = new URLSearchParams(window.location.search);
    selected = findPuzzleById(params.get("puzzle"));
  } catch (_) {
    // ignore
  }

  if (!selected) {
    try {
      selected = findPuzzleById(localStorage.getItem(SELECTED_KEY));
    } catch (_) {
      // ignore
    }
  }

  if (!selected) {
    const todayStr = getLocalTodayString();
    selected = allPuzzles.find((p) => p.date === todayStr) || allPuzzles[0];
  }

  window.PUZZLE_DATA = selected;
  window.PUZZLE_SELECTED_KEY = SELECTED_KEY;
})();
