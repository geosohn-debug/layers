// 자동 생성 파일 — node sync-puzzles.mjs 로 generated-puzzles.json 과 minigame-templates.json 에서 생성됩니다.
// 직접 수정하지 말고 원본 JSON을 수정한 뒤 다시 실행하세요.
window.PUZZLE_ARCHIVE = [
  {
    "id": "gen_001",
    "date": "2026-12-30",
    "score": 35,
    "sharedTags": [
      "브랜드",
      "지역",
      "다의어",
      "음식",
      "영화"
    ],
    "minigames": {
      "jamoMix": {
        "title": "자모 섞기",
        "subtitle": "흩어진 자모를 조합해 숨겨진 단어를 완성하세요. (ㅗ+ㅏ=ㅘ, ㄱ+ㄱ=ㄲ, ㄱ+ㅅ=ㄳ 자동 결합)",
        "unlockWord": "참깨",
        "hint": "고소한 맛과 향으로 기름을 짜는 작은 씨앗 식재료",
        "rounds": [
          {
            "answer": "참깨"
          }
        ]
      },
      "chosung": {
        "title": "초성 퀴즈",
        "subtitle": "초성과 한 줄 힌트를 보고 숨겨진 단어를 맞히세요.",
        "unlockWord": "신세계",
        "rounds": [
          {
            "answer": "신세계",
            "chosung": "ㅅㅅㄱ",
            "hint": "완전히 새롭고 낯선 세상이나 경지"
          }
        ]
      },
      "crossword": {
        "title": "미니 가로세로",
        "subtitle": "세로 단어 3개를 모두 맞혀 가로(해금 단어)를 자동으로 완성하세요.",
        "rows": 3,
        "cols": 3,
        "unlockAcrossHintAfterVerticals": true,
        "unlockWord": "너구리",
        "clues": [
          {
            "id": "across-target",
            "direction": "across",
            "number": 1,
            "row": 1,
            "col": 0,
            "answer": "너구리",
            "hint": "얼굴에 검은 무늬가 있는 야행성 포유류 동물",
            "isUnlockTarget": true
          },
          {
            "id": "down-1",
            "direction": "down",
            "number": 1,
            "row": 0,
            "col": 0,
            "answer": "비너스",
            "hint": "로마 신화의 사랑과 미의 여신",
            "isUnlockTarget": false
          },
          {
            "id": "down-2",
            "direction": "down",
            "number": 2,
            "row": 0,
            "col": 1,
            "answer": "지구본",
            "hint": "지구의 모습을 공 모양으로 줄여 만든 모형",
            "isUnlockTarget": false
          },
          {
            "id": "down-3",
            "direction": "down",
            "number": 3,
            "row": 0,
            "col": 2,
            "answer": "요리사",
            "hint": "음식을 전문적으로 만드는 직업",
            "isUnlockTarget": false
          }
        ]
      },
      "commonChar": {
        "title": "공통 글자 추리",
        "subtitle": "제시어 3개에 공통으로 들어갈 글자를 모아 핵심 단어를 완성하세요.",
        "unlockWord": "안성",
        "rounds": [
          {
            "words": [
              "편□",
              "보□",
              "□경"
            ],
            "common": "안",
            "hint": "1번째 글자"
          },
          {
            "words": [
              "완□",
              "공□",
              "□격"
            ],
            "common": "성",
            "hint": "2번째 글자"
          }
        ]
      },
      "wordSearch": {
        "title": "단어 찾기",
        "subtitle": "의미 힌트를 보고 가로·세로·대각선 한 줄로 이어진 단어를 찾으세요.",
        "gridSize": 5,
        "unlockWord": "육개장",
        "hint": "소고기와 대파·고사리를 넣고 얼큰하게 끓인 국"
      }
    },
    "finalBoard": {
      "maxMistakes": 3,
      "groups": [
        {
          "groupId": "amber_02",
          "difficulty": 1,
          "theme": "대표 라면 이름의 키워드",
          "color": "yellow",
          "words": [
            "너구리",
            "참깨",
            "안성",
            "육개장"
          ]
        },
        {
          "groupId": "moss_04",
          "difficulty": 2,
          "theme": "국내 주요 백화점 이름",
          "color": "green",
          "words": [
            "신세계",
            "롯데",
            "현대",
            "대구"
          ]
        },
        {
          "groupId": "surf_01",
          "difficulty": 3,
          "theme": "천만 관객 한국 영화 제목의 일부",
          "color": "blue",
          "words": [
            "직업",
            "시장",
            "괴물",
            "택시"
          ]
        },
        {
          "groupId": "void_04",
          "difficulty": 4,
          "theme": "앞에 '밤'을 붙일 수 있는 말 (시간·열매 혼합)",
          "color": "purple",
          "words": [
            "하늘",
            "송이",
            "바람",
            "양갱"
          ]
        }
      ]
    }
  },
  {
    "id": "gen_002",
    "date": "2026-12-31",
    "score": 35,
    "sharedTags": [
      "다의어",
      "음식",
      "영화"
    ],
    "minigames": {
      "jamoMix": {
        "title": "자모 섞기",
        "subtitle": "흩어진 자모를 조합해 숨겨진 단어를 완성하세요. (ㅗ+ㅏ=ㅘ, ㄱ+ㄱ=ㄲ, ㄱ+ㅅ=ㄳ 자동 결합)",
        "unlockWord": "된장",
        "hint": "메주를 발효시켜 만든 한국의 전통 구수한 장",
        "rounds": [
          {
            "answer": "된장"
          }
        ]
      },
      "chosung": {
        "title": "초성 퀴즈",
        "subtitle": "초성과 한 줄 힌트를 보고 숨겨진 단어를 맞히세요.",
        "unlockWord": "김치",
        "rounds": [
          {
            "answer": "김치",
            "chosung": "ㄱㅊ",
            "hint": "채소를 소금에 절여 양념에 버무려 발효시킨 반찬"
          }
        ]
      },
      "crossword": {
        "title": "미니 가로세로",
        "subtitle": "세로 단어 3개를 모두 맞혀 가로(해금 단어)를 자동으로 완성하세요.",
        "rows": 4,
        "cols": 3,
        "unlockAcrossHintAfterVerticals": true,
        "unlockWord": "순두부",
        "clues": [
          {
            "id": "across-target",
            "direction": "across",
            "number": 1,
            "row": 1,
            "col": 0,
            "answer": "순두부",
            "hint": "콩물을 굳힐 때 눌러 짜지 않아 아주 부드러운 두부",
            "isUnlockTarget": true
          },
          {
            "id": "down-1",
            "direction": "down",
            "number": 1,
            "row": 1,
            "col": 0,
            "answer": "순수함",
            "hint": "거짓이나 잡된 것이 섞이지 않은 맑은 마음",
            "isUnlockTarget": false
          },
          {
            "id": "down-2",
            "direction": "down",
            "number": 2,
            "row": 0,
            "col": 1,
            "answer": "만두국",
            "hint": "속을 채운 밀가루 피를 국물에 끓인 음식",
            "isUnlockTarget": false
          },
          {
            "id": "down-3",
            "direction": "down",
            "number": 3,
            "row": 0,
            "col": 2,
            "answer": "피부과",
            "hint": "피부 질환을 진료하는 병원 과목",
            "isUnlockTarget": false
          }
        ]
      },
      "commonChar": {
        "title": "공통 글자 추리",
        "subtitle": "제시어 3개에 공통으로 들어갈 글자를 모아 핵심 단어를 완성하세요.",
        "unlockWord": "부대",
        "rounds": [
          {
            "words": [
              "□모",
              "가□",
              "공□"
            ],
            "common": "부",
            "hint": "1번째 글자"
          },
          {
            "words": [
              "기□",
              "□학",
              "□표"
            ],
            "common": "대",
            "hint": "2번째 글자"
          }
        ]
      },
      "wordSearch": {
        "title": "단어 찾기",
        "subtitle": "의미 힌트를 보고 가로·세로·대각선 한 줄로 이어진 단어를 찾으세요.",
        "gridSize": 5,
        "unlockWord": "신세계",
        "hint": "완전히 새롭고 낯선 세상이나 경지"
      }
    },
    "finalBoard": {
      "maxMistakes": 3,
      "groups": [
        {
          "groupId": "amber_03",
          "difficulty": 1,
          "theme": "찌개 앞에 자주 붙는 말",
          "color": "yellow",
          "words": [
            "김치",
            "된장",
            "부대",
            "순두부"
          ]
        },
        {
          "groupId": "moss_04",
          "difficulty": 2,
          "theme": "국내 주요 백화점 이름",
          "color": "green",
          "words": [
            "신세계",
            "롯데",
            "현대",
            "대구"
          ]
        },
        {
          "groupId": "surf_01",
          "difficulty": 3,
          "theme": "천만 관객 한국 영화 제목의 일부",
          "color": "blue",
          "words": [
            "직업",
            "시장",
            "괴물",
            "택시"
          ]
        },
        {
          "groupId": "void_04",
          "difficulty": 4,
          "theme": "앞에 '밤'을 붙일 수 있는 말 (시간·열매 혼합)",
          "color": "purple",
          "words": [
            "하늘",
            "송이",
            "바람",
            "양갱"
          ]
        }
      ]
    }
  },
  {
    "id": "gen_003",
    "date": "2027-01-01",
    "score": 33,
    "sharedTags": [
      "브랜드",
      "지역",
      "다의어",
      "영화"
    ],
    "minigames": {
      "jamoMix": {
        "title": "자모 섞기",
        "subtitle": "흩어진 자모를 조합해 숨겨진 단어를 완성하세요. (ㅗ+ㅏ=ㅘ, ㄱ+ㄱ=ㄲ, ㄱ+ㅅ=ㄳ 자동 결합)",
        "unlockWord": "참깨",
        "hint": "고소한 맛과 향으로 기름을 짜는 작은 씨앗 식재료",
        "rounds": [
          {
            "answer": "참깨"
          }
        ]
      },
      "chosung": {
        "title": "초성 퀴즈",
        "subtitle": "초성과 한 줄 힌트를 보고 숨겨진 단어를 맞히세요.",
        "unlockWord": "신세계",
        "rounds": [
          {
            "answer": "신세계",
            "chosung": "ㅅㅅㄱ",
            "hint": "완전히 새롭고 낯선 세상이나 경지"
          }
        ]
      },
      "crossword": {
        "title": "미니 가로세로",
        "subtitle": "세로 단어 3개를 모두 맞혀 가로(해금 단어)를 자동으로 완성하세요.",
        "rows": 3,
        "cols": 3,
        "unlockAcrossHintAfterVerticals": true,
        "unlockWord": "너구리",
        "clues": [
          {
            "id": "across-target",
            "direction": "across",
            "number": 1,
            "row": 1,
            "col": 0,
            "answer": "너구리",
            "hint": "얼굴에 검은 무늬가 있는 야행성 포유류 동물",
            "isUnlockTarget": true
          },
          {
            "id": "down-1",
            "direction": "down",
            "number": 1,
            "row": 0,
            "col": 0,
            "answer": "비너스",
            "hint": "로마 신화의 사랑과 미의 여신",
            "isUnlockTarget": false
          },
          {
            "id": "down-2",
            "direction": "down",
            "number": 2,
            "row": 0,
            "col": 1,
            "answer": "지구본",
            "hint": "지구의 모습을 공 모양으로 줄여 만든 모형",
            "isUnlockTarget": false
          },
          {
            "id": "down-3",
            "direction": "down",
            "number": 3,
            "row": 0,
            "col": 2,
            "answer": "요리사",
            "hint": "음식을 전문적으로 만드는 직업",
            "isUnlockTarget": false
          }
        ]
      },
      "commonChar": {
        "title": "공통 글자 추리",
        "subtitle": "제시어 3개에 공통으로 들어갈 글자를 모아 핵심 단어를 완성하세요.",
        "unlockWord": "안성",
        "rounds": [
          {
            "words": [
              "편□",
              "보□",
              "□경"
            ],
            "common": "안",
            "hint": "1번째 글자"
          },
          {
            "words": [
              "완□",
              "공□",
              "□격"
            ],
            "common": "성",
            "hint": "2번째 글자"
          }
        ]
      },
      "wordSearch": {
        "title": "단어 찾기",
        "subtitle": "의미 힌트를 보고 가로·세로·대각선 한 줄로 이어진 단어를 찾으세요.",
        "gridSize": 5,
        "unlockWord": "육개장",
        "hint": "소고기와 대파·고사리를 넣고 얼큰하게 끓인 국"
      }
    },
    "finalBoard": {
      "maxMistakes": 3,
      "groups": [
        {
          "groupId": "amber_02",
          "difficulty": 1,
          "theme": "대표 라면 이름의 키워드",
          "color": "yellow",
          "words": [
            "너구리",
            "참깨",
            "안성",
            "육개장"
          ]
        },
        {
          "groupId": "moss_04",
          "difficulty": 2,
          "theme": "국내 주요 백화점 이름",
          "color": "green",
          "words": [
            "신세계",
            "롯데",
            "현대",
            "대구"
          ]
        },
        {
          "groupId": "surf_01",
          "difficulty": 3,
          "theme": "천만 관객 한국 영화 제목의 일부",
          "color": "blue",
          "words": [
            "직업",
            "시장",
            "괴물",
            "택시"
          ]
        },
        {
          "groupId": "void_03",
          "difficulty": 4,
          "theme": "앞에 '눈'을 붙일 수 있는 말 (날씨·신체 혼합)",
          "color": "purple",
          "words": [
            "사람",
            "싸움",
            "웃음",
            "물"
          ]
        }
      ]
    }
  },
  {
    "id": "gen_004",
    "date": "2027-01-02",
    "score": 28,
    "sharedTags": [
      "브랜드",
      "다의어",
      "음식"
    ],
    "minigames": {
      "jamoMix": {
        "title": "자모 섞기",
        "subtitle": "흩어진 자모를 조합해 숨겨진 단어를 완성하세요. (ㅗ+ㅏ=ㅘ, ㄱ+ㄱ=ㄲ, ㄱ+ㅅ=ㄳ 자동 결합)",
        "unlockWord": "참깨",
        "hint": "고소한 맛과 향으로 기름을 짜는 작은 씨앗 식재료",
        "rounds": [
          {
            "answer": "참깨"
          }
        ]
      },
      "chosung": {
        "title": "초성 퀴즈",
        "subtitle": "초성과 한 줄 힌트를 보고 숨겨진 단어를 맞히세요.",
        "unlockWord": "안성",
        "rounds": [
          {
            "answer": "안성",
            "chosung": "ㅇㅅ",
            "hint": "경기도 남부에 있는 도시 이름"
          }
        ]
      },
      "crossword": {
        "title": "미니 가로세로",
        "subtitle": "세로 단어 3개를 모두 맞혀 가로(해금 단어)를 자동으로 완성하세요.",
        "rows": 3,
        "cols": 3,
        "unlockAcrossHintAfterVerticals": true,
        "unlockWord": "너구리",
        "clues": [
          {
            "id": "across-target",
            "direction": "across",
            "number": 1,
            "row": 1,
            "col": 0,
            "answer": "너구리",
            "hint": "얼굴에 검은 무늬가 있는 야행성 포유류 동물",
            "isUnlockTarget": true
          },
          {
            "id": "down-1",
            "direction": "down",
            "number": 1,
            "row": 0,
            "col": 0,
            "answer": "비너스",
            "hint": "로마 신화의 사랑과 미의 여신",
            "isUnlockTarget": false
          },
          {
            "id": "down-2",
            "direction": "down",
            "number": 2,
            "row": 0,
            "col": 1,
            "answer": "지구본",
            "hint": "지구의 모습을 공 모양으로 줄여 만든 모형",
            "isUnlockTarget": false
          },
          {
            "id": "down-3",
            "direction": "down",
            "number": 3,
            "row": 0,
            "col": 2,
            "answer": "요리사",
            "hint": "음식을 전문적으로 만드는 직업",
            "isUnlockTarget": false
          }
        ]
      },
      "commonChar": {
        "title": "공통 글자 추리",
        "subtitle": "제시어 3개에 공통으로 들어갈 글자를 모아 핵심 단어를 완성하세요.",
        "unlockWord": "국민",
        "rounds": [
          {
            "words": [
              "한□",
              "외□",
              "□가"
            ],
            "common": "국",
            "hint": "1번째 글자"
          },
          {
            "words": [
              "시□",
              "□족",
              "□간"
            ],
            "common": "민",
            "hint": "2번째 글자"
          }
        ]
      },
      "wordSearch": {
        "title": "단어 찾기",
        "subtitle": "의미 힌트를 보고 가로·세로·대각선 한 줄로 이어진 단어를 찾으세요.",
        "gridSize": 5,
        "unlockWord": "육개장",
        "hint": "소고기와 대파·고사리를 넣고 얼큰하게 끓인 국"
      }
    },
    "finalBoard": {
      "maxMistakes": 3,
      "groups": [
        {
          "groupId": "amber_02",
          "difficulty": 1,
          "theme": "대표 라면 이름의 키워드",
          "color": "yellow",
          "words": [
            "너구리",
            "참깨",
            "안성",
            "육개장"
          ]
        },
        {
          "groupId": "moss_02",
          "difficulty": 2,
          "theme": "은행 이름에 들어가는 말",
          "color": "green",
          "words": [
            "국민",
            "기업",
            "우리",
            "하나"
          ]
        },
        {
          "groupId": "surf_06",
          "difficulty": 3,
          "theme": "첫 글자가 색깔을 뜻하는 한자어",
          "color": "blue",
          "words": [
            "백조",
            "청춘",
            "흑판",
            "홍차"
          ]
        },
        {
          "groupId": "void_04",
          "difficulty": 4,
          "theme": "앞에 '밤'을 붙일 수 있는 말 (시간·열매 혼합)",
          "color": "purple",
          "words": [
            "하늘",
            "송이",
            "바람",
            "양갱"
          ]
        }
      ]
    }
  },
  {
    "id": "gen_005",
    "date": "2027-01-03",
    "score": 24,
    "sharedTags": [
      "다의어"
    ],
    "minigames": {
      "jamoMix": {
        "title": "자모 섞기",
        "subtitle": "흩어진 자모를 조합해 숨겨진 단어를 완성하세요. (ㅗ+ㅏ=ㅘ, ㄱ+ㄱ=ㄲ, ㄱ+ㅅ=ㄳ 자동 결합)",
        "unlockWord": "회사",
        "hint": "일정한 목적 아래 여러 사람이 모여 일하는 사업체",
        "rounds": [
          {
            "answer": "회사"
          }
        ]
      },
      "chosung": {
        "title": "초성 퀴즈",
        "subtitle": "초성과 한 줄 힌트를 보고 숨겨진 단어를 맞히세요.",
        "unlockWord": "배추",
        "rounds": [
          {
            "answer": "배추",
            "chosung": "ㅂㅊ",
            "hint": "잎이 겹겹이 모여 자라는 대표적인 잎채소"
          }
        ]
      },
      "crossword": {
        "title": "미니 가로세로",
        "subtitle": "세로 단어 3개를 모두 맞혀 가로(해금 단어)를 자동으로 완성하세요.",
        "rows": 4,
        "cols": 3,
        "unlockAcrossHintAfterVerticals": true,
        "unlockWord": "도깨비",
        "clues": [
          {
            "id": "across-target",
            "direction": "across",
            "number": 1,
            "row": 1,
            "col": 0,
            "answer": "도깨비",
            "hint": "방망이를 들고 장난을 치는 전래 동화 속 존재",
            "isUnlockTarget": true
          },
          {
            "id": "down-1",
            "direction": "down",
            "number": 1,
            "row": 1,
            "col": 0,
            "answer": "도시락",
            "hint": "싸 들고 다니며 밖에서 먹는 밥",
            "isUnlockTarget": false
          },
          {
            "id": "down-2",
            "direction": "down",
            "number": 2,
            "row": 1,
            "col": 1,
            "answer": "깨소금",
            "hint": "볶은 깨에 소금을 섞어 빻은 양념",
            "isUnlockTarget": false
          },
          {
            "id": "down-3",
            "direction": "down",
            "number": 3,
            "row": 0,
            "col": 2,
            "answer": "준비물",
            "hint": "행사나 수업에 미리 챙겨야 하는 물건",
            "isUnlockTarget": false
          }
        ]
      },
      "commonChar": {
        "title": "공통 글자 추리",
        "subtitle": "제시어 3개에 공통으로 들어갈 글자를 모아 핵심 단어를 완성하세요.",
        "unlockWord": "총각",
        "rounds": [
          {
            "words": [
              "□장",
              "□리",
              "□액"
            ],
            "common": "총",
            "hint": "1번째 글자"
          },
          {
            "words": [
              "생□",
              "삼□",
              "□도"
            ],
            "common": "각",
            "hint": "2번째 글자"
          }
        ]
      },
      "wordSearch": {
        "title": "단어 찾기",
        "subtitle": "의미 힌트를 보고 가로·세로·대각선 한 줄로 이어진 단어를 찾으세요.",
        "gridSize": 5,
        "unlockWord": "시그널",
        "hint": "어떤 상태나 변화를 알리는 신호"
      }
    },
    "finalBoard": {
      "maxMistakes": 3,
      "groups": [
        {
          "groupId": "amber_01",
          "difficulty": 1,
          "theme": "김치 이름에 들어가는 말",
          "color": "yellow",
          "words": [
            "배추",
            "총각",
            "부추",
            "갓"
          ]
        },
        {
          "groupId": "moss_02",
          "difficulty": 2,
          "theme": "은행 이름에 들어가는 말",
          "color": "green",
          "words": [
            "국민",
            "기업",
            "우리",
            "하나"
          ]
        },
        {
          "groupId": "surf_07",
          "difficulty": 3,
          "theme": "유명 한국 드라마 제목의 핵심어",
          "color": "blue",
          "words": [
            "도깨비",
            "시그널",
            "겨울",
            "태양"
          ]
        },
        {
          "groupId": "void_05",
          "difficulty": 4,
          "theme": "뒤에 '원'을 붙이면 직업·직원이 되는 말",
          "color": "purple",
          "words": [
            "회사",
            "공무",
            "은행",
            "연구"
          ]
        }
      ]
    }
  },
  {
    "id": "gen_006",
    "date": "2027-01-04",
    "score": 24,
    "sharedTags": [
      "다의어"
    ],
    "minigames": {
      "jamoMix": {
        "title": "자모 섞기",
        "subtitle": "흩어진 자모를 조합해 숨겨진 단어를 완성하세요. (ㅗ+ㅏ=ㅘ, ㄱ+ㄱ=ㄲ, ㄱ+ㅅ=ㄳ 자동 결합)",
        "unlockWord": "된장",
        "hint": "메주를 발효시켜 만든 한국의 전통 구수한 장",
        "rounds": [
          {
            "answer": "된장"
          }
        ]
      },
      "chosung": {
        "title": "초성 퀴즈",
        "subtitle": "초성과 한 줄 힌트를 보고 숨겨진 단어를 맞히세요.",
        "unlockWord": "시그널",
        "rounds": [
          {
            "answer": "시그널",
            "chosung": "ㅅㄱㄴ",
            "hint": "어떤 상태나 변화를 알리는 신호"
          }
        ]
      },
      "crossword": {
        "title": "미니 가로세로",
        "subtitle": "세로 단어 3개를 모두 맞혀 가로(해금 단어)를 자동으로 완성하세요.",
        "rows": 4,
        "cols": 3,
        "unlockAcrossHintAfterVerticals": true,
        "unlockWord": "순두부",
        "clues": [
          {
            "id": "across-target",
            "direction": "across",
            "number": 1,
            "row": 1,
            "col": 0,
            "answer": "순두부",
            "hint": "콩물을 굳힐 때 눌러 짜지 않아 아주 부드러운 두부",
            "isUnlockTarget": true
          },
          {
            "id": "down-1",
            "direction": "down",
            "number": 1,
            "row": 1,
            "col": 0,
            "answer": "순수함",
            "hint": "거짓이나 잡된 것이 섞이지 않은 맑은 마음",
            "isUnlockTarget": false
          },
          {
            "id": "down-2",
            "direction": "down",
            "number": 2,
            "row": 0,
            "col": 1,
            "answer": "만두국",
            "hint": "속을 채운 밀가루 피를 국물에 끓인 음식",
            "isUnlockTarget": false
          },
          {
            "id": "down-3",
            "direction": "down",
            "number": 3,
            "row": 0,
            "col": 2,
            "answer": "피부과",
            "hint": "피부 질환을 진료하는 병원 과목",
            "isUnlockTarget": false
          }
        ]
      },
      "commonChar": {
        "title": "공통 글자 추리",
        "subtitle": "제시어 3개에 공통으로 들어갈 글자를 모아 핵심 단어를 완성하세요.",
        "unlockWord": "김치",
        "rounds": [
          {
            "words": [
              "□밥",
              "소□",
              "□장"
            ],
            "common": "김",
            "hint": "1번째 글자"
          },
          {
            "words": [
              "□즈",
              "참□",
              "가□"
            ],
            "common": "치",
            "hint": "2번째 글자"
          }
        ]
      },
      "wordSearch": {
        "title": "단어 찾기",
        "subtitle": "의미 힌트를 보고 가로·세로·대각선 한 줄로 이어진 단어를 찾으세요.",
        "gridSize": 5,
        "unlockWord": "도깨비",
        "hint": "방망이를 들고 장난을 치는 전래 동화 속 존재"
      }
    },
    "finalBoard": {
      "maxMistakes": 3,
      "groups": [
        {
          "groupId": "amber_03",
          "difficulty": 1,
          "theme": "찌개 앞에 자주 붙는 말",
          "color": "yellow",
          "words": [
            "김치",
            "된장",
            "부대",
            "순두부"
          ]
        },
        {
          "groupId": "moss_02",
          "difficulty": 2,
          "theme": "은행 이름에 들어가는 말",
          "color": "green",
          "words": [
            "국민",
            "기업",
            "우리",
            "하나"
          ]
        },
        {
          "groupId": "surf_07",
          "difficulty": 3,
          "theme": "유명 한국 드라마 제목의 핵심어",
          "color": "blue",
          "words": [
            "도깨비",
            "시그널",
            "겨울",
            "태양"
          ]
        },
        {
          "groupId": "void_05",
          "difficulty": 4,
          "theme": "뒤에 '원'을 붙이면 직업·직원이 되는 말",
          "color": "purple",
          "words": [
            "회사",
            "공무",
            "은행",
            "연구"
          ]
        }
      ]
    }
  },
  {
    "id": "gen_007",
    "date": "2027-01-05",
    "score": 16,
    "sharedTags": [],
    "minigames": {
      "jamoMix": {
        "title": "자모 섞기",
        "subtitle": "흩어진 자모를 조합해 숨겨진 단어를 완성하세요. (ㅗ+ㅏ=ㅘ, ㄱ+ㄱ=ㄲ, ㄱ+ㅅ=ㄳ 자동 결합)",
        "unlockWord": "된장",
        "hint": "메주를 발효시켜 만든 한국의 전통 구수한 장",
        "rounds": [
          {
            "answer": "된장"
          }
        ]
      },
      "chosung": {
        "title": "초성 퀴즈",
        "subtitle": "초성과 한 줄 힌트를 보고 숨겨진 단어를 맞히세요.",
        "unlockWord": "김치",
        "rounds": [
          {
            "answer": "김치",
            "chosung": "ㄱㅊ",
            "hint": "채소를 소금에 절여 양념에 버무려 발효시킨 반찬"
          }
        ]
      },
      "crossword": {
        "title": "미니 가로세로",
        "subtitle": "세로 단어 3개를 모두 맞혀 가로(해금 단어)를 자동으로 완성하세요.",
        "rows": 4,
        "cols": 3,
        "unlockAcrossHintAfterVerticals": true,
        "unlockWord": "순두부",
        "clues": [
          {
            "id": "across-target",
            "direction": "across",
            "number": 1,
            "row": 1,
            "col": 0,
            "answer": "순두부",
            "hint": "콩물을 굳힐 때 눌러 짜지 않아 아주 부드러운 두부",
            "isUnlockTarget": true
          },
          {
            "id": "down-1",
            "direction": "down",
            "number": 1,
            "row": 1,
            "col": 0,
            "answer": "순수함",
            "hint": "거짓이나 잡된 것이 섞이지 않은 맑은 마음",
            "isUnlockTarget": false
          },
          {
            "id": "down-2",
            "direction": "down",
            "number": 2,
            "row": 0,
            "col": 1,
            "answer": "만두국",
            "hint": "속을 채운 밀가루 피를 국물에 끓인 음식",
            "isUnlockTarget": false
          },
          {
            "id": "down-3",
            "direction": "down",
            "number": 3,
            "row": 0,
            "col": 2,
            "answer": "피부과",
            "hint": "피부 질환을 진료하는 병원 과목",
            "isUnlockTarget": false
          }
        ]
      },
      "commonChar": {
        "title": "공통 글자 추리",
        "subtitle": "제시어 3개에 공통으로 들어갈 글자를 모아 핵심 단어를 완성하세요.",
        "unlockWord": "부대",
        "rounds": [
          {
            "words": [
              "□모",
              "가□",
              "공□"
            ],
            "common": "부",
            "hint": "1번째 글자"
          },
          {
            "words": [
              "기□",
              "□학",
              "□표"
            ],
            "common": "대",
            "hint": "2번째 글자"
          }
        ]
      },
      "wordSearch": {
        "title": "단어 찾기",
        "subtitle": "의미 힌트를 보고 가로·세로·대각선 한 줄로 이어진 단어를 찾으세요.",
        "gridSize": 5,
        "unlockWord": "동대구",
        "hint": "대구광역시 동쪽에 자리한 교통 중심지"
      }
    },
    "finalBoard": {
      "maxMistakes": 3,
      "groups": [
        {
          "groupId": "amber_03",
          "difficulty": 1,
          "theme": "찌개 앞에 자주 붙는 말",
          "color": "yellow",
          "words": [
            "김치",
            "된장",
            "부대",
            "순두부"
          ]
        },
        {
          "groupId": "moss_03",
          "difficulty": 2,
          "theme": "주요 기차역(KTX) 이름",
          "color": "green",
          "words": [
            "서울",
            "대전",
            "동대구",
            "부산"
          ]
        },
        {
          "groupId": "surf_05",
          "difficulty": 3,
          "theme": "앞에 '손'을 붙여 자주 쓰는 말",
          "color": "blue",
          "words": [
            "수건",
            "바닥",
            "가락",
            "목"
          ]
        },
        {
          "groupId": "void_06",
          "difficulty": 4,
          "theme": "거꾸로 읽어도 다른 뜻이 되는 말",
          "color": "purple",
          "words": [
            "수박",
            "기사",
            "고수",
            "시계"
          ]
        }
      ]
    }
  },
  {
    "id": "gen_008",
    "date": "2027-01-06",
    "score": 16,
    "sharedTags": [
      "신체",
      "다의어",
      "빈칸"
    ],
    "minigames": {
      "jamoMix": {
        "title": "자모 섞기",
        "subtitle": "흩어진 자모를 조합해 숨겨진 단어를 완성하세요. (ㅗ+ㅏ=ㅘ, ㄱ+ㄱ=ㄲ, ㄱ+ㅅ=ㄳ 자동 결합)",
        "unlockWord": "싸움",
        "hint": "의견이나 힘이 충돌해 서로 맞서 겨루는 일",
        "rounds": [
          {
            "answer": "싸움"
          }
        ]
      },
      "chosung": {
        "title": "초성 퀴즈",
        "subtitle": "초성과 한 줄 힌트를 보고 숨겨진 단어를 맞히세요.",
        "unlockWord": "사자",
        "rounds": [
          {
            "answer": "사자",
            "chosung": "ㅅㅈ",
            "hint": "갈기가 멋지고 무리를 지어 사는 큰 고양이과 맹수"
          }
        ]
      },
      "crossword": {
        "title": "미니 가로세로",
        "subtitle": "세로 단어 3개를 모두 맞혀 가로(해금 단어)를 자동으로 완성하세요.",
        "rows": 3,
        "cols": 3,
        "unlockAcrossHintAfterVerticals": true,
        "unlockWord": "호랑이",
        "clues": [
          {
            "id": "across-target",
            "direction": "across",
            "number": 1,
            "row": 1,
            "col": 0,
            "answer": "호랑이",
            "hint": "줄무늬가 있는 사나운 큰 고양이과 동물",
            "isUnlockTarget": true
          },
          {
            "id": "down-1",
            "direction": "down",
            "number": 1,
            "row": 0,
            "col": 0,
            "answer": "신호등",
            "hint": "도로에서 정지와 진행을 알리는 불빛 장치",
            "isUnlockTarget": false
          },
          {
            "id": "down-2",
            "direction": "down",
            "number": 2,
            "row": 0,
            "col": 1,
            "answer": "파랑새",
            "hint": "행복을 상징하는 푸른 빛깔의 새",
            "isUnlockTarget": false
          },
          {
            "id": "down-3",
            "direction": "down",
            "number": 3,
            "row": 0,
            "col": 2,
            "answer": "아이들",
            "hint": "나이가 어린 사람들",
            "isUnlockTarget": false
          }
        ]
      },
      "commonChar": {
        "title": "공통 글자 추리",
        "subtitle": "제시어 3개에 공통으로 들어갈 글자를 모아 핵심 단어를 완성하세요.",
        "unlockWord": "수건",
        "rounds": [
          {
            "words": [
              "호□",
              "가□",
              "□영"
            ],
            "common": "수",
            "hint": "1번째 글자"
          },
          {
            "words": [
              "물□",
              "조□",
              "□강"
            ],
            "common": "건",
            "hint": "2번째 글자"
          }
        ]
      },
      "wordSearch": {
        "title": "단어 찾기",
        "subtitle": "의미 힌트를 보고 가로·세로·대각선 한 줄로 이어진 단어를 찾으세요.",
        "gridSize": 5,
        "unlockWord": "독수리",
        "hint": "넓은 날개로 높이 날아다니는 대형 맹금류"
      }
    },
    "finalBoard": {
      "maxMistakes": 3,
      "groups": [
        {
          "groupId": "amber_07",
          "difficulty": 1,
          "theme": "흔한 성씨이면서 다른 뜻이 있는 말",
          "color": "yellow",
          "words": [
            "강",
            "배",
            "차",
            "박"
          ]
        },
        {
          "groupId": "moss_05",
          "difficulty": 2,
          "theme": "프로야구(KBO) 구단 상징 동물",
          "color": "green",
          "words": [
            "호랑이",
            "사자",
            "곰",
            "독수리"
          ]
        },
        {
          "groupId": "surf_05",
          "difficulty": 3,
          "theme": "앞에 '손'을 붙여 자주 쓰는 말",
          "color": "blue",
          "words": [
            "수건",
            "바닥",
            "가락",
            "목"
          ]
        },
        {
          "groupId": "void_03",
          "difficulty": 4,
          "theme": "앞에 '눈'을 붙일 수 있는 말 (날씨·신체 혼합)",
          "color": "purple",
          "words": [
            "사람",
            "싸움",
            "웃음",
            "물"
          ]
        }
      ]
    }
  },
  {
    "id": "gen_009",
    "date": "2027-01-07",
    "score": 12,
    "sharedTags": [
      "신체",
      "다의어",
      "빈칸"
    ],
    "minigames": {
      "jamoMix": {
        "title": "자모 섞기",
        "subtitle": "흩어진 자모를 조합해 숨겨진 단어를 완성하세요. (ㅗ+ㅏ=ㅘ, ㄱ+ㄱ=ㄲ, ㄱ+ㅅ=ㄳ 자동 결합)",
        "unlockWord": "싸움",
        "hint": "의견이나 힘이 충돌해 서로 맞서 겨루는 일",
        "rounds": [
          {
            "answer": "싸움"
          }
        ]
      },
      "chosung": {
        "title": "초성 퀴즈",
        "subtitle": "초성과 한 줄 힌트를 보고 숨겨진 단어를 맞히세요.",
        "unlockWord": "대전",
        "rounds": [
          {
            "answer": "대전",
            "chosung": "ㄷㅈ",
            "hint": "충청권의 중심이 되는 광역시"
          }
        ]
      },
      "crossword": {
        "title": "미니 가로세로",
        "subtitle": "세로 단어 3개를 모두 맞혀 가로(해금 단어)를 자동으로 완성하세요.",
        "rows": 3,
        "cols": 3,
        "unlockAcrossHintAfterVerticals": true,
        "unlockWord": "동대구",
        "clues": [
          {
            "id": "across-target",
            "direction": "across",
            "number": 1,
            "row": 1,
            "col": 0,
            "answer": "동대구",
            "hint": "대구광역시 동쪽에 자리한 교통 중심지",
            "isUnlockTarget": true
          },
          {
            "id": "down-1",
            "direction": "down",
            "number": 1,
            "row": 0,
            "col": 0,
            "answer": "자동차",
            "hint": "도로 위를 달리는 대표적인 네 바퀴 탈것",
            "isUnlockTarget": false
          },
          {
            "id": "down-2",
            "direction": "down",
            "number": 2,
            "row": 0,
            "col": 1,
            "answer": "기대감",
            "hint": "좋은 일이 있을 것 같아 부푸는 마음",
            "isUnlockTarget": false
          },
          {
            "id": "down-3",
            "direction": "down",
            "number": 3,
            "row": 0,
            "col": 2,
            "answer": "축구공",
            "hint": "발로 차며 경기하는 둥근 스포츠 용품",
            "isUnlockTarget": false
          }
        ]
      },
      "commonChar": {
        "title": "공통 글자 추리",
        "subtitle": "제시어 3개에 공통으로 들어갈 글자를 모아 핵심 단어를 완성하세요.",
        "unlockWord": "부산",
        "rounds": [
          {
            "words": [
              "□모",
              "가□",
              "공□"
            ],
            "common": "부",
            "hint": "1번째 글자"
          },
          {
            "words": [
              "등□",
              "우□",
              "계□"
            ],
            "common": "산",
            "hint": "2번째 글자"
          }
        ]
      },
      "wordSearch": {
        "title": "단어 찾기",
        "subtitle": "의미 힌트를 보고 가로·세로·대각선 한 줄로 이어진 단어를 찾으세요.",
        "gridSize": 5,
        "unlockWord": "서울",
        "hint": "대한민국의 수도"
      }
    },
    "finalBoard": {
      "maxMistakes": 3,
      "groups": [
        {
          "groupId": "amber_07",
          "difficulty": 1,
          "theme": "흔한 성씨이면서 다른 뜻이 있는 말",
          "color": "yellow",
          "words": [
            "강",
            "배",
            "차",
            "박"
          ]
        },
        {
          "groupId": "moss_03",
          "difficulty": 2,
          "theme": "주요 기차역(KTX) 이름",
          "color": "green",
          "words": [
            "서울",
            "대전",
            "동대구",
            "부산"
          ]
        },
        {
          "groupId": "surf_05",
          "difficulty": 3,
          "theme": "앞에 '손'을 붙여 자주 쓰는 말",
          "color": "blue",
          "words": [
            "수건",
            "바닥",
            "가락",
            "목"
          ]
        },
        {
          "groupId": "void_03",
          "difficulty": 4,
          "theme": "앞에 '눈'을 붙일 수 있는 말 (날씨·신체 혼합)",
          "color": "purple",
          "words": [
            "사람",
            "싸움",
            "웃음",
            "물"
          ]
        }
      ]
    }
  }
];
