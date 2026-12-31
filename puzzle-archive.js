// 자동 생성 파일 — node sync-puzzles.mjs 로 generated-puzzles.json 과 minigame-templates.json 에서 생성됩니다.
// 직접 수정하지 말고 원본 JSON을 수정한 뒤 다시 실행하세요.
window.PUZZLE_ARCHIVE = [
  {
    "id": "gen_001",
    "revision": "rev_3a4aaf9e",
    "date": "2026-12-30",
    "score": 31,
    "sharedTags": [
      "브랜드",
      "다의어"
    ],
    "minigames": {
      "jamoMix": {
        "title": "자모 섞기",
        "subtitle": "흩어진 자모를 조합해 숨겨진 단어를 완성하세요. (ㅗ+ㅏ=ㅘ, ㄱ+ㄱ=ㄲ, ㄱ+ㅅ=ㄳ 자동 결합)",
        "unlockWord": "도깨비",
        "hint": "방망이를 들고 장난을 치는 전래 동화 속 존재",
        "rounds": [
          {
            "answer": "도깨비"
          }
        ]
      },
      "chosung": {
        "title": "초성 퀴즈",
        "subtitle": "초성과 한 줄 힌트를 보고 숨겨진 단어를 맞히세요.",
        "unlockWord": "갤러리아",
        "rounds": [
          {
            "answer": "갤러리아",
            "chosung": "ㄱㄹㄹㅇ",
            "hint": "압구정 명품관의 비늘 모양 외관으로 기억되는 쇼핑몰"
          }
        ]
      },
      "crossword": {
        "title": "미니 가로세로",
        "subtitle": "세로 단어 3개를 모두 맞혀 가로(해금 단어)를 자동으로 완성하세요.",
        "rows": 3,
        "cols": 3,
        "unlockAcrossHintAfterVerticals": true,
        "unlockWord": "신세계",
        "clues": [
          {
            "id": "across-target",
            "direction": "across",
            "number": 1,
            "row": 1,
            "col": 0,
            "answer": "신세계",
            "hint": "완전히 새롭고 낯선 세상이나 경지",
            "isUnlockTarget": true
          },
          {
            "id": "down-1",
            "direction": "down",
            "number": 1,
            "row": 0,
            "col": 0,
            "answer": "배신감",
            "hint": "믿었던 사람에게 속아 상처받는 마음",
            "isUnlockTarget": false,
            "example": "믿었던 친구가 거짓말을 해 큰 ___을 느꼈다."
          },
          {
            "id": "down-2",
            "direction": "down",
            "number": 2,
            "row": 0,
            "col": 1,
            "answer": "전세금",
            "hint": "집을 전세로 빌리며 맡기는 보증금",
            "isUnlockTarget": false,
            "example": "계약이 끝나 집주인에게 ___을 돌려받았다."
          },
          {
            "id": "down-3",
            "direction": "down",
            "number": 3,
            "row": 0,
            "col": 2,
            "answer": "기계음",
            "hint": "기계가 돌아가며 내는 소리",
            "isUnlockTarget": false,
            "example": "공장 안에서 규칙적인 ___이 울려 퍼졌다."
          }
        ]
      },
      "commonChar": {
        "title": "공통 글자 추리",
        "subtitle": "제시어 4개에 공통으로 들어갈 글자를 모아 핵심 단어를 완성하세요.",
        "unlockWord": "참깨",
        "rounds": [
          {
            "words": [
              "□여",
              "□석",
              "□고",
              "□기름"
            ],
            "common": "참",
            "hint": "1번째 글자"
          },
          {
            "words": [
              "들□",
              "통□",
              "흑□",
              "□소금"
            ],
            "common": "깨",
            "hint": "2번째 글자"
          }
        ]
      },
      "wordSearch": {
        "title": "단어 찾기",
        "subtitle": "의미 힌트를 보고 가로·세로·대각선 한 줄로 이어진 단어를 찾으세요.",
        "gridSize": 5,
        "unlockWord": "토마토",
        "hint": "빨갛게 익어 샐러드와 파스타 소스에 자주 쓰이는 열매"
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
            "갤러리아"
          ]
        },
        {
          "groupId": "surf_07",
          "difficulty": 3,
          "theme": "유명 한국 드라마 제목",
          "color": "blue",
          "words": [
            "도깨비",
            "시그널",
            "미생",
            "무빙"
          ]
        },
        {
          "groupId": "void_12",
          "difficulty": 4,
          "theme": "첫 글자와 끝 글자가 같은 세 글자 말",
          "color": "purple",
          "words": [
            "토마토",
            "기러기",
            "스위스",
            "별똥별"
          ]
        }
      ]
    }
  },
  {
    "id": "gen_004",
    "revision": "rev_80ca7663",
    "date": "2026-12-31",
    "score": 20,
    "sharedTags": [
      "자연",
      "신체"
    ],
    "minigames": {
      "jamoMix": {
        "title": "자모 섞기",
        "subtitle": "흩어진 자모를 조합해 숨겨진 단어를 완성하세요. (ㅗ+ㅏ=ㅘ, ㄱ+ㄱ=ㄲ, ㄱ+ㅅ=ㄳ 자동 결합)",
        "unlockWord": "광안리",
        "hint": "밤이면 다이아몬드 브리지가 반짝이는 부산의 바닷가",
        "rounds": [
          {
            "answer": "광안리"
          }
        ]
      },
      "chosung": {
        "title": "초성 퀴즈",
        "subtitle": "초성과 한 줄 힌트를 보고 숨겨진 단어를 맞히세요.",
        "unlockWord": "수건",
        "rounds": [
          {
            "answer": "수건",
            "chosung": "ㅅㄱ",
            "hint": "세수나 샤워 뒤에 물기를 톡톡 닦아내는 천"
          }
        ]
      },
      "crossword": {
        "title": "미니 가로세로",
        "subtitle": "세로 단어 3개를 모두 맞혀 가로(해금 단어)를 자동으로 완성하세요.",
        "rows": 3,
        "cols": 3,
        "unlockAcrossHintAfterVerticals": true,
        "unlockWord": "경포대",
        "clues": [
          {
            "id": "across-target",
            "direction": "across",
            "number": 1,
            "row": 1,
            "col": 0,
            "answer": "경포대",
            "hint": "달빛이 호수와 바다에 비치는 강릉의 명소",
            "isUnlockTarget": true
          },
          {
            "id": "down-1",
            "direction": "down",
            "number": 1,
            "row": 0,
            "col": 0,
            "answer": "풍경화",
            "hint": "산과 바다 같은 자연을 담은 그림",
            "isUnlockTarget": false,
            "example": "전시회에서 설악산을 그린 ___에 눈길이 갔다."
          },
          {
            "id": "down-2",
            "direction": "down",
            "number": 2,
            "row": 0,
            "col": 1,
            "answer": "대포알",
            "hint": "옛날 큰 포에 넣어 쏘던 둥근 쇠공",
            "isUnlockTarget": false,
            "example": "성벽 위 전시관에서 무거운 쇠 ___을 보았다."
          },
          {
            "id": "down-3",
            "direction": "down",
            "number": 3,
            "row": 0,
            "col": 2,
            "answer": "최대치",
            "hint": "더 올라갈 수 없는 가장 높은 수준",
            "isUnlockTarget": false,
            "example": "오늘 운동 기록이 개인 ___를 경신했다."
          }
        ]
      },
      "commonChar": {
        "title": "공통 글자 추리",
        "subtitle": "제시어 4개에 공통으로 들어갈 글자를 모아 핵심 단어를 완성하세요.",
        "unlockWord": "수박",
        "rounds": [
          {
            "words": [
              "호□",
              "가□",
              "□영",
              "□족관"
            ],
            "common": "수",
            "hint": "1번째 글자"
          },
          {
            "words": [
              "호□",
              "대□",
              "□자",
              "□물관"
            ],
            "common": "박",
            "hint": "2번째 글자"
          }
        ]
      },
      "wordSearch": {
        "title": "단어 찾기",
        "subtitle": "의미 힌트를 보고 가로·세로·대각선 한 줄로 이어진 단어를 찾으세요.",
        "gridSize": 5,
        "unlockWord": "해운대",
        "hint": "고층 빌딩과 백사장이 함께 어우러진 부산의 대표 명소"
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
          "groupId": "moss_11",
          "difficulty": 2,
          "theme": "한국의 유명 해수욕장 이름",
          "color": "green",
          "words": [
            "해운대",
            "경포대",
            "광안리",
            "대천"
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
    "id": "gen_003",
    "revision": "rev_04da1fa6",
    "date": "2027-01-01",
    "score": 28,
    "sharedTags": [
      "동물",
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
        "unlockWord": "백조",
        "rounds": [
          {
            "answer": "백조",
            "chosung": "ㅂㅈ",
            "hint": "물 위를 우아하게 떠다니는 하얀 대형 물새"
          }
        ]
      },
      "crossword": {
        "title": "미니 가로세로",
        "subtitle": "세로 단어 3개를 모두 맞혀 가로(해금 단어)를 자동으로 완성하세요.",
        "rows": 3,
        "cols": 3,
        "unlockAcrossHintAfterVerticals": true,
        "unlockWord": "독수리",
        "clues": [
          {
            "id": "across-target",
            "direction": "across",
            "number": 1,
            "row": 1,
            "col": 0,
            "answer": "독수리",
            "hint": "넓은 날개로 높은 하늘을 선회하는 큰 새",
            "isUnlockTarget": true
          },
          {
            "id": "down-1",
            "direction": "down",
            "number": 1,
            "row": 0,
            "col": 0,
            "answer": "고독감",
            "hint": "홀로 남겨진 듯 쓸쓸하고 외로운 마음",
            "isUnlockTarget": false,
            "example": "타지에서 혼자 살며 문득 깊은 ___을 느꼈다."
          },
          {
            "id": "down-2",
            "direction": "down",
            "number": 2,
            "row": 0,
            "col": 1,
            "answer": "정수기",
            "hint": "물을 깨끗이 걸러 바로 마시게 하는 기기",
            "isUnlockTarget": false,
            "example": "부엌 ___에서 시원한 물 한 잔을 따랐다."
          },
          {
            "id": "down-3",
            "direction": "down",
            "number": 3,
            "row": 0,
            "col": 2,
            "answer": "요리사",
            "hint": "재료를 다듬어 음식을 만드는 직업",
            "isUnlockTarget": false,
            "example": "식당 주방에서 ___가 불을 다루며 음식을 볶고 있다."
          }
        ]
      },
      "commonChar": {
        "title": "공통 글자 추리",
        "subtitle": "제시어 4개에 공통으로 들어갈 글자를 모아 핵심 단어를 완성하세요.",
        "unlockWord": "하늘",
        "rounds": [
          {
            "words": [
              "□루",
              "□마",
              "□얀",
              "은□수"
            ],
            "common": "하",
            "hint": "1번째 글자"
          },
          {
            "words": [
              "바□",
              "그□",
              "오□",
              "마□종"
            ],
            "common": "늘",
            "hint": "2번째 글자"
          }
        ]
      },
      "wordSearch": {
        "title": "단어 찾기",
        "subtitle": "의미 힌트를 보고 가로·세로·대각선 한 줄로 이어진 단어를 찾으세요.",
        "gridSize": 5,
        "unlockWord": "호랑이",
        "hint": "몸에 검은 줄무늬가 있는 큰 고양이과 맹수"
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
            "김치",
            "참깨",
            "사리",
            "육개장"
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
    "id": "gen_006",
    "revision": "rev_9efe9dda",
    "date": "2027-01-02",
    "score": 17,
    "sharedTags": [
      "다의어",
      "신체",
      "생활"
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
        "unlockWord": "세븐",
        "rounds": [
          {
            "answer": "세븐",
            "chosung": "ㅅㅂ",
            "hint": "영어 숫자 7을 뜻하며 행운의 상징으로 자주 쓰이는 말"
          }
        ]
      },
      "crossword": {
        "title": "미니 가로세로",
        "subtitle": "세로 단어 3개를 모두 맞혀 가로(해금 단어)를 자동으로 완성하세요.",
        "rows": 3,
        "cols": 3,
        "unlockAcrossHintAfterVerticals": true,
        "unlockWord": "이마트",
        "clues": [
          {
            "id": "across-target",
            "direction": "across",
            "number": 1,
            "row": 1,
            "col": 0,
            "answer": "이마트",
            "hint": "국내에서 널리 알려진 대형 마트 이름",
            "isUnlockTarget": true
          },
          {
            "id": "down-1",
            "direction": "down",
            "number": 1,
            "row": 0,
            "col": 0,
            "answer": "종이컵",
            "hint": "종이로 만들어 한 번 쓰고 버리는 컵",
            "isUnlockTarget": false,
            "example": "정수기 옆에 비치된 ___으로 물을 마셨다."
          },
          {
            "id": "down-2",
            "direction": "down",
            "number": 2,
            "row": 0,
            "col": 1,
            "answer": "토마토",
            "hint": "빨갛게 익는 둥근 열매 채소",
            "isUnlockTarget": false,
            "example": "잘 익은 빨간 ___를 썰어 샐러드에 넣었다."
          },
          {
            "id": "down-3",
            "direction": "down",
            "number": 3,
            "row": 0,
            "col": 2,
            "answer": "노트북",
            "hint": "들고 다닐 수 있는 휴대용 컴퓨터",
            "isUnlockTarget": false,
            "example": "카페에 앉아 ___을 열어 보고서를 작성했다."
          }
        ]
      },
      "commonChar": {
        "title": "공통 글자 추리",
        "subtitle": "제시어 4개에 공통으로 들어갈 글자를 모아 핵심 단어를 완성하세요.",
        "unlockWord": "오해",
        "rounds": [
          {
            "words": [
              "정□",
              "□전",
              "□후",
              "□리발"
            ],
            "common": "오",
            "hint": "1번째 글자"
          },
          {
            "words": [
              "서□",
              "동□",
              "□안",
              "□돋이"
            ],
            "common": "해",
            "hint": "2번째 글자"
          }
        ]
      },
      "wordSearch": {
        "title": "단어 찾기",
        "subtitle": "의미 힌트를 보고 가로·세로·대각선 한 줄로 이어진 단어를 찾으세요.",
        "gridSize": 5,
        "unlockWord": "미니스톱",
        "hint": "소프트 아이스크림과 즉석 닭꼬치로 추억이 깊은 가게"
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
            "손",
            "신",
            "차",
            "박"
          ]
        },
        {
          "groupId": "moss_09",
          "difficulty": 2,
          "theme": "국내 주요 편의점 브랜드",
          "color": "green",
          "words": [
            "세븐",
            "이마트",
            "미니스톱",
            "씨유"
          ]
        },
        {
          "groupId": "surf_11",
          "difficulty": 3,
          "theme": "'풀다'와 자주 함께 쓰는 대상",
          "color": "blue",
          "words": [
            "오해",
            "매듭",
            "숙제",
            "피로"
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
    "id": "gen_005",
    "revision": "rev_8b26310d",
    "date": "2027-01-03",
    "score": 23,
    "sharedTags": [
      "브랜드",
      "다의어",
      "말장난"
    ],
    "minigames": {
      "jamoMix": {
        "title": "자모 섞기",
        "subtitle": "흩어진 자모를 조합해 숨겨진 단어를 완성하세요. (ㅗ+ㅏ=ㅘ, ㄱ+ㄱ=ㄲ, ㄱ+ㅅ=ㄳ 자동 결합)",
        "unlockWord": "라떼",
        "hint": "에스프레소에 따뜻한 우유를 부드럽게 부어 마시는 음료",
        "rounds": [
          {
            "answer": "라떼"
          }
        ]
      },
      "chosung": {
        "title": "초성 퀴즈",
        "subtitle": "초성과 한 줄 힌트를 보고 숨겨진 단어를 맞히세요.",
        "unlockWord": "백조",
        "rounds": [
          {
            "answer": "백조",
            "chosung": "ㅂㅈ",
            "hint": "물 위를 우아하게 떠다니는 하얀 대형 물새"
          }
        ]
      },
      "crossword": {
        "title": "미니 가로세로",
        "subtitle": "세로 단어 3개를 모두 맞혀 가로(해금 단어)를 자동으로 완성하세요.",
        "rows": 3,
        "cols": 3,
        "unlockAcrossHintAfterVerticals": true,
        "unlockWord": "신세계",
        "clues": [
          {
            "id": "across-target",
            "direction": "across",
            "number": 1,
            "row": 1,
            "col": 0,
            "answer": "신세계",
            "hint": "완전히 새롭고 낯선 세상이나 경지",
            "isUnlockTarget": true
          },
          {
            "id": "down-1",
            "direction": "down",
            "number": 1,
            "row": 0,
            "col": 0,
            "answer": "배신감",
            "hint": "믿었던 사람에게 속아 상처받는 마음",
            "isUnlockTarget": false,
            "example": "믿었던 친구가 거짓말을 해 큰 ___을 느꼈다."
          },
          {
            "id": "down-2",
            "direction": "down",
            "number": 2,
            "row": 0,
            "col": 1,
            "answer": "전세금",
            "hint": "집을 전세로 빌리며 맡기는 보증금",
            "isUnlockTarget": false,
            "example": "계약이 끝나 집주인에게 ___을 돌려받았다."
          },
          {
            "id": "down-3",
            "direction": "down",
            "number": 3,
            "row": 0,
            "col": 2,
            "answer": "기계음",
            "hint": "기계가 돌아가며 내는 소리",
            "isUnlockTarget": false,
            "example": "공장 안에서 규칙적인 ___이 울려 퍼졌다."
          }
        ]
      },
      "commonChar": {
        "title": "공통 글자 추리",
        "subtitle": "제시어 4개에 공통으로 들어갈 글자를 모아 핵심 단어를 완성하세요.",
        "unlockWord": "나리",
        "rounds": [
          {
            "words": [
              "□라",
              "□무",
              "□비",
              "□들이"
            ],
            "common": "나",
            "hint": "1번째 글자"
          },
          {
            "words": [
              "유□",
              "소□",
              "머□",
              "□본끈"
            ],
            "common": "리",
            "hint": "2번째 글자"
          }
        ]
      },
      "wordSearch": {
        "title": "단어 찾기",
        "subtitle": "의미 힌트를 보고 가로·세로·대각선 한 줄로 이어진 단어를 찾으세요.",
        "gridSize": 5,
        "unlockWord": "갤러리아",
        "hint": "압구정 명품관의 비늘 모양 외관으로 기억되는 쇼핑몰"
      }
    },
    "finalBoard": {
      "maxMistakes": 3,
      "groups": [
        {
          "groupId": "amber_11",
          "difficulty": 1,
          "theme": "카페의 대표 커피 메뉴",
          "color": "yellow",
          "words": [
            "라떼",
            "모카",
            "카푸치노",
            "아메리카노"
          ]
        },
        {
          "groupId": "moss_04",
          "difficulty": 2,
          "theme": "국내 주요 백화점 이름",
          "color": "green",
          "words": [
            "신세계",
            "동아",
            "한화",
            "갤러리아"
          ]
        },
        {
          "groupId": "surf_06",
          "difficulty": 3,
          "theme": "첫 글자가 색깔을 뜻하는 한자어",
          "color": "blue",
          "words": [
            "백조",
            "황금",
            "녹차",
            "홍차"
          ]
        },
        {
          "groupId": "void_09",
          "difficulty": 4,
          "theme": "앞에 '개'를 붙여 다른 뜻이 되는 말",
          "color": "purple",
          "words": [
            "나리",
            "미",
            "살구",
            "발"
          ]
        }
      ]
    }
  },
  {
    "id": "gen_007",
    "revision": "rev_ef274ef7",
    "date": "2027-01-04",
    "score": 17,
    "sharedTags": [
      "전통"
    ],
    "minigames": {
      "jamoMix": {
        "title": "자모 섞기",
        "subtitle": "흩어진 자모를 조합해 숨겨진 단어를 완성하세요. (ㅗ+ㅏ=ㅘ, ㄱ+ㄱ=ㄲ, ㄱ+ㅅ=ㄳ 자동 결합)",
        "unlockWord": "꽹과리",
        "hint": "채로 두드려 맑고 카랑카랑한 소리를 내는 둥근 놋쇠 그릇",
        "rounds": [
          {
            "answer": "꽹과리"
          }
        ]
      },
      "chosung": {
        "title": "초성 퀴즈",
        "subtitle": "초성과 한 줄 힌트를 보고 숨겨진 단어를 맞히세요.",
        "unlockWord": "운동",
        "rounds": [
          {
            "answer": "운동",
            "chosung": "ㅇㄷ",
            "hint": "건강과 체력을 기르기 위해 몸을 움직이는 활동"
          }
        ]
      },
      "crossword": {
        "title": "미니 가로세로",
        "subtitle": "세로 단어 3개를 모두 맞혀 가로(해금 단어)를 자동으로 완성하세요.",
        "rows": 4,
        "cols": 3,
        "unlockAcrossHintAfterVerticals": true,
        "unlockWord": "창덕궁",
        "clues": [
          {
            "id": "across-target",
            "direction": "across",
            "number": 1,
            "row": 1,
            "col": 0,
            "answer": "창덕궁",
            "hint": "아름다운 후원 정원으로 유네스코에 등재된 옛 궁궐",
            "isUnlockTarget": true
          },
          {
            "id": "down-1",
            "direction": "down",
            "number": 1,
            "row": 0,
            "col": 0,
            "answer": "합창단",
            "hint": "여럿이 화음을 맞춰 노래하는 모임",
            "isUnlockTarget": false,
            "example": "축제 무대에서 학교 ___이 아름다운 화음을 들려주었다."
          },
          {
            "id": "down-2",
            "direction": "down",
            "number": 2,
            "row": 0,
            "col": 1,
            "answer": "도덕성",
            "hint": "올바른 양심과 도리를 지키는 성질",
            "isUnlockTarget": false,
            "example": "사회적 신뢰를 쌓으려면 지도자의 ___이 중요하다."
          },
          {
            "id": "down-3",
            "direction": "down",
            "number": 3,
            "row": 1,
            "col": 2,
            "answer": "궁금증",
            "hint": "알고 싶어서 자꾸 마음이 쓰이는 느낌",
            "isUnlockTarget": false,
            "example": "다음 화 내용이 너무 알고 싶어 ___을 참기 힘들었다."
          }
        ]
      },
      "commonChar": {
        "title": "공통 글자 추리",
        "subtitle": "제시어 4개에 공통으로 들어갈 글자를 모아 핵심 단어를 완성하세요.",
        "unlockWord": "강당",
        "rounds": [
          {
            "words": [
              "한□",
              "□물",
              "□도",
              "□아지"
            ],
            "common": "강",
            "hint": "1번째 글자"
          },
          {
            "words": [
              "식□",
              "□연",
              "□황",
              "□근밭"
            ],
            "common": "당",
            "hint": "2번째 글자"
          }
        ]
      },
      "wordSearch": {
        "title": "단어 찾기",
        "subtitle": "의미 힌트를 보고 가로·세로·대각선 한 줄로 이어진 단어를 찾으세요.",
        "gridSize": 5,
        "unlockWord": "경복궁",
        "hint": "광화문과 근정전이 자리한 서울의 대표적인 옛 궁궐"
      }
    },
    "finalBoard": {
      "maxMistakes": 3,
      "groups": [
        {
          "groupId": "amber_10",
          "difficulty": 1,
          "theme": "사물놀이 대표 악기",
          "color": "yellow",
          "words": [
            "꽹과리",
            "장구",
            "북",
            "징"
          ]
        },
        {
          "groupId": "moss_12",
          "difficulty": 2,
          "theme": "서울에 있는 조선 시대 고궁",
          "color": "green",
          "words": [
            "경복궁",
            "창덕궁",
            "덕수궁",
            "창경궁"
          ]
        },
        {
          "groupId": "surf_03",
          "difficulty": 3,
          "theme": "뒤에 '장'을 붙여 장소·문서가 되는 말",
          "color": "blue",
          "words": [
            "운동",
            "주차",
            "초대",
            "표창"
          ]
        },
        {
          "groupId": "void_11",
          "difficulty": 4,
          "theme": "모든 글자의 받침이 'ㅇ'인 두 글자 말",
          "color": "purple",
          "words": [
            "강당",
            "방송",
            "상상",
            "풍경"
          ]
        }
      ]
    }
  },
  {
    "id": "gen_008",
    "revision": "rev_75789bb5",
    "date": "2027-01-05",
    "score": 16,
    "sharedTags": [
      "다의어",
      "음식",
      "생활",
      "기기",
      "빈칸"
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
        "unlockWord": "세탁",
        "rounds": [
          {
            "answer": "세탁",
            "chosung": "ㅅㅌ",
            "hint": "더러워진 옷을 물과 세제로 깨끗이 빠는 일"
          }
        ]
      },
      "crossword": {
        "title": "미니 가로세로",
        "subtitle": "세로 단어 3개를 모두 맞혀 가로(해금 단어)를 자동으로 완성하세요.",
        "rows": 4,
        "cols": 3,
        "unlockAcrossHintAfterVerticals": true,
        "unlockWord": "네이버",
        "clues": [
          {
            "id": "across-target",
            "direction": "across",
            "number": 1,
            "row": 1,
            "col": 0,
            "answer": "네이버",
            "hint": "초록색 검색창으로 일상 궁금증을 찾아보는 포털",
            "isUnlockTarget": true
          },
          {
            "id": "down-1",
            "direction": "down",
            "number": 1,
            "row": 1,
            "col": 0,
            "answer": "네티즌",
            "hint": "인터넷을 활발하게 이용하는 사람",
            "isUnlockTarget": false,
            "example": "새 기사에 많은 ___들이 댓글로 의견을 남겼다."
          },
          {
            "id": "down-2",
            "direction": "down",
            "number": 2,
            "row": 1,
            "col": 1,
            "answer": "이야기",
            "hint": "누군가에게 들려주는 재미있는 사연",
            "isUnlockTarget": false,
            "example": "할머니께서 옛날 재미있는 ___를 들려주셨다."
          },
          {
            "id": "down-3",
            "direction": "down",
            "number": 3,
            "row": 1,
            "col": 2,
            "answer": "버스표",
            "hint": "버스를 탈 때 내는 승차권",
            "isUnlockTarget": false,
            "example": "터미널 창구에서 서울행 ___를 예매했다."
          }
        ]
      },
      "commonChar": {
        "title": "공통 글자 추리",
        "subtitle": "제시어 4개에 공통으로 들어갈 글자를 모아 핵심 단어를 완성하세요.",
        "unlockWord": "하늘",
        "rounds": [
          {
            "words": [
              "□루",
              "□마",
              "□얀",
              "은□수"
            ],
            "common": "하",
            "hint": "1번째 글자"
          },
          {
            "words": [
              "바□",
              "그□",
              "오□",
              "마□종"
            ],
            "common": "늘",
            "hint": "2번째 글자"
          }
        ]
      },
      "wordSearch": {
        "title": "단어 찾기",
        "subtitle": "의미 힌트를 보고 가로·세로·대각선 한 줄로 이어진 단어를 찾으세요.",
        "gridSize": 5,
        "unlockWord": "카카오",
        "hint": "초콜릿의 원료가 되는 열대 열매 이름"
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
            "청국장",
            "된장",
            "동태",
            "순두부"
          ]
        },
        {
          "groupId": "moss_10",
          "difficulty": 2,
          "theme": "한국인이 자주 쓰는 모바일 앱·플랫폼",
          "color": "green",
          "words": [
            "카카오",
            "네이버",
            "토스",
            "배민"
          ]
        },
        {
          "groupId": "surf_09",
          "difficulty": 3,
          "theme": "뒤에 '기'를 붙이면 가전제품이 되는 말",
          "color": "blue",
          "words": [
            "세탁",
            "청소",
            "선풍",
            "건조"
          ]
        },
        {
          "groupId": "void_04",
          "difficulty": 4,
          "theme": "앞에 '밤'을 붙일 수 있는 말 (시간·열매 혼합)",
          "color": "purple",
          "words": [
            "하늘",
            "새",
            "길",
            "양갱"
          ]
        }
      ]
    }
  },
  {
    "id": "gen_009",
    "revision": "rev_4fa75f26",
    "date": "2027-01-06",
    "score": 9,
    "sharedTags": [
      "다의어",
      "빈칸",
      "복합어"
    ],
    "minigames": {
      "jamoMix": {
        "title": "자모 섞기",
        "subtitle": "흩어진 자모를 조합해 숨겨진 단어를 완성하세요. (ㅗ+ㅏ=ㅘ, ㄱ+ㄱ=ㄲ, ㄱ+ㅅ=ㄳ 자동 결합)",
        "unlockWord": "회계",
        "hint": "돈과 재산의 출입을 계산하고 기록하는 일",
        "rounds": [
          {
            "answer": "회계"
          }
        ]
      },
      "chosung": {
        "title": "초성 퀴즈",
        "subtitle": "초성과 한 줄 힌트를 보고 숨겨진 단어를 맞히세요.",
        "unlockWord": "국민",
        "rounds": [
          {
            "answer": "국민",
            "chosung": "ㄱㅁ",
            "hint": "나라를 이루는 사람들"
          }
        ]
      },
      "crossword": {
        "title": "미니 가로세로",
        "subtitle": "세로 단어 2개를 모두 맞혀 가로(해금 단어)를 자동으로 완성하세요.",
        "rows": 4,
        "cols": 2,
        "unlockAcrossHintAfterVerticals": true,
        "unlockWord": "배추",
        "clues": [
          {
            "id": "across-target",
            "direction": "across",
            "number": 1,
            "row": 1,
            "col": 0,
            "answer": "배추",
            "hint": "김장철에 소금에 절여 빨간 양념을 바르는 채소",
            "isUnlockTarget": true
          },
          {
            "id": "down-1",
            "direction": "down",
            "number": 1,
            "row": 0,
            "col": 0,
            "answer": "후배님",
            "hint": "나보다 늦게 들어온 사람을 존중해 부르는 말",
            "isUnlockTarget": false,
            "example": "동아리에서 ___에게 활동 노하우를 친절히 알려 주었다."
          },
          {
            "id": "down-2",
            "direction": "down",
            "number": 2,
            "row": 1,
            "col": 1,
            "answer": "추석날",
            "hint": "음력 팔월 보름에 송편을 먹는 큰 명절날",
            "isUnlockTarget": false,
            "example": "보름달이 뜬 ___ 온 가족이 송편을 빚었다."
          }
        ]
      },
      "commonChar": {
        "title": "공통 글자 추리",
        "subtitle": "제시어 4개에 공통으로 들어갈 글자를 모아 핵심 단어를 완성하세요.",
        "unlockWord": "자신",
        "rounds": [
          {
            "words": [
              "의□",
              "모□",
              "□유",
              "□전거"
            ],
            "common": "자",
            "hint": "1번째 글자"
          },
          {
            "words": [
              "정□",
              "□발",
              "□문",
              "□호등"
            ],
            "common": "신",
            "hint": "2번째 글자"
          }
        ]
      },
      "wordSearch": {
        "title": "단어 찾기",
        "subtitle": "의미 힌트를 보고 가로·세로·대각선 한 줄로 이어진 단어를 찾으세요.",
        "gridSize": 5,
        "unlockWord": "기업",
        "hint": "재화나 서비스를 만들어 파는 경제 조직"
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
            "신한",
            "부산"
          ]
        },
        {
          "groupId": "surf_02",
          "difficulty": 3,
          "theme": "뒤에 '사'를 붙이면 직업이 되는 말",
          "color": "blue",
          "words": [
            "미용",
            "변호",
            "회계",
            "요리"
          ]
        },
        {
          "groupId": "void_10",
          "difficulty": 4,
          "theme": "뒤에 '감'을 붙이면 자주 쓰는 말 (감정·지위 혼합)",
          "color": "purple",
          "words": [
            "자신",
            "사명",
            "책임",
            "대"
          ]
        }
      ]
    }
  },
  {
    "id": "gen_002",
    "revision": "rev_c98045d2",
    "date": "2027-01-07",
    "score": 20,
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
        "unlockWord": "국민",
        "rounds": [
          {
            "answer": "국민",
            "chosung": "ㄱㅁ",
            "hint": "나라를 이루는 사람들"
          }
        ]
      },
      "crossword": {
        "title": "미니 가로세로",
        "subtitle": "세로 단어 2개를 모두 맞혀 가로(해금 단어)를 자동으로 완성하세요.",
        "rows": 3,
        "cols": 2,
        "unlockAcrossHintAfterVerticals": true,
        "unlockWord": "기업",
        "clues": [
          {
            "id": "across-target",
            "direction": "across",
            "number": 1,
            "row": 1,
            "col": 0,
            "answer": "기업",
            "hint": "재화나 서비스를 만들어 파는 경제 조직",
            "isUnlockTarget": true
          },
          {
            "id": "down-1",
            "direction": "down",
            "number": 1,
            "row": 0,
            "col": 0,
            "answer": "전기차",
            "hint": "배터리 힘으로 조용히 달리는 탈것",
            "isUnlockTarget": false,
            "example": "충전소에서 ___ 배터리를 채운 뒤 출발했다."
          },
          {
            "id": "down-2",
            "direction": "down",
            "number": 2,
            "row": 0,
            "col": 1,
            "answer": "수업료",
            "hint": "배움을 위해 학교나 학원에 내는 비용",
            "isUnlockTarget": false,
            "example": "새 학기 등록 기간에 맞춰 ___를 납부했다."
          }
        ]
      },
      "commonChar": {
        "title": "공통 글자 추리",
        "subtitle": "제시어 4개에 공통으로 들어갈 글자를 모아 핵심 단어를 완성하세요.",
        "unlockWord": "오해",
        "rounds": [
          {
            "words": [
              "정□",
              "□전",
              "□후",
              "□리발"
            ],
            "common": "오",
            "hint": "1번째 글자"
          },
          {
            "words": [
              "서□",
              "동□",
              "□안",
              "□돋이"
            ],
            "common": "해",
            "hint": "2번째 글자"
          }
        ]
      },
      "wordSearch": {
        "title": "단어 찾기",
        "subtitle": "의미 힌트를 보고 가로·세로·대각선 한 줄로 이어진 단어를 찾으세요.",
        "gridSize": 5,
        "unlockWord": "순두부",
        "hint": "콩물을 굳힐 때 눌러 짜지 않아 아주 부드러운 두부"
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
          "groupId": "surf_11",
          "difficulty": 3,
          "theme": "'풀다'와 자주 함께 쓰는 대상",
          "color": "blue",
          "words": [
            "오해",
            "문제",
            "긴장",
            "피로"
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
  }
];
