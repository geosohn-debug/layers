// 자동 생성 파일 — node sync-puzzles.mjs 로 generated-puzzles.json 과 minigame-templates.json 에서 생성됩니다.
// 직접 수정하지 말고 원본 JSON을 수정한 뒤 다시 실행하세요.
window.PUZZLE_ARCHIVE = [
  {
    "id": "gen_001",
    "revision": "rev_c5e4db23",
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
        "unlockWord": "육개장",
        "rounds": [
          {
            "answer": "육개장",
            "chosung": "ㅇㄱㅈ",
            "hint": "소고기와 대파·고사리를 넣고 얼큰하게 끓인 국"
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
        "unlockWord": "갤러리아",
        "hint": "명품관으로 유명한 국내 대형 백화점 브랜드"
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
    "id": "gen_002",
    "revision": "rev_0b47b0b9",
    "date": "2026-12-31",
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
        "subtitle": "제시어 4개에 공통으로 들어갈 글자를 모아 핵심 단어를 완성하세요.",
        "unlockWord": "국민",
        "rounds": [
          {
            "words": [
              "한□",
              "외□",
              "□가",
              "□어책"
            ],
            "common": "국",
            "hint": "1번째 글자"
          },
          {
            "words": [
              "시□",
              "□족",
              "주□",
              "□속촌"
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
    "id": "gen_003",
    "revision": "rev_fd37a129",
    "date": "2027-01-01",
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
        "hint": "에스프레소에 따뜻한 우유를 섞어 만든 커피",
        "rounds": [
          {
            "answer": "라떼"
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
            "hint": "명품관으로 유명한 국내 대형 백화점 브랜드"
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
            "isUnlockTarget": false
          },
          {
            "id": "down-2",
            "direction": "down",
            "number": 2,
            "row": 0,
            "col": 1,
            "answer": "전세금",
            "hint": "집을 전세로 빌리며 맡기는 보증금",
            "isUnlockTarget": false
          },
          {
            "id": "down-3",
            "direction": "down",
            "number": 3,
            "row": 0,
            "col": 2,
            "answer": "기계음",
            "hint": "기계가 돌아가며 내는 소리",
            "isUnlockTarget": false
          }
        ]
      },
      "commonChar": {
        "title": "공통 글자 추리",
        "subtitle": "제시어 4개에 공통으로 들어갈 글자를 모아 핵심 단어를 완성하세요.",
        "unlockWord": "모카",
        "rounds": [
          {
            "words": [
              "□자",
              "이□",
              "규□",
              "□기향"
            ],
            "common": "모",
            "hint": "1번째 글자"
          },
          {
            "words": [
              "□페",
              "□드",
              "조□",
              "□메라"
            ],
            "common": "카",
            "hint": "2번째 글자"
          }
        ]
      },
      "wordSearch": {
        "title": "단어 찾기",
        "subtitle": "의미 힌트를 보고 가로·세로·대각선 한 줄로 이어진 단어를 찾으세요.",
        "gridSize": 5,
        "unlockWord": "카푸치노",
        "hint": "우유 거품을 풍성하게 올린 커피 메뉴"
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
            "황금",
            "녹차",
            "흑판",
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
    "id": "gen_005",
    "revision": "rev_4d0ec292",
    "date": "2027-01-02",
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
        "hint": "부산 수영구에 있는 유명한 바닷가 명소",
        "rounds": [
          {
            "answer": "광안리"
          }
        ]
      },
      "chosung": {
        "title": "초성 퀴즈",
        "subtitle": "초성과 한 줄 힌트를 보고 숨겨진 단어를 맞히세요.",
        "unlockWord": "대천",
        "rounds": [
          {
            "answer": "대천",
            "chosung": "ㄷㅊ",
            "hint": "충남 보령에 있는 유명한 서해 해수욕장 지역"
          }
        ]
      },
      "crossword": {
        "title": "미니 가로세로",
        "subtitle": "세로 단어 3개를 모두 맞혀 가로(해금 단어)를 자동으로 완성하세요.",
        "rows": 3,
        "cols": 3,
        "unlockAcrossHintAfterVerticals": true,
        "unlockWord": "해운대",
        "clues": [
          {
            "id": "across-target",
            "direction": "across",
            "number": 1,
            "row": 1,
            "col": 0,
            "answer": "해운대",
            "hint": "부산에 있는 유명한 바닷가 명소",
            "isUnlockTarget": true
          },
          {
            "id": "down-1",
            "direction": "down",
            "number": 1,
            "row": 0,
            "col": 0,
            "answer": "동해안",
            "hint": "동해와 맞닿아 있는 해안 지역",
            "isUnlockTarget": false
          },
          {
            "id": "down-2",
            "direction": "down",
            "number": 2,
            "row": 0,
            "col": 1,
            "answer": "행운아",
            "hint": "좋은 일이 자꾸 생기는 복 많은 사람",
            "isUnlockTarget": false
          },
          {
            "id": "down-3",
            "direction": "down",
            "number": 3,
            "row": 0,
            "col": 2,
            "answer": "기대감",
            "hint": "좋은 일이 있을 것 같아 부푸는 마음",
            "isUnlockTarget": false
          }
        ]
      },
      "commonChar": {
        "title": "공통 글자 추리",
        "subtitle": "제시어 4개에 공통으로 들어갈 글자를 모아 핵심 단어를 완성하세요.",
        "unlockWord": "수건",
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
              "물□",
              "조□",
              "□강",
              "□전지"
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
        "unlockWord": "경포대",
        "hint": "강원도 강릉에 있는 유명한 동해 바닷가 명소"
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
    "id": "gen_006",
    "revision": "rev_ff4a8d26",
    "date": "2027-01-03",
    "score": 17,
    "sharedTags": [
      "다의어",
      "음식",
      "생활"
    ],
    "minigames": {
      "jamoMix": {
        "title": "자모 섞기",
        "subtitle": "흩어진 자모를 조합해 숨겨진 단어를 완성하세요. (ㅗ+ㅏ=ㅘ, ㄱ+ㄱ=ㄲ, ㄱ+ㅅ=ㄳ 자동 결합)",
        "unlockWord": "씨유",
        "hint": "대한민국에서 널리 운영되는 편의점 이름",
        "rounds": [
          {
            "answer": "씨유"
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
            "isUnlockTarget": false
          },
          {
            "id": "down-2",
            "direction": "down",
            "number": 2,
            "row": 0,
            "col": 1,
            "answer": "토마토",
            "hint": "빨갛게 익는 둥근 열매 채소",
            "isUnlockTarget": false
          },
          {
            "id": "down-3",
            "direction": "down",
            "number": 3,
            "row": 0,
            "col": 2,
            "answer": "노트북",
            "hint": "들고 다닐 수 있는 휴대용 컴퓨터",
            "isUnlockTarget": false
          }
        ]
      },
      "commonChar": {
        "title": "공통 글자 추리",
        "subtitle": "제시어 4개에 공통으로 들어갈 글자를 모아 핵심 단어를 완성하세요.",
        "unlockWord": "총각",
        "rounds": [
          {
            "words": [
              "□장",
              "□액",
              "□합",
              "□무팀"
            ],
            "common": "총",
            "hint": "1번째 글자"
          },
          {
            "words": [
              "삼□",
              "□도",
              "□자",
              "□설탕"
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
        "unlockWord": "미니스톱",
        "hint": "아이스크림과 즉석 먹거리로 알려진 편의점"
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
            "매듭",
            "숙제",
            "긴장",
            "피로"
          ]
        },
        {
          "groupId": "void_04",
          "difficulty": 4,
          "theme": "앞에 '밤'을 붙일 수 있는 말 (시간·열매 혼합)",
          "color": "purple",
          "words": [
            "새",
            "길",
            "바람",
            "양갱"
          ]
        }
      ]
    }
  },
  {
    "id": "gen_007",
    "revision": "rev_b9211824",
    "date": "2027-01-04",
    "score": 17,
    "sharedTags": [
      "브랜드"
    ],
    "minigames": {
      "jamoMix": {
        "title": "자모 섞기",
        "subtitle": "흩어진 자모를 조합해 숨겨진 단어를 완성하세요. (ㅗ+ㅏ=ㅘ, ㄱ+ㄱ=ㄲ, ㄱ+ㅅ=ㄳ 자동 결합)",
        "unlockWord": "라떼",
        "hint": "에스프레소에 따뜻한 우유를 섞어 만든 커피",
        "rounds": [
          {
            "answer": "라떼"
          }
        ]
      },
      "chosung": {
        "title": "초성 퀴즈",
        "subtitle": "초성과 한 줄 힌트를 보고 숨겨진 단어를 맞히세요.",
        "unlockWord": "미니스톱",
        "rounds": [
          {
            "answer": "미니스톱",
            "chosung": "ㅁㄴㅅㅌ",
            "hint": "아이스크림과 즉석 먹거리로 알려진 편의점"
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
            "isUnlockTarget": false
          },
          {
            "id": "down-2",
            "direction": "down",
            "number": 2,
            "row": 0,
            "col": 1,
            "answer": "토마토",
            "hint": "빨갛게 익는 둥근 열매 채소",
            "isUnlockTarget": false
          },
          {
            "id": "down-3",
            "direction": "down",
            "number": 3,
            "row": 0,
            "col": 2,
            "answer": "노트북",
            "hint": "들고 다닐 수 있는 휴대용 컴퓨터",
            "isUnlockTarget": false
          }
        ]
      },
      "commonChar": {
        "title": "공통 글자 추리",
        "subtitle": "제시어 4개에 공통으로 들어갈 글자를 모아 핵심 단어를 완성하세요.",
        "unlockWord": "모카",
        "rounds": [
          {
            "words": [
              "□자",
              "이□",
              "규□",
              "□기향"
            ],
            "common": "모",
            "hint": "1번째 글자"
          },
          {
            "words": [
              "□페",
              "□드",
              "조□",
              "□메라"
            ],
            "common": "카",
            "hint": "2번째 글자"
          }
        ]
      },
      "wordSearch": {
        "title": "단어 찾기",
        "subtitle": "의미 힌트를 보고 가로·세로·대각선 한 줄로 이어진 단어를 찾으세요.",
        "gridSize": 5,
        "unlockWord": "카푸치노",
        "hint": "우유 거품을 풍성하게 올린 커피 메뉴"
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
            "에스프레소"
          ]
        },
        {
          "groupId": "moss_09",
          "difficulty": 2,
          "theme": "국내 주요 편의점 브랜드",
          "color": "green",
          "words": [
            "지에스",
            "이마트",
            "미니스톱",
            "스토리웨이"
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
    "revision": "rev_8dbd5128",
    "date": "2027-01-05",
    "score": 16,
    "sharedTags": [
      "다의어",
      "생활",
      "기기",
      "빈칸",
      "복합어"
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
        "unlockWord": "네이버",
        "rounds": [
          {
            "answer": "네이버",
            "chosung": "ㄴㅇㅂ",
            "hint": "검색과 뉴스·지도로 잘 알려진 국내 포털 서비스"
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
        "subtitle": "제시어 4개에 공통으로 들어갈 글자를 모아 핵심 단어를 완성하세요.",
        "unlockWord": "김치",
        "rounds": [
          {
            "words": [
              "□밥",
              "소□",
              "□장",
              "□가루"
            ],
            "common": "김",
            "hint": "1번째 글자"
          },
          {
            "words": [
              "□즈",
              "참□",
              "가□",
              "□킨무"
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
            "김치",
            "된장",
            "청국장",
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
    "id": "gen_009",
    "revision": "rev_f19dd769",
    "date": "2027-01-06",
    "score": 14,
    "sharedTags": [
      "전통",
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
        "unlockWord": "덕수궁",
        "rounds": [
          {
            "answer": "덕수궁",
            "chosung": "ㄷㅅㄱ",
            "hint": "서울 시청 인근에 자리한 조선 시대 궁궐"
          }
        ]
      },
      "crossword": {
        "title": "미니 가로세로",
        "subtitle": "세로 단어 3개를 모두 맞혀 가로(해금 단어)를 자동으로 완성하세요.",
        "rows": 4,
        "cols": 3,
        "unlockAcrossHintAfterVerticals": true,
        "unlockWord": "경복궁",
        "clues": [
          {
            "id": "across-target",
            "direction": "across",
            "number": 1,
            "row": 1,
            "col": 0,
            "answer": "경복궁",
            "hint": "조선 시대에 세워진 서울의 대표적인 법궁",
            "isUnlockTarget": true
          },
          {
            "id": "down-1",
            "direction": "down",
            "number": 1,
            "row": 0,
            "col": 0,
            "answer": "풍경화",
            "hint": "자연의 모습을 그린 그림",
            "isUnlockTarget": false
          },
          {
            "id": "down-2",
            "direction": "down",
            "number": 2,
            "row": 0,
            "col": 1,
            "answer": "행복감",
            "hint": "마음이 기쁘고 만족스러운 느낌",
            "isUnlockTarget": false
          },
          {
            "id": "down-3",
            "direction": "down",
            "number": 3,
            "row": 1,
            "col": 2,
            "answer": "궁금증",
            "hint": "알고 싶어서 자꾸 마음이 쓰이는 느낌",
            "isUnlockTarget": false
          }
        ]
      },
      "commonChar": {
        "title": "공통 글자 추리",
        "subtitle": "제시어 4개에 공통으로 들어갈 글자를 모아 핵심 단어를 완성하세요.",
        "unlockWord": "미용",
        "rounds": [
          {
            "words": [
              "□소",
              "□래",
              "의□",
              "□술관"
            ],
            "common": "미",
            "hint": "1번째 글자"
          },
          {
            "words": [
              "사□",
              "허□",
              "이□",
              "□수철"
            ],
            "common": "용",
            "hint": "2번째 글자"
          }
        ]
      },
      "wordSearch": {
        "title": "단어 찾기",
        "subtitle": "의미 힌트를 보고 가로·세로·대각선 한 줄로 이어진 단어를 찾으세요.",
        "gridSize": 5,
        "unlockWord": "창덕궁",
        "hint": "유네스코 세계유산으로 지정된 서울의 조선 궁궐"
      }
    },
    "finalBoard": {
      "maxMistakes": 3,
      "groups": [
        {
          "groupId": "amber_05",
          "difficulty": 1,
          "theme": "12지신(띠)에 나오는 한 글자 동물",
          "color": "yellow",
          "words": [
            "용",
            "뱀",
            "말",
            "양"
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
            "소속",
            "존재",
            "책임",
            "대"
          ]
        }
      ]
    }
  },
  {
    "id": "gen_010",
    "revision": "rev_0de32e8b",
    "date": "2027-01-07",
    "score": 14,
    "sharedTags": [
      "다의어",
      "신체",
      "생활",
      "기기"
    ],
    "minigames": {
      "jamoMix": {
        "title": "자모 섞기",
        "subtitle": "흩어진 자모를 조합해 숨겨진 단어를 완성하세요. (ㅗ+ㅏ=ㅘ, ㄱ+ㄱ=ㄲ, ㄱ+ㅅ=ㄳ 자동 결합)",
        "unlockWord": "화면",
        "hint": "모니터나 스마트폰에 영상과 정보가 나타나는 면",
        "rounds": [
          {
            "answer": "화면"
          }
        ]
      },
      "chosung": {
        "title": "초성 퀴즈",
        "subtitle": "초성과 한 줄 힌트를 보고 숨겨진 단어를 맞히세요.",
        "unlockWord": "토스",
        "rounds": [
          {
            "answer": "토스",
            "chosung": "ㅌㅅ",
            "hint": "간편 송금과 금융 서비스로 잘 알려진 모바일 앱"
          }
        ]
      },
      "crossword": {
        "title": "미니 가로세로",
        "subtitle": "세로 단어 3개를 모두 맞혀 가로(해금 단어)를 자동으로 완성하세요.",
        "rows": 4,
        "cols": 3,
        "unlockAcrossHintAfterVerticals": true,
        "unlockWord": "카카오",
        "clues": [
          {
            "id": "across-target",
            "direction": "across",
            "number": 1,
            "row": 1,
            "col": 0,
            "answer": "카카오",
            "hint": "초콜릿의 원료가 되는 열대 열매 이름",
            "isUnlockTarget": true
          },
          {
            "id": "down-1",
            "direction": "down",
            "number": 1,
            "row": 0,
            "col": 0,
            "answer": "조카딸",
            "hint": "형제나 자매의 딸을 이르는 말",
            "isUnlockTarget": false
          },
          {
            "id": "down-2",
            "direction": "down",
            "number": 2,
            "row": 0,
            "col": 1,
            "answer": "마카롱",
            "hint": "동그란 머랭 사이에 크림을 넣은 디저트",
            "isUnlockTarget": false
          },
          {
            "id": "down-3",
            "direction": "down",
            "number": 3,
            "row": 1,
            "col": 2,
            "answer": "오렌지",
            "hint": "주황빛 껍질에 상큼한 즙이 풍부한 과일",
            "isUnlockTarget": false
          }
        ]
      },
      "commonChar": {
        "title": "공통 글자 추리",
        "subtitle": "제시어 4개에 공통으로 들어갈 글자를 모아 핵심 단어를 완성하세요.",
        "unlockWord": "배민",
        "rounds": [
          {
            "words": [
              "후□",
              "지□",
              "택□",
              "□추밭"
            ],
            "common": "배",
            "hint": "1번째 글자"
          },
          {
            "words": [
              "시□",
              "□족",
              "주□",
              "□속촌"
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
        "unlockWord": "네이버",
        "hint": "검색과 뉴스·지도로 잘 알려진 국내 포털 서비스"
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
          "groupId": "surf_08",
          "difficulty": 3,
          "theme": "열쇠 없이 '잠근다'고 표현하는 대상",
          "color": "blue",
          "words": [
            "수도",
            "지퍼",
            "단추",
            "화면"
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
    "revision": "rev_40d7cae6",
    "date": "2027-01-08",
    "score": 20,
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
        "unlockWord": "부대",
        "rounds": [
          {
            "answer": "부대",
            "chosung": "ㅂㄷ",
            "hint": "군인들이 일정 규모로 모여 조직된 집단"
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
        "subtitle": "제시어 4개에 공통으로 들어갈 글자를 모아 핵심 단어를 완성하세요.",
        "unlockWord": "국민",
        "rounds": [
          {
            "words": [
              "한□",
              "외□",
              "□가",
              "□어책"
            ],
            "common": "국",
            "hint": "1번째 글자"
          },
          {
            "words": [
              "시□",
              "□족",
              "주□",
              "□속촌"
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
        "unlockWord": "김치",
        "hint": "채소를 소금에 절여 양념에 버무려 발효시킨 반찬"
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
            "신한",
            "부산",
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
