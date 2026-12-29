// 한국어판 Layers (일일 단어 연결 퍼즐) 데이터
// 모든 unlockWord는 finalBoard.groups의 16개 단어 중 정확히 1개씩 포함되어야 합니다.
window.PUZZLE_DATA = {
  date: "2026-12-29",
  minigames: {
    jamoMix: {
      title: "자모 섞기",
      subtitle: "흩어진 자모를 조합해 3개 단어를 차례대로 완성하세요. (ㅗ+ㅏ=ㅘ, ㄱ+ㄱ=ㄲ, ㄱ+ㅅ=ㄳ 자동 결합)",
      unlockWord: "파인애플",
      rounds: [
        { answer: "과자" },
        { answer: "토끼" },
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
      subtitle: "세로 단어 3개를 모두 맞히면 가로(해금 단어) 힌트가 공개됩니다.",
      rows: 4,
      cols: 3,
      // true: 세로를 전부 클리어해야 가로 힌트가 공개됨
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
      subtitle: "각 문제의 공통 글자를 순서대로 모아 핵심 단어를 완성하세요.",
      unlockWord: "마술사",
      rounds: [
        {
          words: ["□법", "□음", "□늘", "□라톤", "□지막"],
          common: "마",
          hint: "1번째 글자"
        },
        {
          words: ["미□", "예□", "기□", "수□", "□래"],
          common: "술",
          hint: "2번째 글자"
        },
        {
          words: ["의□", "교□", "□진", "□과", "역□"],
          common: "사",
          hint: "3번째 글자"
        }
      ]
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
