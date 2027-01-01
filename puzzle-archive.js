// 자동 생성 파일 — node sync-puzzles.mjs 로 generated-puzzles.json 과 minigame-templates.json 에서 생성됩니다.
// 직접 수정하지 말고 원본 JSON을 수정한 뒤 다시 실행하세요.
window.PUZZLE_ARCHIVE = [
  {
    "id": "gen_001",
    "revision": "rev_79174c71",
    "date": "2026-12-30",
    "score": 44,
    "sharedTags": [
      "음식",
      "간식"
    ],
    "minigames": {
      "jamoMix": {
        "title": "자모 섞기",
        "subtitle": "흩어진 자모를 조합해 숨겨진 단어를 완성하세요. (ㅗ+ㅏ=ㅘ, ㄱ+ㄱ=ㄲ, ㄱ+ㅅ=ㄳ 자동 결합)",
        "unlockWord": "약과",
        "hint": "밀가루 반죽을 꿀과 기름으로 만든 전통 과자",
        "rounds": [
          {
            "answer": "약과"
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
        "unlockWord": "새우깡",
        "clues": [
          {
            "id": "across-target",
            "direction": "across",
            "number": 1,
            "row": 1,
            "col": 0,
            "answer": "새우깡",
            "hint": "짭짤한 새우 향이 나는 한국의 국민 스낵",
            "isUnlockTarget": true
          },
          {
            "id": "down-1",
            "direction": "down",
            "number": 1,
            "row": 1,
            "col": 0,
            "answer": "새벽",
            "hint": "해가 뜨기 전 이른 아침",
            "isUnlockTarget": false,
            "example": "___을 알리는 닭 울음소리."
          },
          {
            "id": "down-2",
            "direction": "down",
            "number": 2,
            "row": 1,
            "col": 1,
            "answer": "우산",
            "hint": "비 오는 날 펼쳐 쓰는 물건",
            "isUnlockTarget": false,
            "example": "나는 접어 든 ___에 묻은 물을 홱홱 뿌리면서 집으로 돌아왔다."
          },
          {
            "id": "down-3",
            "direction": "down",
            "number": 3,
            "row": 1,
            "col": 2,
            "answer": "깡통",
            "hint": "음료나 식품을 담는 금속 통",
            "isUnlockTarget": false,
            "example": "___에 든 맥주를 마시다."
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
        "unlockWord": "초코파이",
        "hint": "마시멜로를 넣어 초콜릿을 입힌 국민 간식"
      }
    },
    "finalBoard": {
      "maxMistakes": 3,
      "groups": [
        {
          "groupId": "amber_06",
          "difficulty": 1,
          "theme": "전통 한과·주전부리",
          "color": "yellow",
          "words": [
            "약과",
            "강정",
            "엿",
            "다식"
          ]
        },
        {
          "groupId": "moss_11",
          "difficulty": 2,
          "theme": "국내 대표 제과·과자 이름",
          "color": "green",
          "words": [
            "새우깡",
            "초코파이",
            "맛동산",
            "홈런볼"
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
    "id": "gen_002",
    "revision": "rev_08c5928c",
    "date": "2026-12-31",
    "score": 37,
    "sharedTags": [
      "동물",
      "빈칸",
      "복합어"
    ],
    "minigames": {
      "jamoMix": {
        "title": "자모 섞기",
        "subtitle": "흩어진 자모를 조합해 숨겨진 단어를 완성하세요. (ㅗ+ㅏ=ㅘ, ㄱ+ㄱ=ㄲ, ㄱ+ㅅ=ㄳ 자동 결합)",
        "unlockWord": "영화",
        "hint": "스크린에 상영되는 이야기 영상 작품",
        "rounds": [
          {
            "answer": "영화"
          }
        ]
      },
      "chosung": {
        "title": "초성 퀴즈",
        "subtitle": "초성과 한 줄 힌트를 보고 숨겨진 단어를 맞히세요.",
        "unlockWord": "독수리",
        "rounds": [
          {
            "answer": "독수리",
            "chosung": "ㄷㅅㄹ",
            "hint": "넓은 날개로 높이 날아다니는 대형 맹금류"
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
            "isUnlockTarget": false,
            "example": "미술관에서 아름다운 ___ 석상을 감상했다."
          },
          {
            "id": "down-2",
            "direction": "down",
            "number": 2,
            "row": 0,
            "col": 1,
            "answer": "지구본",
            "hint": "지구의 모습을 공 모양으로 줄여 만든 모형",
            "isUnlockTarget": false,
            "example": "책상 위에 놓인 ___을 돌리다가 우리나라를 찾아냈다."
          },
          {
            "id": "down-3",
            "direction": "down",
            "number": 3,
            "row": 0,
            "col": 2,
            "answer": "요리사",
            "hint": "음식을 전문적으로 만드는 직업",
            "isUnlockTarget": false,
            "example": "그들은 군에 입대하기 전에는 대개 중국집이나 요릿집에서 ___로 일한 경력들을 가지고 있었다."
          }
        ]
      },
      "commonChar": {
        "title": "공통 글자 추리",
        "subtitle": "제시어 4개에 공통으로 들어갈 글자를 모아 핵심 단어를 완성하세요.",
        "unlockWord": "심리",
        "rounds": [
          {
            "words": [
              "중□",
              "□장",
              "관□",
              "□부름"
            ],
            "common": "심",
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
            "너구리",
            "참깨",
            "안성",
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
          "groupId": "surf_04",
          "difficulty": 3,
          "theme": "뒤에 '관'을 붙여 시설이 되는 말",
          "color": "blue",
          "words": [
            "미술",
            "도서",
            "영화",
            "과학"
          ]
        },
        {
          "groupId": "void_13",
          "difficulty": 4,
          "theme": "뒤에 '학'을 붙이면 학문이 되는 말",
          "color": "purple",
          "words": [
            "심리",
            "생물",
            "물리",
            "경제"
          ]
        }
      ]
    }
  },
  {
    "id": "gen_003",
    "revision": "rev_79117ee8",
    "date": "2027-01-01",
    "score": 43,
    "sharedTags": [
      "브랜드",
      "음식",
      "다의어"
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
        "unlockWord": "버스",
        "rounds": [
          {
            "answer": "버스",
            "chosung": "ㅂㅅ",
            "hint": "정해진 노선을 따라 많은 사람을 태우는 대중교통"
          }
        ]
      },
      "crossword": {
        "title": "미니 가로세로",
        "subtitle": "세로 단어 3개를 모두 맞혀 가로(해금 단어)를 자동으로 완성하세요.",
        "rows": 3,
        "cols": 3,
        "unlockAcrossHintAfterVerticals": true,
        "unlockWord": "스파크",
        "clues": [
          {
            "id": "across-target",
            "direction": "across",
            "number": 1,
            "row": 1,
            "col": 0,
            "answer": "스파크",
            "hint": "전기가 튀며 번쩍이는 불꽃",
            "isUnlockTarget": true
          },
          {
            "id": "down-1",
            "direction": "down",
            "number": 1,
            "row": 0,
            "col": 0,
            "answer": "버스",
            "hint": "노선을 따라 여럿이 타는 대중교통",
            "isUnlockTarget": false,
            "example": "정류장에서 10분 기다려 ___를 탔다."
          },
          {
            "id": "down-2",
            "direction": "down",
            "number": 2,
            "row": 0,
            "col": 1,
            "answer": "사파리",
            "hint": "야생동물을 가까이서 보는 체험 구역",
            "isUnlockTarget": false,
            "example": "동물원에서 ___ 버스를 타고 사자를 보았다."
          },
          {
            "id": "down-3",
            "direction": "down",
            "number": 3,
            "row": 0,
            "col": 2,
            "answer": "포크",
            "hint": "음식을 찍어 먹는 식기",
            "isUnlockTarget": false,
            "example": "동생은 과일 접시에서 배 한 조각을 ___로 찍어 입에 넣었다."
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
        "unlockWord": "카니발",
        "hint": "가족 단위로 많이 타는 대표적인 대형 승합차"
      }
    },
    "finalBoard": {
      "maxMistakes": 3,
      "groups": [
        {
          "groupId": "amber_10",
          "difficulty": 1,
          "theme": "카페 메뉴판에서 자주 보는 음료 키워드",
          "color": "yellow",
          "words": [
            "라떼",
            "모카",
            "자몽",
            "유자"
          ]
        },
        {
          "groupId": "moss_09",
          "difficulty": 2,
          "theme": "국내 대표 자동차 차종 이름",
          "color": "green",
          "words": [
            "모닝",
            "카니발",
            "레이",
            "스파크"
          ]
        },
        {
          "groupId": "surf_13",
          "difficulty": 3,
          "theme": "'타다'와 함께 자주 쓰는 말 (다의 동사)",
          "color": "blue",
          "words": [
            "버스",
            "그네",
            "스키",
            "커피"
          ]
        },
        {
          "groupId": "void_04",
          "difficulty": 4,
          "theme": "앞에 '밤'을 붙일 수 있는 말 (시간·열매 혼합)",
          "color": "purple",
          "words": [
            "하늘",
            "길",
            "꽃",
            "양갱"
          ]
        }
      ]
    }
  },
  {
    "id": "gen_004",
    "revision": "rev_5590b238",
    "date": "2027-01-02",
    "score": 36,
    "sharedTags": [
      "다의어"
    ],
    "minigames": {
      "jamoMix": {
        "title": "자모 섞기",
        "subtitle": "흩어진 자모를 조합해 숨겨진 단어를 완성하세요. (ㅗ+ㅏ=ㅘ, ㄱ+ㄱ=ㄲ, ㄱ+ㅅ=ㄳ 자동 결합)",
        "unlockWord": "솜씨",
        "hint": "손이나 몸을 써서 무언가를 잘 해내는 재주",
        "rounds": [
          {
            "answer": "솜씨"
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
            "example": "나는 친구가 나를 고발하였다는 ___에 사로잡혀 잠을 이루지 못하였다."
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
            "example": "이사철을 맞아 신도시 지역의 ___이 오름세를 타고 있다."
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
            "example": "발굴 장비가 요란한 ___을 내며 돌아가고 있다."
          }
        ]
      },
      "commonChar": {
        "title": "공통 글자 추리",
        "subtitle": "제시어 4개에 공통으로 들어갈 글자를 모아 핵심 단어를 완성하세요.",
        "unlockWord": "제기",
        "rounds": [
          {
            "words": [
              "문□",
              "□목",
              "□도",
              "□품명"
            ],
            "common": "제",
            "hint": "1번째 글자"
          },
          {
            "words": [
              "일□",
              "□차",
              "공□",
              "□억력"
            ],
            "common": "기",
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
          "groupId": "amber_08",
          "difficulty": 1,
          "theme": "한국 명절 전통 놀이의 도구",
          "color": "yellow",
          "words": [
            "윷",
            "제기",
            "널",
            "팽이"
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
          "groupId": "void_11",
          "difficulty": 4,
          "theme": "앞에 '말'을 붙일 수 있는 말 (언어·동물 혼합)",
          "color": "purple",
          "words": [
            "다툼",
            "장난",
            "실수",
            "솜씨"
          ]
        }
      ]
    }
  },
  {
    "id": "gen_005",
    "revision": "rev_091f2e50",
    "date": "2027-01-03",
    "score": 35,
    "sharedTags": [
      "자연",
      "다의어",
      "신체"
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
        "unlockWord": "지리",
        "rounds": [
          {
            "answer": "지리",
            "chosung": "ㅈㄹ",
            "hint": "땅의 생김새와 지역 특성을 다루는 학문"
          }
        ]
      },
      "crossword": {
        "title": "미니 가로세로",
        "subtitle": "세로 단어 3개를 모두 맞혀 가로(해금 단어)를 자동으로 완성하세요.",
        "rows": 4,
        "cols": 3,
        "unlockAcrossHintAfterVerticals": true,
        "unlockWord": "테니스",
        "clues": [
          {
            "id": "across-target",
            "direction": "across",
            "number": 1,
            "row": 1,
            "col": 0,
            "answer": "테니스",
            "hint": "라켓으로 공을 넘겨 치는 구기 종목",
            "isUnlockTarget": true
          },
          {
            "id": "down-1",
            "direction": "down",
            "number": 1,
            "row": 1,
            "col": 0,
            "answer": "테두리",
            "hint": "물건의 바깥쪽 가장자리 선",
            "isUnlockTarget": false,
            "example": "그는 책의 중요한 부분에 붉은 연필로 ___를 쳐 두었다."
          },
          {
            "id": "down-2",
            "direction": "down",
            "number": 2,
            "row": 0,
            "col": 1,
            "answer": "모니터",
            "hint": "컴퓨터 화면을 보여 주는 장치",
            "isUnlockTarget": false,
            "example": "___의 의견을 수렴해 프로그램의 방향을 수정하였다."
          },
          {
            "id": "down-3",
            "direction": "down",
            "number": 3,
            "row": 0,
            "col": 2,
            "answer": "버스",
            "hint": "노선을 따라 여럿이 타는 대중교통",
            "isUnlockTarget": false,
            "example": "정류장에서 10분 기다려 ___를 탔다."
          }
        ]
      },
      "commonChar": {
        "title": "공통 글자 추리",
        "subtitle": "제시어 4개에 공통으로 들어갈 글자를 모아 핵심 단어를 완성하세요.",
        "unlockWord": "설악",
        "rounds": [
          {
            "words": [
              "전□",
              "소□",
              "건□",
              "□명서"
            ],
            "common": "설",
            "hint": "1번째 글자"
          },
          {
            "words": [
              "최□",
              "성□",
              "□기",
              "음□회"
            ],
            "common": "악",
            "hint": "2번째 글자"
          }
        ]
      },
      "wordSearch": {
        "title": "단어 찾기",
        "subtitle": "의미 힌트를 보고 가로·세로·대각선 한 줄로 이어진 단어를 찾으세요.",
        "gridSize": 5,
        "unlockWord": "피아노",
        "hint": "흰 건반과 검은 건반을 눌러 연주하는 악기"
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
          "groupId": "moss_15",
          "difficulty": 2,
          "theme": "국내 대표 국립공원·산 이름",
          "color": "green",
          "words": [
            "설악",
            "지리",
            "한라",
            "북한"
          ]
        },
        {
          "groupId": "surf_14",
          "difficulty": 3,
          "theme": "'치다'와 함께 자주 쓰는 말 (다의 동사)",
          "color": "blue",
          "words": [
            "피아노",
            "박수",
            "테니스",
            "장난"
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
    "id": "gen_006",
    "revision": "rev_dba7b980",
    "date": "2027-01-04",
    "score": 33,
    "sharedTags": [
      "지역"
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
        "unlockWord": "서울",
        "rounds": [
          {
            "answer": "서울",
            "chosung": "ㅅㅇ",
            "hint": "대한민국의 수도"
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
            "isUnlockTarget": false,
            "example": "미술관에서 아름다운 ___ 석상을 감상했다."
          },
          {
            "id": "down-2",
            "direction": "down",
            "number": 2,
            "row": 0,
            "col": 1,
            "answer": "지구본",
            "hint": "지구의 모습을 공 모양으로 줄여 만든 모형",
            "isUnlockTarget": false,
            "example": "책상 위에 놓인 ___을 돌리다가 우리나라를 찾아냈다."
          },
          {
            "id": "down-3",
            "direction": "down",
            "number": 3,
            "row": 0,
            "col": 2,
            "answer": "요리사",
            "hint": "음식을 전문적으로 만드는 직업",
            "isUnlockTarget": false,
            "example": "그들은 군에 입대하기 전에는 대개 중국집이나 요릿집에서 ___로 일한 경력들을 가지고 있었다."
          }
        ]
      },
      "commonChar": {
        "title": "공통 글자 추리",
        "subtitle": "제시어 4개에 공통으로 들어갈 글자를 모아 핵심 단어를 완성하세요.",
        "unlockWord": "바다",
        "rounds": [
          {
            "words": [
              "□늘",
              "□닥",
              "□람",
              "□나나"
            ],
            "common": "바",
            "hint": "1번째 글자"
          },
          {
            "words": [
              "수□",
              "□리",
              "□른",
              "□람쥐"
            ],
            "common": "다",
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
          "groupId": "amber_02",
          "difficulty": 1,
          "theme": "대표 라면 이름의 키워드",
          "color": "yellow",
          "words": [
            "너구리",
            "김치",
            "오징어",
            "육개장"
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
          "groupId": "void_07",
          "difficulty": 4,
          "theme": "모든 글자의 모음이 'ㅏ'인 단어",
          "color": "purple",
          "words": [
            "바다",
            "사자",
            "가방",
            "하마"
          ]
        }
      ]
    }
  },
  {
    "id": "gen_007",
    "revision": "rev_21ae649a",
    "date": "2027-01-05",
    "score": 34,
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
        "unlockWord": "기업",
        "rounds": [
          {
            "answer": "기업",
            "chosung": "ㄱㅇ",
            "hint": "재화나 서비스를 만들어 파는 경제 조직"
          }
        ]
      },
      "crossword": {
        "title": "미니 가로세로",
        "subtitle": "세로 단어 3개를 모두 맞혀 가로(해금 단어)를 자동으로 완성하세요.",
        "rows": 4,
        "cols": 3,
        "unlockAcrossHintAfterVerticals": true,
        "unlockWord": "테니스",
        "clues": [
          {
            "id": "across-target",
            "direction": "across",
            "number": 1,
            "row": 1,
            "col": 0,
            "answer": "테니스",
            "hint": "라켓으로 공을 넘겨 치는 구기 종목",
            "isUnlockTarget": true
          },
          {
            "id": "down-1",
            "direction": "down",
            "number": 1,
            "row": 1,
            "col": 0,
            "answer": "테두리",
            "hint": "물건의 바깥쪽 가장자리 선",
            "isUnlockTarget": false,
            "example": "그는 책의 중요한 부분에 붉은 연필로 ___를 쳐 두었다."
          },
          {
            "id": "down-2",
            "direction": "down",
            "number": 2,
            "row": 0,
            "col": 1,
            "answer": "모니터",
            "hint": "컴퓨터 화면을 보여 주는 장치",
            "isUnlockTarget": false,
            "example": "___의 의견을 수렴해 프로그램의 방향을 수정하였다."
          },
          {
            "id": "down-3",
            "direction": "down",
            "number": 3,
            "row": 0,
            "col": 2,
            "answer": "버스",
            "hint": "노선을 따라 여럿이 타는 대중교통",
            "isUnlockTarget": false,
            "example": "정류장에서 10분 기다려 ___를 탔다."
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
        "unlockWord": "피아노",
        "hint": "흰 건반과 검은 건반을 눌러 연주하는 악기"
      }
    },
    "finalBoard": {
      "maxMistakes": 3,
      "groups": [
        {
          "groupId": "amber_05",
          "difficulty": 1,
          "theme": "12지신(띠)에 나오는 동물",
          "color": "yellow",
          "words": [
            "용",
            "뱀",
            "말",
            "양"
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
          "groupId": "surf_14",
          "difficulty": 3,
          "theme": "'치다'와 함께 자주 쓰는 말 (다의 동사)",
          "color": "blue",
          "words": [
            "피아노",
            "기타",
            "테니스",
            "드럼"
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
    "id": "gen_008",
    "revision": "rev_0ffa1ef1",
    "date": "2027-01-06",
    "score": 31,
    "sharedTags": [
      "다의어",
      "자연"
    ],
    "minigames": {
      "jamoMix": {
        "title": "자모 섞기",
        "subtitle": "흩어진 자모를 조합해 숨겨진 단어를 완성하세요. (ㅗ+ㅏ=ㅘ, ㄱ+ㄱ=ㄲ, ㄱ+ㅅ=ㄳ 자동 결합)",
        "unlockWord": "롯데",
        "hint": "유통·식품·호텔 등으로 잘 알려진 국내 대기업",
        "rounds": [
          {
            "answer": "롯데"
          }
        ]
      },
      "chosung": {
        "title": "초성 퀴즈",
        "subtitle": "초성과 한 줄 힌트를 보고 숨겨진 단어를 맞히세요.",
        "unlockWord": "시험",
        "rounds": [
          {
            "answer": "시험",
            "chosung": "ㅅㅎ",
            "hint": "실력이나 지식을 확인하기 위해 치르는 평가"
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
            "example": "나는 친구가 나를 고발하였다는 ___에 사로잡혀 잠을 이루지 못하였다."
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
            "example": "이사철을 맞아 신도시 지역의 ___이 오름세를 타고 있다."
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
            "example": "발굴 장비가 요란한 ___을 내며 돌아가고 있다."
          }
        ]
      },
      "commonChar": {
        "title": "공통 글자 추리",
        "subtitle": "제시어 4개에 공통으로 들어갈 글자를 모아 핵심 단어를 완성하세요.",
        "unlockWord": "지름",
        "rounds": [
          {
            "words": [
              "편□",
              "토□",
              "□도",
              "□하철"
            ],
            "common": "지",
            "hint": "1번째 글자"
          },
          {
            "words": [
              "이□",
              "구□",
              "여□",
              "이□표"
            ],
            "common": "름",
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
          "groupId": "moss_04",
          "difficulty": 2,
          "theme": "국내 주요 백화점 이름",
          "color": "green",
          "words": [
            "신세계",
            "롯데",
            "동아",
            "갤러리아"
          ]
        },
        {
          "groupId": "surf_16",
          "difficulty": 3,
          "theme": "'보다'와 함께 자주 쓰는 말 (다의 동사)",
          "color": "blue",
          "words": [
            "시험",
            "장",
            "눈치",
            "손해"
          ]
        },
        {
          "groupId": "void_16",
          "difficulty": 4,
          "theme": "뒤에 '길'을 붙일 수 있는 말",
          "color": "purple",
          "words": [
            "지름",
            "산",
            "밤",
            "꽃"
          ]
        }
      ]
    }
  },
  {
    "id": "gen_009",
    "revision": "rev_848a105b",
    "date": "2027-01-07",
    "score": 30,
    "sharedTags": [
      "브랜드",
      "다의어",
      "빈칸",
      "복합어"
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
        "unlockWord": "스파크",
        "clues": [
          {
            "id": "across-target",
            "direction": "across",
            "number": 1,
            "row": 1,
            "col": 0,
            "answer": "스파크",
            "hint": "전기가 튀며 번쩍이는 불꽃",
            "isUnlockTarget": true
          },
          {
            "id": "down-1",
            "direction": "down",
            "number": 1,
            "row": 0,
            "col": 0,
            "answer": "버스",
            "hint": "노선을 따라 여럿이 타는 대중교통",
            "isUnlockTarget": false,
            "example": "정류장에서 10분 기다려 ___를 탔다."
          },
          {
            "id": "down-2",
            "direction": "down",
            "number": 2,
            "row": 0,
            "col": 1,
            "answer": "사파리",
            "hint": "야생동물을 가까이서 보는 체험 구역",
            "isUnlockTarget": false,
            "example": "동물원에서 ___ 버스를 타고 사자를 보았다."
          },
          {
            "id": "down-3",
            "direction": "down",
            "number": 3,
            "row": 0,
            "col": 2,
            "answer": "포크",
            "hint": "음식을 찍어 먹는 식기",
            "isUnlockTarget": false,
            "example": "동생은 과일 접시에서 배 한 조각을 ___로 찍어 입에 넣었다."
          }
        ]
      },
      "commonChar": {
        "title": "공통 글자 추리",
        "subtitle": "제시어 4개에 공통으로 들어갈 글자를 모아 핵심 단어를 완성하세요.",
        "unlockWord": "반지",
        "rounds": [
          {
            "words": [
              "□장",
              "□복",
              "□찬",
              "□대말"
            ],
            "common": "반",
            "hint": "1번째 글자"
          },
          {
            "words": [
              "편□",
              "토□",
              "□도",
              "□하철"
            ],
            "common": "지",
            "hint": "2번째 글자"
          }
        ]
      },
      "wordSearch": {
        "title": "단어 찾기",
        "subtitle": "의미 힌트를 보고 가로·세로·대각선 한 줄로 이어진 단어를 찾으세요.",
        "gridSize": 5,
        "unlockWord": "카니발",
        "hint": "가족 단위로 많이 타는 대표적인 대형 승합차"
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
            "사리",
            "참깨",
            "삼양",
            "육개장"
          ]
        },
        {
          "groupId": "moss_09",
          "difficulty": 2,
          "theme": "국내 대표 자동차 차종 이름",
          "color": "green",
          "words": [
            "쏘나타",
            "카니발",
            "아반떼",
            "스파크"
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
          "groupId": "void_10",
          "difficulty": 4,
          "theme": "앞에 '금'을 붙일 수 있는 말",
          "color": "purple",
          "words": [
            "반지",
            "메달",
            "붕어",
            "시세"
          ]
        }
      ]
    }
  },
  {
    "id": "gen_010",
    "revision": "rev_858a38a0",
    "date": "2027-01-08",
    "score": 28,
    "sharedTags": [
      "다의어"
    ],
    "minigames": {
      "jamoMix": {
        "title": "자모 섞기",
        "subtitle": "흩어진 자모를 조합해 숨겨진 단어를 완성하세요. (ㅗ+ㅏ=ㅘ, ㄱ+ㄱ=ㄲ, ㄱ+ㅅ=ㄳ 자동 결합)",
        "unlockWord": "주황",
        "hint": "빨강과 노랑의 중간빛 색깔",
        "rounds": [
          {
            "answer": "주황"
          }
        ]
      },
      "chosung": {
        "title": "초성 퀴즈",
        "subtitle": "초성과 한 줄 힌트를 보고 숨겨진 단어를 맞히세요.",
        "unlockWord": "제기",
        "rounds": [
          {
            "answer": "제기",
            "chosung": "ㅈㄱ",
            "hint": "추를 한지로 싸서 발로 차며 노는 전통 놀이 도구"
          }
        ]
      },
      "crossword": {
        "title": "미니 가로세로",
        "subtitle": "세로 단어 3개를 모두 맞혀 가로(해금 단어)를 자동으로 완성하세요.",
        "rows": 4,
        "cols": 3,
        "unlockAcrossHintAfterVerticals": true,
        "unlockWord": "테니스",
        "clues": [
          {
            "id": "across-target",
            "direction": "across",
            "number": 1,
            "row": 1,
            "col": 0,
            "answer": "테니스",
            "hint": "라켓으로 공을 넘겨 치는 구기 종목",
            "isUnlockTarget": true
          },
          {
            "id": "down-1",
            "direction": "down",
            "number": 1,
            "row": 1,
            "col": 0,
            "answer": "테두리",
            "hint": "물건의 바깥쪽 가장자리 선",
            "isUnlockTarget": false,
            "example": "그는 책의 중요한 부분에 붉은 연필로 ___를 쳐 두었다."
          },
          {
            "id": "down-2",
            "direction": "down",
            "number": 2,
            "row": 0,
            "col": 1,
            "answer": "모니터",
            "hint": "컴퓨터 화면을 보여 주는 장치",
            "isUnlockTarget": false,
            "example": "___의 의견을 수렴해 프로그램의 방향을 수정하였다."
          },
          {
            "id": "down-3",
            "direction": "down",
            "number": 3,
            "row": 0,
            "col": 2,
            "answer": "버스",
            "hint": "노선을 따라 여럿이 타는 대중교통",
            "isUnlockTarget": false,
            "example": "정류장에서 10분 기다려 ___를 탔다."
          }
        ]
      },
      "commonChar": {
        "title": "공통 글자 추리",
        "subtitle": "제시어 4개에 공통으로 들어갈 글자를 모아 핵심 단어를 완성하세요.",
        "unlockWord": "송이",
        "rounds": [
          {
            "words": [
              "방□",
              "운□",
              "□별",
              "□아지"
            ],
            "common": "송",
            "hint": "1번째 글자"
          },
          {
            "words": [
              "아□",
              "나□",
              "□름",
              "□야기"
            ],
            "common": "이",
            "hint": "2번째 글자"
          }
        ]
      },
      "wordSearch": {
        "title": "단어 찾기",
        "subtitle": "의미 힌트를 보고 가로·세로·대각선 한 줄로 이어진 단어를 찾으세요.",
        "gridSize": 5,
        "unlockWord": "피아노",
        "hint": "흰 건반과 검은 건반을 눌러 연주하는 악기"
      }
    },
    "finalBoard": {
      "maxMistakes": 3,
      "groups": [
        {
          "groupId": "amber_08",
          "difficulty": 1,
          "theme": "한국 명절 전통 놀이의 도구",
          "color": "yellow",
          "words": [
            "연",
            "제기",
            "딱지",
            "팽이"
          ]
        },
        {
          "groupId": "moss_06",
          "difficulty": 2,
          "theme": "서울 지하철 1~4호선 노선색",
          "color": "green",
          "words": [
            "파랑",
            "초록",
            "주황",
            "하늘"
          ]
        },
        {
          "groupId": "surf_14",
          "difficulty": 3,
          "theme": "'치다'와 함께 자주 쓰는 말 (다의 동사)",
          "color": "blue",
          "words": [
            "피아노",
            "북",
            "테니스",
            "거짓말"
          ]
        },
        {
          "groupId": "void_04",
          "difficulty": 4,
          "theme": "앞에 '밤'을 붙일 수 있는 말 (시간·열매 혼합)",
          "color": "purple",
          "words": [
            "비",
            "송이",
            "나무",
            "양갱"
          ]
        }
      ]
    }
  },
  {
    "id": "gen_011",
    "revision": "rev_aa15bb1f",
    "date": "2027-01-09",
    "score": 30,
    "sharedTags": [
      "다의어"
    ],
    "minigames": {
      "jamoMix": {
        "title": "자모 섞기",
        "subtitle": "흩어진 자모를 조합해 숨겨진 단어를 완성하세요. (ㅗ+ㅏ=ㅘ, ㄱ+ㄱ=ㄲ, ㄱ+ㅅ=ㄳ 자동 결합)",
        "unlockWord": "괴물",
        "hint": "보통 사람이나 동물과 달리 무섭게 생긴 상상 속 존재",
        "rounds": [
          {
            "answer": "괴물"
          }
        ]
      },
      "chosung": {
        "title": "초성 퀴즈",
        "subtitle": "초성과 한 줄 힌트를 보고 숨겨진 단어를 맞히세요.",
        "unlockWord": "대추",
        "rounds": [
          {
            "answer": "대추",
            "chosung": "ㄷㅊ",
            "hint": "가을에 빨갛게 익는 달콤한 열매"
          }
        ]
      },
      "crossword": {
        "title": "미니 가로세로",
        "subtitle": "세로 단어 3개를 모두 맞혀 가로(해금 단어)를 자동으로 완성하세요.",
        "rows": 3,
        "cols": 3,
        "unlockAcrossHintAfterVerticals": true,
        "unlockWord": "카니발",
        "clues": [
          {
            "id": "across-target",
            "direction": "across",
            "number": 1,
            "row": 1,
            "col": 0,
            "answer": "카니발",
            "hint": "가족 단위로 많이 타는 대형 승합차",
            "isUnlockTarget": true
          },
          {
            "id": "down-1",
            "direction": "down",
            "number": 1,
            "row": 0,
            "col": 0,
            "answer": "마카롱",
            "hint": "동그란 머랭 사이에 크림을 넣은 디저트",
            "isUnlockTarget": false,
            "example": "진열장에 다양한 맛의 ___이 가지런히 진열되어 있었다."
          },
          {
            "id": "down-2",
            "direction": "down",
            "number": 2,
            "row": 0,
            "col": 1,
            "answer": "모니터",
            "hint": "컴퓨터 화면을 보여 주는 장치",
            "isUnlockTarget": false,
            "example": "___의 의견을 수렴해 프로그램의 방향을 수정하였다."
          },
          {
            "id": "down-3",
            "direction": "down",
            "number": 3,
            "row": 1,
            "col": 2,
            "answer": "발목",
            "hint": "다리와 발을 이어 주는 관절",
            "isUnlockTarget": false,
            "example": "계단을 내려가다 ___을 살짝 삐었다."
          }
        ]
      },
      "commonChar": {
        "title": "공통 글자 추리",
        "subtitle": "제시어 4개에 공통으로 들어갈 글자를 모아 핵심 단어를 완성하세요.",
        "unlockWord": "지름",
        "rounds": [
          {
            "words": [
              "편□",
              "토□",
              "□도",
              "□하철"
            ],
            "common": "지",
            "hint": "1번째 글자"
          },
          {
            "words": [
              "이□",
              "구□",
              "여□",
              "이□표"
            ],
            "common": "름",
            "hint": "2번째 글자"
          }
        ]
      },
      "wordSearch": {
        "title": "단어 찾기",
        "subtitle": "의미 힌트를 보고 가로·세로·대각선 한 줄로 이어진 단어를 찾으세요.",
        "gridSize": 5,
        "unlockWord": "베테랑",
        "hint": "오랜 경험으로 숙련된 전문가"
      }
    },
    "finalBoard": {
      "maxMistakes": 3,
      "groups": [
        {
          "groupId": "amber_12",
          "difficulty": 1,
          "theme": "전통 제사·혼례상에 오르는 과일·음식",
          "color": "yellow",
          "words": [
            "대추",
            "밤",
            "감",
            "배"
          ]
        },
        {
          "groupId": "moss_09",
          "difficulty": 2,
          "theme": "국내 대표 자동차 차종 이름",
          "color": "green",
          "words": [
            "그랜저",
            "카니발",
            "투싼",
            "스파크"
          ]
        },
        {
          "groupId": "surf_01",
          "difficulty": 3,
          "theme": "천만 관객 한국 영화 제목",
          "color": "blue",
          "words": [
            "괴물",
            "명량",
            "베테랑",
            "암살"
          ]
        },
        {
          "groupId": "void_16",
          "difficulty": 4,
          "theme": "뒤에 '길'을 붙일 수 있는 말",
          "color": "purple",
          "words": [
            "지름",
            "발",
            "고향",
            "꽃"
          ]
        }
      ]
    }
  },
  {
    "id": "gen_012",
    "revision": "rev_f88084ca",
    "date": "2027-01-10",
    "score": 30,
    "sharedTags": [
      "음식",
      "빈칸",
      "복합어"
    ],
    "minigames": {
      "jamoMix": {
        "title": "자모 섞기",
        "subtitle": "흩어진 자모를 조합해 숨겨진 단어를 완성하세요. (ㅗ+ㅏ=ㅘ, ㄱ+ㄱ=ㄲ, ㄱ+ㅅ=ㄳ 자동 결합)",
        "unlockWord": "때밀이",
        "hint": "목욕탕에서 몸의 각질을 밀어내는 일이나 수건",
        "rounds": [
          {
            "answer": "때밀이"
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
        "unlockWord": "새우깡",
        "clues": [
          {
            "id": "across-target",
            "direction": "across",
            "number": 1,
            "row": 1,
            "col": 0,
            "answer": "새우깡",
            "hint": "짭짤한 새우 향이 나는 한국의 국민 스낵",
            "isUnlockTarget": true
          },
          {
            "id": "down-1",
            "direction": "down",
            "number": 1,
            "row": 1,
            "col": 0,
            "answer": "새벽",
            "hint": "해가 뜨기 전 이른 아침",
            "isUnlockTarget": false,
            "example": "___을 알리는 닭 울음소리."
          },
          {
            "id": "down-2",
            "direction": "down",
            "number": 2,
            "row": 1,
            "col": 1,
            "answer": "우산",
            "hint": "비 오는 날 펼쳐 쓰는 물건",
            "isUnlockTarget": false,
            "example": "나는 접어 든 ___에 묻은 물을 홱홱 뿌리면서 집으로 돌아왔다."
          },
          {
            "id": "down-3",
            "direction": "down",
            "number": 3,
            "row": 1,
            "col": 2,
            "answer": "깡통",
            "hint": "음료나 식품을 담는 금속 통",
            "isUnlockTarget": false,
            "example": "___에 든 맥주를 마시다."
          }
        ]
      },
      "commonChar": {
        "title": "공통 글자 추리",
        "subtitle": "제시어 4개에 공통으로 들어갈 글자를 모아 핵심 단어를 완성하세요.",
        "unlockWord": "고기",
        "rounds": [
          {
            "words": [
              "□향",
              "창□",
              "□장",
              "□구마"
            ],
            "common": "고",
            "hint": "1번째 글자"
          },
          {
            "words": [
              "일□",
              "□차",
              "공□",
              "□억력"
            ],
            "common": "기",
            "hint": "2번째 글자"
          }
        ]
      },
      "wordSearch": {
        "title": "단어 찾기",
        "subtitle": "의미 힌트를 보고 가로·세로·대각선 한 줄로 이어진 단어를 찾으세요.",
        "gridSize": 5,
        "unlockWord": "초코파이",
        "hint": "마시멜로를 넣어 초콜릿을 입힌 국민 간식"
      }
    },
    "finalBoard": {
      "maxMistakes": 3,
      "groups": [
        {
          "groupId": "amber_14",
          "difficulty": 1,
          "theme": "목욕탕·찜질방에서 떠오르는 것",
          "color": "yellow",
          "words": [
            "양머리",
            "식혜",
            "맥반석",
            "때밀이"
          ]
        },
        {
          "groupId": "moss_11",
          "difficulty": 2,
          "theme": "국내 대표 제과·과자 이름",
          "color": "green",
          "words": [
            "새우깡",
            "초코파이",
            "칸쵸",
            "꼬깔콘"
          ]
        },
        {
          "groupId": "surf_05",
          "difficulty": 3,
          "theme": "앞에 '손'을 붙여 자주 쓰는 말",
          "color": "blue",
          "words": [
            "수건",
            "등",
            "질",
            "목"
          ]
        },
        {
          "groupId": "void_01",
          "difficulty": 4,
          "theme": "앞에 '불'을 붙여 새로운 말이 되는 단어",
          "color": "purple",
          "words": [
            "고기",
            "꽃",
            "바다",
            "장난"
          ]
        }
      ]
    }
  },
  {
    "id": "gen_013",
    "revision": "rev_f5815fa7",
    "date": "2027-01-11",
    "score": 26,
    "sharedTags": [
      "다의어",
      "자연"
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
        "unlockWord": "설악",
        "rounds": [
          {
            "answer": "설악",
            "chosung": "ㅅㅇ",
            "hint": "강원도에 있는 대한민국 대표 명산 이름"
          }
        ]
      },
      "crossword": {
        "title": "미니 가로세로",
        "subtitle": "세로 단어 3개를 모두 맞혀 가로(해금 단어)를 자동으로 완성하세요.",
        "rows": 3,
        "cols": 3,
        "unlockAcrossHintAfterVerticals": true,
        "unlockWord": "시그널",
        "clues": [
          {
            "id": "across-target",
            "direction": "across",
            "number": 1,
            "row": 1,
            "col": 0,
            "answer": "시그널",
            "hint": "어떤 상태나 변화를 알리는 신호",
            "isUnlockTarget": true
          },
          {
            "id": "down-1",
            "direction": "down",
            "number": 1,
            "row": 0,
            "col": 0,
            "answer": "도시",
            "hint": "많은 사람이 모여 사는 큰 지역",
            "isUnlockTarget": false,
            "example": "밤이 되니 ___의 불빛이 반짝였다."
          },
          {
            "id": "down-2",
            "direction": "down",
            "number": 2,
            "row": 1,
            "col": 1,
            "answer": "그네",
            "hint": "줄을 매달아 앞뒤로 타는 놀이기구",
            "isUnlockTarget": false,
            "example": "놀이터에서 ___를 높게 탔다."
          },
          {
            "id": "down-3",
            "direction": "down",
            "number": 3,
            "row": 1,
            "col": 2,
            "answer": "널판",
            "hint": "납작하고 넓게 켜낸 나무 판자",
            "isUnlockTarget": false,
            "example": "크고 작은 ___ 조각이며, 오리목 토막이며, 낡은 밀짚 벙거지며, 그러한 것들이 떠내려오기 시작했다."
          }
        ]
      },
      "commonChar": {
        "title": "공통 글자 추리",
        "subtitle": "제시어 4개에 공통으로 들어갈 글자를 모아 핵심 단어를 완성하세요.",
        "unlockWord": "안개",
        "rounds": [
          {
            "words": [
              "편□",
              "보□",
              "제□",
              "□경점"
            ],
            "common": "안",
            "hint": "1번째 글자"
          },
          {
            "words": [
              "□인",
              "□발",
              "□구",
              "□나리"
            ],
            "common": "개",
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
            "청국장",
            "된장",
            "동태",
            "순두부"
          ]
        },
        {
          "groupId": "moss_15",
          "difficulty": 2,
          "theme": "국내 대표 국립공원·산 이름",
          "color": "green",
          "words": [
            "설악",
            "내장",
            "덕유",
            "북한"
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
            "킹덤",
            "환혼"
          ]
        },
        {
          "groupId": "void_02",
          "difficulty": 4,
          "theme": "앞에 '물'을 붙여 새로운 말이 되는 단어",
          "color": "purple",
          "words": [
            "안개",
            "병",
            "결",
            "방울"
          ]
        }
      ]
    }
  },
  {
    "id": "gen_014",
    "revision": "rev_f9317a0d",
    "date": "2027-01-12",
    "score": 25,
    "sharedTags": [
      "문화",
      "빈칸",
      "복합어"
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
        "unlockWord": "홍대",
        "rounds": [
          {
            "answer": "홍대",
            "chosung": "ㅎㄷ",
            "hint": "서울 마포구의 젊음과 예술 거리로 유명한 곳"
          }
        ]
      },
      "crossword": {
        "title": "미니 가로세로",
        "subtitle": "세로 단어 3개를 모두 맞혀 가로(해금 단어)를 자동으로 완성하세요.",
        "rows": 3,
        "cols": 3,
        "unlockAcrossHintAfterVerticals": true,
        "unlockWord": "양머리",
        "clues": [
          {
            "id": "across-target",
            "direction": "across",
            "number": 1,
            "row": 1,
            "col": 0,
            "answer": "양머리",
            "hint": "수건을 양쪽 뿔처럼 말아 쓰는 찜질방 머리",
            "isUnlockTarget": true
          },
          {
            "id": "down-1",
            "direction": "down",
            "number": 1,
            "row": 0,
            "col": 0,
            "answer": "태양",
            "hint": "지구를 비추는 가장 큰 별",
            "isUnlockTarget": false,
            "example": "한낮의 ___이 뜨겁게 내리쬐었다."
          },
          {
            "id": "down-2",
            "direction": "down",
            "number": 2,
            "row": 0,
            "col": 1,
            "answer": "어머니",
            "hint": "나를 낳고 길러 주신 분",
            "isUnlockTarget": false,
            "example": "우리 ___께서 주무신다."
          },
          {
            "id": "down-3",
            "direction": "down",
            "number": 3,
            "row": 0,
            "col": 2,
            "answer": "오리",
            "hint": "물 위를 헤엄치는 부리 납작한 새",
            "isUnlockTarget": false,
            "example": "그 밑 참나무에 매달린 갖가지 빛깔의 헝겊 ___들이 발아래에서 일제히 흔들렸다."
          }
        ]
      },
      "commonChar": {
        "title": "공통 글자 추리",
        "subtitle": "제시어 4개에 공통으로 들어갈 글자를 모아 핵심 단어를 완성하세요.",
        "unlockWord": "미술",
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
              "마□",
              "기□",
              "예□",
              "□자리"
            ],
            "common": "술",
            "hint": "2번째 글자"
          }
        ]
      },
      "wordSearch": {
        "title": "단어 찾기",
        "subtitle": "의미 힌트를 보고 가로·세로·대각선 한 줄로 이어진 단어를 찾으세요.",
        "gridSize": 5,
        "unlockWord": "이태원",
        "hint": "서울 용산구의 다국적 문화로 유명한 거리"
      }
    },
    "finalBoard": {
      "maxMistakes": 3,
      "groups": [
        {
          "groupId": "amber_14",
          "difficulty": 1,
          "theme": "목욕탕·찜질방에서 떠오르는 것",
          "color": "yellow",
          "words": [
            "양머리",
            "수건",
            "사우나",
            "때밀이"
          ]
        },
        {
          "groupId": "moss_14",
          "difficulty": 2,
          "theme": "서울의 유명 번화가·동네 이름",
          "color": "green",
          "words": [
            "홍대",
            "강남",
            "명동",
            "이태원"
          ]
        },
        {
          "groupId": "surf_04",
          "difficulty": 3,
          "theme": "뒤에 '관'을 붙여 시설이 되는 말",
          "color": "blue",
          "words": [
            "미술",
            "기념",
            "체육",
            "과학"
          ]
        },
        {
          "groupId": "void_05",
          "difficulty": 4,
          "theme": "뒤에 '원'을 붙이면 직업·직원이 되는 말",
          "color": "purple",
          "words": [
            "회사",
            "역무",
            "교직",
            "연구"
          ]
        }
      ]
    }
  },
  {
    "id": "gen_015",
    "revision": "rev_0de8d3a5",
    "date": "2027-01-13",
    "score": 26,
    "sharedTags": [
      "다의어",
      "음식"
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
            "example": "나는 친구가 나를 고발하였다는 ___에 사로잡혀 잠을 이루지 못하였다."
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
            "example": "이사철을 맞아 신도시 지역의 ___이 오름세를 타고 있다."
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
            "example": "발굴 장비가 요란한 ___을 내며 돌아가고 있다."
          }
        ]
      },
      "commonChar": {
        "title": "공통 글자 추리",
        "subtitle": "제시어 4개에 공통으로 들어갈 글자를 모아 핵심 단어를 완성하세요.",
        "unlockWord": "고기",
        "rounds": [
          {
            "words": [
              "□향",
              "창□",
              "□장",
              "□구마"
            ],
            "common": "고",
            "hint": "1번째 글자"
          },
          {
            "words": [
              "일□",
              "□차",
              "공□",
              "□억력"
            ],
            "common": "기",
            "hint": "2번째 글자"
          }
        ]
      },
      "wordSearch": {
        "title": "단어 찾기",
        "subtitle": "의미 힌트를 보고 가로·세로·대각선 한 줄로 이어진 단어를 찾으세요.",
        "gridSize": 5,
        "unlockWord": "물고기",
        "hint": "아가미로 숨 쉬며 물속에서 헤엄치는 동물"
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
            "한화",
            "그랜드",
            "갤러리아"
          ]
        },
        {
          "groupId": "surf_15",
          "difficulty": 3,
          "theme": "'잡다'와 함께 자주 쓰는 말 (다의 동사)",
          "color": "blue",
          "words": [
            "물고기",
            "균형",
            "약속",
            "마음"
          ]
        },
        {
          "groupId": "void_01",
          "difficulty": 4,
          "theme": "앞에 '불'을 붙여 새로운 말이 되는 단어",
          "color": "purple",
          "words": [
            "고기",
            "구덩이",
            "빛",
            "장난"
          ]
        }
      ]
    }
  },
  {
    "id": "gen_016",
    "revision": "rev_06c3a7e8",
    "date": "2027-01-14",
    "score": 26,
    "sharedTags": [
      "음식",
      "다의어"
    ],
    "minigames": {
      "jamoMix": {
        "title": "자모 섞기",
        "subtitle": "흩어진 자모를 조합해 숨겨진 단어를 완성하세요. (ㅗ+ㅏ=ㅘ, ㄱ+ㄱ=ㄲ, ㄱ+ㅅ=ㄳ 자동 결합)",
        "unlockWord": "새우깡",
        "hint": "짭짤한 새우 향이 나는 한국의 국민 스낵",
        "rounds": [
          {
            "answer": "새우깡"
          }
        ]
      },
      "chosung": {
        "title": "초성 퀴즈",
        "subtitle": "초성과 한 줄 힌트를 보고 숨겨진 단어를 맞히세요.",
        "unlockWord": "대추",
        "rounds": [
          {
            "answer": "대추",
            "chosung": "ㄷㅊ",
            "hint": "가을에 빨갛게 익는 달콤한 열매"
          }
        ]
      },
      "crossword": {
        "title": "미니 가로세로",
        "subtitle": "세로 단어 3개를 모두 맞혀 가로(해금 단어)를 자동으로 완성하세요.",
        "rows": 2,
        "cols": 3,
        "unlockAcrossHintAfterVerticals": true,
        "unlockWord": "맛동산",
        "clues": [
          {
            "id": "across-target",
            "direction": "across",
            "number": 1,
            "row": 1,
            "col": 0,
            "answer": "맛동산",
            "hint": "땅콩을 입혀 바삭하게 만든 전통 느낌 과자",
            "isUnlockTarget": true
          },
          {
            "id": "down-1",
            "direction": "down",
            "number": 1,
            "row": 0,
            "col": 0,
            "answer": "입맛",
            "hint": "음식을 먹고 싶어지는 느낌",
            "isUnlockTarget": false,
            "example": "___이 떨어지다."
          },
          {
            "id": "down-2",
            "direction": "down",
            "number": 2,
            "row": 0,
            "col": 1,
            "answer": "자동",
            "hint": "스스로 움직이는 방식",
            "isUnlockTarget": false,
            "example": "이 보일러는 일정한 온도가 되면 ___으로 꺼진다."
          },
          {
            "id": "down-3",
            "direction": "down",
            "number": 3,
            "row": 0,
            "col": 2,
            "answer": "등산",
            "hint": "산 정상까지 걸어 오르는 활동",
            "isUnlockTarget": false,
            "example": "나는 주말에 가족들과 ___이나 낚시를 즐긴다."
          }
        ]
      },
      "commonChar": {
        "title": "공통 글자 추리",
        "subtitle": "제시어 4개에 공통으로 들어갈 글자를 모아 핵심 단어를 완성하세요.",
        "unlockWord": "포도",
        "rounds": [
          {
            "words": [
              "공□",
              "□장",
              "□구",
              "□스터"
            ],
            "common": "포",
            "hint": "1번째 글자"
          },
          {
            "words": [
              "□시",
              "□로",
              "□구",
              "□서관"
            ],
            "common": "도",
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
          "groupId": "amber_12",
          "difficulty": 1,
          "theme": "전통 제사·혼례상에 오르는 과일·음식",
          "color": "yellow",
          "words": [
            "대추",
            "사과",
            "약과",
            "배"
          ]
        },
        {
          "groupId": "moss_11",
          "difficulty": 2,
          "theme": "국내 대표 제과·과자 이름",
          "color": "green",
          "words": [
            "새우깡",
            "양파링",
            "맛동산",
            "오징어땅콩"
          ]
        },
        {
          "groupId": "surf_07",
          "difficulty": 3,
          "theme": "유명 한국 드라마 제목",
          "color": "blue",
          "words": [
            "도깨비",
            "추노",
            "미생",
            "무빙"
          ]
        },
        {
          "groupId": "void_09",
          "difficulty": 4,
          "theme": "모든 글자의 모음이 'ㅗ'인 단어",
          "color": "purple",
          "words": [
            "포도",
            "고모",
            "보조",
            "도로"
          ]
        }
      ]
    }
  },
  {
    "id": "gen_018",
    "revision": "rev_85e614c3",
    "date": "2027-01-15",
    "score": 22,
    "sharedTags": [
      "자연",
      "빈칸",
      "복합어"
    ],
    "minigames": {
      "jamoMix": {
        "title": "자모 섞기",
        "subtitle": "흩어진 자모를 조합해 숨겨진 단어를 완성하세요. (ㅗ+ㅏ=ㅘ, ㄱ+ㄱ=ㄲ, ㄱ+ㅅ=ㄳ 자동 결합)",
        "unlockWord": "딸기",
        "hint": "빨갛고 달콤새콤한 봄철 대표 열매",
        "rounds": [
          {
            "answer": "딸기"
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
            "example": "___에 젖어 들다."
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
            "example": "___에서 물을 거른 후 마시다."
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
            "example": "그들은 군에 입대하기 전에는 대개 중국집이나 요릿집에서 ___로 일한 경력들을 가지고 있었다."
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
        "unlockWord": "호랑이",
        "hint": "몸에 검은 줄무늬가 있는 큰 고양이과 맹수"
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
            "안",
            "오",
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
            "공룡",
            "독수리"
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
          "groupId": "void_15",
          "difficulty": 4,
          "theme": "앞에 '산'을 붙일 수 있는 말",
          "color": "purple",
          "words": [
            "길",
            "불",
            "딸기",
            "나물"
          ]
        }
      ]
    }
  },
  {
    "id": "gen_019",
    "revision": "rev_fb7a8c1d",
    "date": "2027-01-16",
    "score": 21,
    "sharedTags": [
      "다의어",
      "영화"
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
        "unlockWord": "제기",
        "rounds": [
          {
            "answer": "제기",
            "chosung": "ㅈㄱ",
            "hint": "추를 한지로 싸서 발로 차며 노는 전통 놀이 도구"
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
            "isUnlockTarget": false,
            "example": "미국의 ___에는 여러 도시가 있다."
          },
          {
            "id": "down-2",
            "direction": "down",
            "number": 2,
            "row": 0,
            "col": 1,
            "answer": "행운아",
            "hint": "좋은 일이 자꾸 생기는 복 많은 사람",
            "isUnlockTarget": false,
            "example": "이번 회차 복권 당첨금을 거머쥘 ___가 누구일지 귀추가 주목된다."
          },
          {
            "id": "down-3",
            "direction": "down",
            "number": 3,
            "row": 0,
            "col": 2,
            "answer": "기대감",
            "hint": "좋은 일이 있을 것 같아 부푸는 마음",
            "isUnlockTarget": false,
            "example": "승리에 대한 ___을 표시하다."
          }
        ]
      },
      "commonChar": {
        "title": "공통 글자 추리",
        "subtitle": "제시어 4개에 공통으로 들어갈 글자를 모아 핵심 단어를 완성하세요.",
        "unlockWord": "고기",
        "rounds": [
          {
            "words": [
              "□향",
              "창□",
              "□장",
              "□구마"
            ],
            "common": "고",
            "hint": "1번째 글자"
          },
          {
            "words": [
              "일□",
              "□차",
              "공□",
              "□억력"
            ],
            "common": "기",
            "hint": "2번째 글자"
          }
        ]
      },
      "wordSearch": {
        "title": "단어 찾기",
        "subtitle": "의미 힌트를 보고 가로·세로·대각선 한 줄로 이어진 단어를 찾으세요.",
        "gridSize": 5,
        "unlockWord": "베테랑",
        "hint": "오랜 경험으로 숙련된 전문가"
      }
    },
    "finalBoard": {
      "maxMistakes": 3,
      "groups": [
        {
          "groupId": "amber_08",
          "difficulty": 1,
          "theme": "한국 명절 전통 놀이의 도구",
          "color": "yellow",
          "words": [
            "굴렁쇠",
            "제기",
            "자치기",
            "팽이"
          ]
        },
        {
          "groupId": "moss_13",
          "difficulty": 2,
          "theme": "전국 유명 해수욕장 이름",
          "color": "green",
          "words": [
            "해운대",
            "경포",
            "대천",
            "광안리"
          ]
        },
        {
          "groupId": "surf_01",
          "difficulty": 3,
          "theme": "천만 관객 한국 영화 제목",
          "color": "blue",
          "words": [
            "광해",
            "파묘",
            "베테랑",
            "암살"
          ]
        },
        {
          "groupId": "void_01",
          "difficulty": 4,
          "theme": "앞에 '불'을 붙여 새로운 말이 되는 단어",
          "color": "purple",
          "words": [
            "고기",
            "씨",
            "개미",
            "장난"
          ]
        }
      ]
    }
  },
  {
    "id": "gen_020",
    "revision": "rev_9fecc57f",
    "date": "2027-01-17",
    "score": 21,
    "sharedTags": [
      "생활",
      "빈칸",
      "복합어"
    ],
    "minigames": {
      "jamoMix": {
        "title": "자모 섞기",
        "subtitle": "흩어진 자모를 조합해 숨겨진 단어를 완성하세요. (ㅗ+ㅏ=ㅘ, ㄱ+ㄱ=ㄲ, ㄱ+ㅅ=ㄳ 자동 결합)",
        "unlockWord": "화장",
        "hint": "얼굴을 꾸미거나 깔끔하게 정돈하는 일",
        "rounds": [
          {
            "answer": "화장"
          }
        ]
      },
      "chosung": {
        "title": "초성 퀴즈",
        "subtitle": "초성과 한 줄 힌트를 보고 숨겨진 단어를 맞히세요.",
        "unlockWord": "서울",
        "rounds": [
          {
            "answer": "서울",
            "chosung": "ㅅㅇ",
            "hint": "대한민국의 수도"
          }
        ]
      },
      "crossword": {
        "title": "미니 가로세로",
        "subtitle": "세로 단어 3개를 모두 맞혀 가로(해금 단어)를 자동으로 완성하세요.",
        "rows": 3,
        "cols": 3,
        "unlockAcrossHintAfterVerticals": true,
        "unlockWord": "양머리",
        "clues": [
          {
            "id": "across-target",
            "direction": "across",
            "number": 1,
            "row": 1,
            "col": 0,
            "answer": "양머리",
            "hint": "수건을 양쪽 뿔처럼 말아 쓰는 찜질방 머리",
            "isUnlockTarget": true
          },
          {
            "id": "down-1",
            "direction": "down",
            "number": 1,
            "row": 0,
            "col": 0,
            "answer": "태양",
            "hint": "지구를 비추는 가장 큰 별",
            "isUnlockTarget": false,
            "example": "한낮의 ___이 뜨겁게 내리쬐었다."
          },
          {
            "id": "down-2",
            "direction": "down",
            "number": 2,
            "row": 0,
            "col": 1,
            "answer": "어머니",
            "hint": "나를 낳고 길러 주신 분",
            "isUnlockTarget": false,
            "example": "우리 ___께서 주무신다."
          },
          {
            "id": "down-3",
            "direction": "down",
            "number": 3,
            "row": 0,
            "col": 2,
            "answer": "오리",
            "hint": "물 위를 헤엄치는 부리 납작한 새",
            "isUnlockTarget": false,
            "example": "그 밑 참나무에 매달린 갖가지 빛깔의 헝겊 ___들이 발아래에서 일제히 흔들렸다."
          }
        ]
      },
      "commonChar": {
        "title": "공통 글자 추리",
        "subtitle": "제시어 4개에 공통으로 들어갈 글자를 모아 핵심 단어를 완성하세요.",
        "unlockWord": "청소",
        "rounds": [
          {
            "words": [
              "□춘",
              "□년",
              "요□",
              "□바지"
            ],
            "common": "청",
            "hint": "1번째 글자"
          },
          {
            "words": [
              "□리",
              "□풍",
              "미□",
              "□화기"
            ],
            "common": "소",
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
          "groupId": "amber_14",
          "difficulty": 1,
          "theme": "목욕탕·찜질방에서 떠오르는 것",
          "color": "yellow",
          "words": [
            "양머리",
            "냉탕",
            "바가지",
            "때밀이"
          ]
        },
        {
          "groupId": "moss_03",
          "difficulty": 2,
          "theme": "주요 기차역(KTX) 이름",
          "color": "green",
          "words": [
            "서울",
            "울산",
            "동대구",
            "수원"
          ]
        },
        {
          "groupId": "surf_11",
          "difficulty": 3,
          "theme": "뒤에 '기'를 붙이면 기계·도구가 되는 말",
          "color": "blue",
          "words": [
            "청소",
            "세탁",
            "선풍",
            "복사"
          ]
        },
        {
          "groupId": "void_12",
          "difficulty": 4,
          "theme": "뒤에 '실'을 붙여 공간이 되는 말",
          "color": "purple",
          "words": [
            "화장",
            "대기",
            "연구",
            "수술"
          ]
        }
      ]
    }
  },
  {
    "id": "gen_027",
    "revision": "rev_1b392712",
    "date": "2027-01-18",
    "score": 18,
    "sharedTags": [
      "말장난"
    ],
    "minigames": {
      "jamoMix": {
        "title": "자모 섞기",
        "subtitle": "흩어진 자모를 조합해 숨겨진 단어를 완성하세요. (ㅗ+ㅏ=ㅘ, ㄱ+ㄱ=ㄲ, ㄱ+ㅅ=ㄳ 자동 결합)",
        "unlockWord": "솜씨",
        "hint": "손이나 몸을 써서 무언가를 잘 해내는 재주",
        "rounds": [
          {
            "answer": "솜씨"
          }
        ]
      },
      "chosung": {
        "title": "초성 퀴즈",
        "subtitle": "초성과 한 줄 힌트를 보고 숨겨진 단어를 맞히세요.",
        "unlockWord": "라떼",
        "rounds": [
          {
            "answer": "라떼",
            "chosung": "ㄹㄸ",
            "hint": "에스프레소에 따뜻한 우유를 섞은 커피"
          }
        ]
      },
      "crossword": {
        "title": "미니 가로세로",
        "subtitle": "세로 단어 3개를 모두 맞혀 가로(해금 단어)를 자동으로 완성하세요.",
        "rows": 3,
        "cols": 3,
        "unlockAcrossHintAfterVerticals": true,
        "unlockWord": "광안리",
        "clues": [
          {
            "id": "across-target",
            "direction": "across",
            "number": 1,
            "row": 1,
            "col": 0,
            "answer": "광안리",
            "hint": "부산 수영구에 있는 유명한 바닷가 명소",
            "isUnlockTarget": true
          },
          {
            "id": "down-1",
            "direction": "down",
            "number": 1,
            "row": 0,
            "col": 0,
            "answer": "관광",
            "hint": "여행하며 명소를 둘러보는 일",
            "isUnlockTarget": false,
            "example": "외국인 ___객들이 고궁 앞에 모여 있었다."
          },
          {
            "id": "down-2",
            "direction": "down",
            "number": 2,
            "row": 1,
            "col": 1,
            "answer": "안경",
            "hint": "시력을 보완하려 쓰는 도구",
            "isUnlockTarget": false,
            "example": "칠판 글씨가 흐려서 ___을 맞추었다."
          },
          {
            "id": "down-3",
            "direction": "down",
            "number": 3,
            "row": 0,
            "col": 2,
            "answer": "요리",
            "hint": "재료를 다듬어 음식을 만드는 일",
            "isUnlockTarget": false,
            "example": "___ 붙을까 조리 붙을까 망설였다."
          }
        ]
      },
      "commonChar": {
        "title": "공통 글자 추리",
        "subtitle": "제시어 4개에 공통으로 들어갈 글자를 모아 핵심 단어를 완성하세요.",
        "unlockWord": "백조",
        "rounds": [
          {
            "words": [
              "여□",
              "고□",
              "□성",
              "□화점"
            ],
            "common": "백",
            "hint": "1번째 글자"
          },
          {
            "words": [
              "창□",
              "□합",
              "□각",
              "□미료"
            ],
            "common": "조",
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
          "groupId": "amber_10",
          "difficulty": 1,
          "theme": "카페 메뉴판에서 자주 보는 음료 키워드",
          "color": "yellow",
          "words": [
            "라떼",
            "말차",
            "레몬",
            "유자"
          ]
        },
        {
          "groupId": "moss_13",
          "difficulty": 2,
          "theme": "전국 유명 해수욕장 이름",
          "color": "green",
          "words": [
            "해운대",
            "을왕리",
            "협재",
            "광안리"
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
          "groupId": "void_11",
          "difficulty": 4,
          "theme": "앞에 '말'을 붙일 수 있는 말 (언어·동물 혼합)",
          "color": "purple",
          "words": [
            "밥",
            "고기",
            "실수",
            "솜씨"
          ]
        }
      ]
    }
  },
  {
    "id": "gen_022",
    "revision": "rev_a52c0f5b",
    "date": "2027-01-19",
    "score": 20,
    "sharedTags": [
      "빈칸",
      "복합어"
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
            "example": "___에 젖어 들다."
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
            "example": "___에서 물을 거른 후 마시다."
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
            "example": "그들은 군에 입대하기 전에는 대개 중국집이나 요릿집에서 ___로 일한 경력들을 가지고 있었다."
          }
        ]
      },
      "commonChar": {
        "title": "공통 글자 추리",
        "subtitle": "제시어 4개에 공통으로 들어갈 글자를 모아 핵심 단어를 완성하세요.",
        "unlockWord": "청소",
        "rounds": [
          {
            "words": [
              "□춘",
              "□년",
              "요□",
              "□바지"
            ],
            "common": "청",
            "hint": "1번째 글자"
          },
          {
            "words": [
              "□리",
              "□풍",
              "미□",
              "□화기"
            ],
            "common": "소",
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
          "groupId": "moss_05",
          "difficulty": 2,
          "theme": "프로야구(KBO) 구단 상징 동물",
          "color": "green",
          "words": [
            "호랑이",
            "거인",
            "용",
            "독수리"
          ]
        },
        {
          "groupId": "surf_11",
          "difficulty": 3,
          "theme": "뒤에 '기'를 붙이면 기계·도구가 되는 말",
          "color": "blue",
          "words": [
            "청소",
            "가습",
            "건조",
            "복사"
          ]
        },
        {
          "groupId": "void_05",
          "difficulty": 4,
          "theme": "뒤에 '원'을 붙이면 직업·직원이 되는 말",
          "color": "purple",
          "words": [
            "회사",
            "경비",
            "임직",
            "연구"
          ]
        }
      ]
    }
  },
  {
    "id": "gen_026",
    "revision": "rev_b62906f4",
    "date": "2027-01-20",
    "score": 17,
    "sharedTags": [
      "빈칸",
      "복합어",
      "장소"
    ],
    "minigames": {
      "jamoMix": {
        "title": "자모 섞기",
        "subtitle": "흩어진 자모를 조합해 숨겨진 단어를 완성하세요. (ㅗ+ㅏ=ㅘ, ㄱ+ㄱ=ㄲ, ㄱ+ㅅ=ㄳ 자동 결합)",
        "unlockWord": "화장",
        "hint": "얼굴을 꾸미거나 깔끔하게 정돈하는 일",
        "rounds": [
          {
            "answer": "화장"
          }
        ]
      },
      "chosung": {
        "title": "초성 퀴즈",
        "subtitle": "초성과 한 줄 힌트를 보고 숨겨진 단어를 맞히세요.",
        "unlockWord": "홍대",
        "rounds": [
          {
            "answer": "홍대",
            "chosung": "ㅎㄷ",
            "hint": "서울 마포구의 젊음과 예술 거리로 유명한 곳"
          }
        ]
      },
      "crossword": {
        "title": "미니 가로세로",
        "subtitle": "세로 단어 3개를 모두 맞혀 가로(해금 단어)를 자동으로 완성하세요.",
        "rows": 3,
        "cols": 3,
        "unlockAcrossHintAfterVerticals": true,
        "unlockWord": "고사리",
        "clues": [
          {
            "id": "across-target",
            "direction": "across",
            "number": 1,
            "row": 1,
            "col": 0,
            "answer": "고사리",
            "hint": "나물이나 국에 자주 넣는 산나물",
            "isUnlockTarget": true
          },
          {
            "id": "down-1",
            "direction": "down",
            "number": 1,
            "row": 0,
            "col": 0,
            "answer": "광고",
            "hint": "상품이나 소식을 널리 알리는 일",
            "isUnlockTarget": false,
            "example": "텔레비전 ___에 재미있는 노래가 나왔다."
          },
          {
            "id": "down-2",
            "direction": "down",
            "number": 2,
            "row": 1,
            "col": 1,
            "answer": "사과",
            "hint": "가을에 익는 빨갛고 아삭한 과일",
            "isUnlockTarget": false,
            "example": "아침에 아삭한 ___ 한 알을 먹었다."
          },
          {
            "id": "down-3",
            "direction": "down",
            "number": 3,
            "row": 0,
            "col": 2,
            "answer": "오리",
            "hint": "물 위를 헤엄치는 부리 납작한 새",
            "isUnlockTarget": false,
            "example": "그 밑 참나무에 매달린 갖가지 빛깔의 헝겊 ___들이 발아래에서 일제히 흔들렸다."
          }
        ]
      },
      "commonChar": {
        "title": "공통 글자 추리",
        "subtitle": "제시어 4개에 공통으로 들어갈 글자를 모아 핵심 단어를 완성하세요.",
        "unlockWord": "운동",
        "rounds": [
          {
            "words": [
              "□전",
              "행□",
              "□명",
              "□동장"
            ],
            "common": "운",
            "hint": "1번째 글자"
          },
          {
            "words": [
              "□물",
              "□작",
              "이□",
              "□화책"
            ],
            "common": "동",
            "hint": "2번째 글자"
          }
        ]
      },
      "wordSearch": {
        "title": "단어 찾기",
        "subtitle": "의미 힌트를 보고 가로·세로·대각선 한 줄로 이어진 단어를 찾으세요.",
        "gridSize": 5,
        "unlockWord": "이태원",
        "hint": "서울 용산구의 다국적 문화로 유명한 거리"
      }
    },
    "finalBoard": {
      "maxMistakes": 3,
      "groups": [
        {
          "groupId": "amber_11",
          "difficulty": 1,
          "theme": "비빔밥에 들어가는 대표 나물·재료",
          "color": "yellow",
          "words": [
            "고사리",
            "도라지",
            "콩나물",
            "시금치"
          ]
        },
        {
          "groupId": "moss_14",
          "difficulty": 2,
          "theme": "서울의 유명 번화가·동네 이름",
          "color": "green",
          "words": [
            "홍대",
            "신촌",
            "성수",
            "이태원"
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
          "groupId": "void_12",
          "difficulty": 4,
          "theme": "뒤에 '실'을 붙여 공간이 되는 말",
          "color": "purple",
          "words": [
            "화장",
            "상담",
            "응급",
            "수술"
          ]
        }
      ]
    }
  },
  {
    "id": "gen_017",
    "revision": "rev_fcb055e0",
    "date": "2027-01-21",
    "score": 22,
    "sharedTags": [
      "다의어",
      "자연"
    ],
    "minigames": {
      "jamoMix": {
        "title": "자모 섞기",
        "subtitle": "흩어진 자모를 조합해 숨겨진 단어를 완성하세요. (ㅗ+ㅏ=ㅘ, ㄱ+ㄱ=ㄲ, ㄱ+ㅅ=ㄳ 자동 결합)",
        "unlockWord": "괴물",
        "hint": "보통 사람이나 동물과 달리 무섭게 생긴 상상 속 존재",
        "rounds": [
          {
            "answer": "괴물"
          }
        ]
      },
      "chosung": {
        "title": "초성 퀴즈",
        "subtitle": "초성과 한 줄 힌트를 보고 숨겨진 단어를 맞히세요.",
        "unlockWord": "설악",
        "rounds": [
          {
            "answer": "설악",
            "chosung": "ㅅㅇ",
            "hint": "강원도에 있는 대한민국 대표 명산 이름"
          }
        ]
      },
      "crossword": {
        "title": "미니 가로세로",
        "subtitle": "세로 단어 2개를 모두 맞혀 가로(해금 단어)를 자동으로 완성하세요.",
        "rows": 3,
        "cols": 2,
        "unlockAcrossHintAfterVerticals": true,
        "unlockWord": "지리",
        "clues": [
          {
            "id": "across-target",
            "direction": "across",
            "number": 1,
            "row": 1,
            "col": 0,
            "answer": "지리",
            "hint": "땅의 생김새와 지역 특성을 다루는 학문",
            "isUnlockTarget": true
          },
          {
            "id": "down-1",
            "direction": "down",
            "number": 1,
            "row": 0,
            "col": 0,
            "answer": "편지",
            "hint": "소식을 적어 보내는 글",
            "isUnlockTarget": false,
            "example": "오랜만에 친구에게 손___를 써 보냈다."
          },
          {
            "id": "down-2",
            "direction": "down",
            "number": 2,
            "row": 0,
            "col": 1,
            "answer": "요리사",
            "hint": "음식을 전문적으로 만드는 직업",
            "isUnlockTarget": false,
            "example": "그들은 군에 입대하기 전에는 대개 중국집이나 요릿집에서 ___로 일한 경력들을 가지고 있었다."
          }
        ]
      },
      "commonChar": {
        "title": "공통 글자 추리",
        "subtitle": "제시어 4개에 공통으로 들어갈 글자를 모아 핵심 단어를 완성하세요.",
        "unlockWord": "다발",
        "rounds": [
          {
            "words": [
              "수□",
              "□리",
              "□른",
              "□람쥐"
            ],
            "common": "다",
            "hint": "1번째 글자"
          },
          {
            "words": [
              "출□",
              "□명",
              "개□",
              "□자국"
            ],
            "common": "발",
            "hint": "2번째 글자"
          }
        ]
      },
      "wordSearch": {
        "title": "단어 찾기",
        "subtitle": "의미 힌트를 보고 가로·세로·대각선 한 줄로 이어진 단어를 찾으세요.",
        "gridSize": 5,
        "unlockWord": "베테랑",
        "hint": "오랜 경험으로 숙련된 전문가"
      }
    },
    "finalBoard": {
      "maxMistakes": 3,
      "groups": [
        {
          "groupId": "amber_05",
          "difficulty": 1,
          "theme": "12지신(띠)에 나오는 동물",
          "color": "yellow",
          "words": [
            "쥐",
            "소",
            "말",
            "양"
          ]
        },
        {
          "groupId": "moss_15",
          "difficulty": 2,
          "theme": "국내 대표 국립공원·산 이름",
          "color": "green",
          "words": [
            "설악",
            "지리",
            "소백",
            "태백"
          ]
        },
        {
          "groupId": "surf_01",
          "difficulty": 3,
          "theme": "천만 관객 한국 영화 제목",
          "color": "blue",
          "words": [
            "괴물",
            "기생충",
            "베테랑",
            "도둑들"
          ]
        },
        {
          "groupId": "void_14",
          "difficulty": 4,
          "theme": "앞에 '꽃'을 붙일 수 있는 말",
          "color": "purple",
          "words": [
            "병",
            "다발",
            "길",
            "샘"
          ]
        }
      ]
    }
  },
  {
    "id": "gen_024",
    "revision": "rev_cdb46387",
    "date": "2027-01-22",
    "score": 20,
    "sharedTags": [
      "빈칸",
      "복합어"
    ],
    "minigames": {
      "jamoMix": {
        "title": "자모 섞기",
        "subtitle": "흩어진 자모를 조합해 숨겨진 단어를 완성하세요. (ㅗ+ㅏ=ㅘ, ㄱ+ㄱ=ㄲ, ㄱ+ㅅ=ㄳ 자동 결합)",
        "unlockWord": "화장",
        "hint": "얼굴을 꾸미거나 깔끔하게 정돈하는 일",
        "rounds": [
          {
            "answer": "화장"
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
        "unlockWord": "광안리",
        "clues": [
          {
            "id": "across-target",
            "direction": "across",
            "number": 1,
            "row": 1,
            "col": 0,
            "answer": "광안리",
            "hint": "부산 수영구에 있는 유명한 바닷가 명소",
            "isUnlockTarget": true
          },
          {
            "id": "down-1",
            "direction": "down",
            "number": 1,
            "row": 0,
            "col": 0,
            "answer": "관광",
            "hint": "여행하며 명소를 둘러보는 일",
            "isUnlockTarget": false,
            "example": "외국인 ___객들이 고궁 앞에 모여 있었다."
          },
          {
            "id": "down-2",
            "direction": "down",
            "number": 2,
            "row": 1,
            "col": 1,
            "answer": "안경",
            "hint": "시력을 보완하려 쓰는 도구",
            "isUnlockTarget": false,
            "example": "칠판 글씨가 흐려서 ___을 맞추었다."
          },
          {
            "id": "down-3",
            "direction": "down",
            "number": 3,
            "row": 0,
            "col": 2,
            "answer": "요리",
            "hint": "재료를 다듬어 음식을 만드는 일",
            "isUnlockTarget": false,
            "example": "___ 붙을까 조리 붙을까 망설였다."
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
        "unlockWord": "해운대",
        "hint": "고층 빌딩과 백사장이 함께 어우러진 부산의 대표 명소"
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
            "열무",
            "오이",
            "갓"
          ]
        },
        {
          "groupId": "moss_13",
          "difficulty": 2,
          "theme": "전국 유명 해수욕장 이름",
          "color": "green",
          "words": [
            "해운대",
            "속초",
            "송정",
            "광안리"
          ]
        },
        {
          "groupId": "surf_02",
          "difficulty": 3,
          "theme": "뒤에 '사'를 붙이면 직업이 되는 말",
          "color": "blue",
          "words": [
            "미용",
            "간호",
            "조종",
            "요리"
          ]
        },
        {
          "groupId": "void_12",
          "difficulty": 4,
          "theme": "뒤에 '실'을 붙여 공간이 되는 말",
          "color": "purple",
          "words": [
            "화장",
            "사무",
            "작업",
            "수술"
          ]
        }
      ]
    }
  },
  {
    "id": "gen_030",
    "revision": "rev_8ff91467",
    "date": "2027-01-23",
    "score": 14,
    "sharedTags": [],
    "minigames": {
      "jamoMix": {
        "title": "자모 섞기",
        "subtitle": "흩어진 자모를 조합해 숨겨진 단어를 완성하세요. (ㅗ+ㅏ=ㅘ, ㄱ+ㄱ=ㄲ, ㄱ+ㅅ=ㄳ 자동 결합)",
        "unlockWord": "서울",
        "hint": "대한민국의 수도",
        "rounds": [
          {
            "answer": "서울"
          }
        ]
      },
      "chosung": {
        "title": "초성 퀴즈",
        "subtitle": "초성과 한 줄 힌트를 보고 숨겨진 단어를 맞히세요.",
        "unlockWord": "시험",
        "rounds": [
          {
            "answer": "시험",
            "chosung": "ㅅㅎ",
            "hint": "실력이나 지식을 확인하기 위해 치르는 평가"
          }
        ]
      },
      "crossword": {
        "title": "미니 가로세로",
        "subtitle": "세로 단어 3개를 모두 맞혀 가로(해금 단어)를 자동으로 완성하세요.",
        "rows": 3,
        "cols": 3,
        "unlockAcrossHintAfterVerticals": true,
        "unlockWord": "고사리",
        "clues": [
          {
            "id": "across-target",
            "direction": "across",
            "number": 1,
            "row": 1,
            "col": 0,
            "answer": "고사리",
            "hint": "나물이나 국에 자주 넣는 산나물",
            "isUnlockTarget": true
          },
          {
            "id": "down-1",
            "direction": "down",
            "number": 1,
            "row": 0,
            "col": 0,
            "answer": "광고",
            "hint": "상품이나 소식을 널리 알리는 일",
            "isUnlockTarget": false,
            "example": "텔레비전 ___에 재미있는 노래가 나왔다."
          },
          {
            "id": "down-2",
            "direction": "down",
            "number": 2,
            "row": 1,
            "col": 1,
            "answer": "사과",
            "hint": "가을에 익는 빨갛고 아삭한 과일",
            "isUnlockTarget": false,
            "example": "아침에 아삭한 ___ 한 알을 먹었다."
          },
          {
            "id": "down-3",
            "direction": "down",
            "number": 3,
            "row": 0,
            "col": 2,
            "answer": "오리",
            "hint": "물 위를 헤엄치는 부리 납작한 새",
            "isUnlockTarget": false,
            "example": "그 밑 참나무에 매달린 갖가지 빛깔의 헝겊 ___들이 발아래에서 일제히 흔들렸다."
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
        "unlockWord": "동대구",
        "hint": "대구광역시 동쪽에 자리한 교통 중심지"
      }
    },
    "finalBoard": {
      "maxMistakes": 3,
      "groups": [
        {
          "groupId": "amber_11",
          "difficulty": 1,
          "theme": "비빔밥에 들어가는 대표 나물·재료",
          "color": "yellow",
          "words": [
            "고사리",
            "당근",
            "무생채",
            "시금치"
          ]
        },
        {
          "groupId": "moss_03",
          "difficulty": 2,
          "theme": "주요 기차역(KTX) 이름",
          "color": "green",
          "words": [
            "서울",
            "오송",
            "동대구",
            "익산"
          ]
        },
        {
          "groupId": "surf_16",
          "difficulty": 3,
          "theme": "'보다'와 함께 자주 쓰는 말 (다의 동사)",
          "color": "blue",
          "words": [
            "시험",
            "이익",
            "재미",
            "손해"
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
    "id": "gen_021",
    "revision": "rev_2cd104c4",
    "date": "2027-01-24",
    "score": 20,
    "sharedTags": [
      "다의어"
    ],
    "minigames": {
      "jamoMix": {
        "title": "자모 섞기",
        "subtitle": "흩어진 자모를 조합해 숨겨진 단어를 완성하세요. (ㅗ+ㅏ=ㅘ, ㄱ+ㄱ=ㄲ, ㄱ+ㅅ=ㄳ 자동 결합)",
        "unlockWord": "약과",
        "hint": "밀가루 반죽을 꿀과 기름으로 만든 전통 과자",
        "rounds": [
          {
            "answer": "약과"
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
            "example": "우리 동네는 ___를 충전하는 시설이 부족하다."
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
            "example": "학교에 ___를 내다."
          }
        ]
      },
      "commonChar": {
        "title": "공통 글자 추리",
        "subtitle": "제시어 4개에 공통으로 들어갈 글자를 모아 핵심 단어를 완성하세요.",
        "unlockWord": "지름",
        "rounds": [
          {
            "words": [
              "편□",
              "토□",
              "□도",
              "□하철"
            ],
            "common": "지",
            "hint": "1번째 글자"
          },
          {
            "words": [
              "이□",
              "구□",
              "여□",
              "이□표"
            ],
            "common": "름",
            "hint": "2번째 글자"
          }
        ]
      },
      "wordSearch": {
        "title": "단어 찾기",
        "subtitle": "의미 힌트를 보고 가로·세로·대각선 한 줄로 이어진 단어를 찾으세요.",
        "gridSize": 5,
        "unlockWord": "물고기",
        "hint": "아가미로 숨 쉬며 물속에서 헤엄치는 동물"
      }
    },
    "finalBoard": {
      "maxMistakes": 3,
      "groups": [
        {
          "groupId": "amber_06",
          "difficulty": 1,
          "theme": "전통 한과·주전부리",
          "color": "yellow",
          "words": [
            "약과",
            "유과",
            "정과",
            "다식"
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
          "groupId": "surf_15",
          "difficulty": 3,
          "theme": "'잡다'와 함께 자주 쓰는 말 (다의 동사)",
          "color": "blue",
          "words": [
            "물고기",
            "택시",
            "기회",
            "마음"
          ]
        },
        {
          "groupId": "void_16",
          "difficulty": 4,
          "theme": "뒤에 '길'을 붙일 수 있는 말",
          "color": "purple",
          "words": [
            "지름",
            "눈",
            "귀성",
            "꽃"
          ]
        }
      ]
    }
  },
  {
    "id": "gen_023",
    "revision": "rev_cecf0e02",
    "date": "2027-01-25",
    "score": 19,
    "sharedTags": [
      "대학"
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
        "unlockWord": "서울",
        "rounds": [
          {
            "answer": "서울",
            "chosung": "ㅅㅇ",
            "hint": "대한민국의 수도"
          }
        ]
      },
      "crossword": {
        "title": "미니 가로세로",
        "subtitle": "세로 단어 2개를 모두 맞혀 가로(해금 단어)를 자동으로 완성하세요.",
        "rows": 2,
        "cols": 2,
        "unlockAcrossHintAfterVerticals": true,
        "unlockWord": "부산",
        "clues": [
          {
            "id": "across-target",
            "direction": "across",
            "number": 1,
            "row": 1,
            "col": 0,
            "answer": "부산",
            "hint": "해운대와 광안리가 있는 남동부 항구 도시",
            "isUnlockTarget": true
          },
          {
            "id": "down-1",
            "direction": "down",
            "number": 1,
            "row": 0,
            "col": 0,
            "answer": "두부",
            "hint": "콩물을 굳혀 만든 하얀 식재료",
            "isUnlockTarget": false,
            "example": "___를 넣고 된장국을 끓였다."
          },
          {
            "id": "down-2",
            "direction": "down",
            "number": 2,
            "row": 0,
            "col": 1,
            "answer": "등산",
            "hint": "산 정상까지 걸어 오르는 활동",
            "isUnlockTarget": false,
            "example": "나는 주말에 가족들과 ___이나 낚시를 즐긴다."
          }
        ]
      },
      "commonChar": {
        "title": "공통 글자 추리",
        "subtitle": "제시어 4개에 공통으로 들어갈 글자를 모아 핵심 단어를 완성하세요.",
        "unlockWord": "심리",
        "rounds": [
          {
            "words": [
              "중□",
              "□장",
              "관□",
              "□부름"
            ],
            "common": "심",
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
            "비지",
            "고추장",
            "부대",
            "순두부"
          ]
        },
        {
          "groupId": "moss_01",
          "difficulty": 2,
          "theme": "대학교 이름에 들어가는 말",
          "color": "green",
          "words": [
            "서울",
            "부산",
            "국민",
            "중앙"
          ]
        },
        {
          "groupId": "surf_08",
          "difficulty": 3,
          "theme": "열쇠 없이 '잠근다'고 표현하는 대상",
          "color": "blue",
          "words": [
            "가스",
            "밸브",
            "단추",
            "화면"
          ]
        },
        {
          "groupId": "void_13",
          "difficulty": 4,
          "theme": "뒤에 '학'을 붙이면 학문이 되는 말",
          "color": "purple",
          "words": [
            "심리",
            "경영",
            "정치",
            "경제"
          ]
        }
      ]
    }
  },
  {
    "id": "gen_028",
    "revision": "rev_65cbc8f0",
    "date": "2027-01-26",
    "score": 16,
    "sharedTags": [
      "다의어"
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
        "subtitle": "세로 단어 2개를 모두 맞혀 가로(해금 단어)를 자동으로 완성하세요.",
        "rows": 3,
        "cols": 2,
        "unlockAcrossHintAfterVerticals": true,
        "unlockWord": "중앙",
        "clues": [
          {
            "id": "across-target",
            "direction": "across",
            "number": 1,
            "row": 1,
            "col": 0,
            "answer": "중앙",
            "hint": "사방의 한가운데 자리한 곳",
            "isUnlockTarget": true
          },
          {
            "id": "down-1",
            "direction": "down",
            "number": 1,
            "row": 0,
            "col": 0,
            "answer": "집중",
            "hint": "마음과 힘을 한곳으로 모음",
            "isUnlockTarget": false,
            "example": "시험 시간에 문제 풀이에만 ___했다."
          },
          {
            "id": "down-2",
            "direction": "down",
            "number": 2,
            "row": 1,
            "col": 1,
            "answer": "앙금",
            "hint": "액체 바닥에 가라앉은 찌꺼기나 팥소",
            "isUnlockTarget": false,
            "example": "클럽의 벽에 남아 있는 그 진흙 ___으로 보아 물은 키를 넘는 높이에까지 들어찼었던 게 분명했다."
          }
        ]
      },
      "commonChar": {
        "title": "공통 글자 추리",
        "subtitle": "제시어 4개에 공통으로 들어갈 글자를 모아 핵심 단어를 완성하세요.",
        "unlockWord": "조선",
        "rounds": [
          {
            "words": [
              "창□",
              "□합",
              "□각",
              "□미료"
            ],
            "common": "조",
            "hint": "1번째 글자"
          },
          {
            "words": [
              "우□",
              "□택",
              "□생",
              "□풍기"
            ],
            "common": "선",
            "hint": "2번째 글자"
          }
        ]
      },
      "wordSearch": {
        "title": "단어 찾기",
        "subtitle": "의미 힌트를 보고 가로·세로·대각선 한 줄로 이어진 단어를 찾으세요.",
        "gridSize": 5,
        "unlockWord": "물고기",
        "hint": "아가미로 숨 쉬며 물속에서 헤엄치는 동물"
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
            "깻잎",
            "나박",
            "갓"
          ]
        },
        {
          "groupId": "moss_10",
          "difficulty": 2,
          "theme": "유명 국내 신문사 이름의 키워드",
          "color": "green",
          "words": [
            "조선",
            "중앙",
            "동아",
            "한국"
          ]
        },
        {
          "groupId": "surf_15",
          "difficulty": 3,
          "theme": "'잡다'와 함께 자주 쓰는 말 (다의 동사)",
          "color": "blue",
          "words": [
            "물고기",
            "실마리",
            "발목",
            "마음"
          ]
        },
        {
          "groupId": "void_03",
          "difficulty": 4,
          "theme": "앞에 '눈'을 붙일 수 있는 말 (날씨·신체 혼합)",
          "color": "purple",
          "words": [
            "보라",
            "싸움",
            "길",
            "물"
          ]
        }
      ]
    }
  },
  {
    "id": "gen_029",
    "revision": "rev_ce7fb200",
    "date": "2027-01-27",
    "score": 16,
    "sharedTags": [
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
            "example": "우리 동네는 ___를 충전하는 시설이 부족하다."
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
            "example": "학교에 ___를 내다."
          }
        ]
      },
      "commonChar": {
        "title": "공통 글자 추리",
        "subtitle": "제시어 4개에 공통으로 들어갈 글자를 모아 핵심 단어를 완성하세요.",
        "unlockWord": "심리",
        "rounds": [
          {
            "words": [
              "중□",
              "□장",
              "관□",
              "□부름"
            ],
            "common": "심",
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
        "unlockWord": "고사리",
        "hint": "나물이나 국에 자주 넣는 산나물"
      }
    },
    "finalBoard": {
      "maxMistakes": 3,
      "groups": [
        {
          "groupId": "amber_11",
          "difficulty": 1,
          "theme": "비빔밥에 들어가는 대표 나물·재료",
          "color": "yellow",
          "words": [
            "고사리",
            "호박",
            "버섯",
            "시금치"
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
            "광주",
            "대구"
          ]
        },
        {
          "groupId": "surf_02",
          "difficulty": 3,
          "theme": "뒤에 '사'를 붙이면 직업이 되는 말",
          "color": "blue",
          "words": [
            "상담",
            "통역",
            "회계",
            "요리"
          ]
        },
        {
          "groupId": "void_13",
          "difficulty": 4,
          "theme": "뒤에 '학'을 붙이면 학문이 되는 말",
          "color": "purple",
          "words": [
            "심리",
            "사회",
            "언어",
            "경제"
          ]
        }
      ]
    }
  },
  {
    "id": "gen_025",
    "revision": "rev_6554d8fb",
    "date": "2027-01-28",
    "score": 14,
    "sharedTags": [
      "다의어",
      "말장난"
    ],
    "minigames": {
      "jamoMix": {
        "title": "자모 섞기",
        "subtitle": "흩어진 자모를 조합해 숨겨진 단어를 완성하세요. (ㅗ+ㅏ=ㅘ, ㄱ+ㄱ=ㄲ, ㄱ+ㅅ=ㄳ 자동 결합)",
        "unlockWord": "솜씨",
        "hint": "손이나 몸을 써서 무언가를 잘 해내는 재주",
        "rounds": [
          {
            "answer": "솜씨"
          }
        ]
      },
      "chosung": {
        "title": "초성 퀴즈",
        "subtitle": "초성과 한 줄 힌트를 보고 숨겨진 단어를 맞히세요.",
        "unlockWord": "조선",
        "rounds": [
          {
            "answer": "조선",
            "chosung": "ㅈㅅ",
            "hint": "한성(서울)을 도읍으로 삼았던 옛 왕조"
          }
        ]
      },
      "crossword": {
        "title": "미니 가로세로",
        "subtitle": "세로 단어 2개를 모두 맞혀 가로(해금 단어)를 자동으로 완성하세요.",
        "rows": 3,
        "cols": 2,
        "unlockAcrossHintAfterVerticals": true,
        "unlockWord": "중앙",
        "clues": [
          {
            "id": "across-target",
            "direction": "across",
            "number": 1,
            "row": 1,
            "col": 0,
            "answer": "중앙",
            "hint": "사방의 한가운데 자리한 곳",
            "isUnlockTarget": true
          },
          {
            "id": "down-1",
            "direction": "down",
            "number": 1,
            "row": 0,
            "col": 0,
            "answer": "집중",
            "hint": "마음과 힘을 한곳으로 모음",
            "isUnlockTarget": false,
            "example": "시험 시간에 문제 풀이에만 ___했다."
          },
          {
            "id": "down-2",
            "direction": "down",
            "number": 2,
            "row": 1,
            "col": 1,
            "answer": "앙금",
            "hint": "액체 바닥에 가라앉은 찌꺼기나 팥소",
            "isUnlockTarget": false,
            "example": "클럽의 벽에 남아 있는 그 진흙 ___으로 보아 물은 키를 넘는 높이에까지 들어찼었던 게 분명했다."
          }
        ]
      },
      "commonChar": {
        "title": "공통 글자 추리",
        "subtitle": "제시어 4개에 공통으로 들어갈 글자를 모아 핵심 단어를 완성하세요.",
        "unlockWord": "버스",
        "rounds": [
          {
            "words": [
              "□터",
              "□릇",
              "□섯",
              "어□이"
            ],
            "common": "버",
            "hint": "1번째 글자"
          },
          {
            "words": [
              "□키",
              "□프",
              "가□",
              "□피커"
            ],
            "common": "스",
            "hint": "2번째 글자"
          }
        ]
      },
      "wordSearch": {
        "title": "단어 찾기",
        "subtitle": "의미 힌트를 보고 가로·세로·대각선 한 줄로 이어진 단어를 찾으세요.",
        "gridSize": 5,
        "unlockWord": "동아",
        "hint": "백화점·출판·제약 등 여러 분야 이름에 쓰이는 말"
      }
    },
    "finalBoard": {
      "maxMistakes": 3,
      "groups": [
        {
          "groupId": "amber_05",
          "difficulty": 1,
          "theme": "12지신(띠)에 나오는 동물",
          "color": "yellow",
          "words": [
            "개",
            "닭",
            "말",
            "양"
          ]
        },
        {
          "groupId": "moss_10",
          "difficulty": 2,
          "theme": "유명 국내 신문사 이름의 키워드",
          "color": "green",
          "words": [
            "조선",
            "중앙",
            "동아",
            "한겨레"
          ]
        },
        {
          "groupId": "surf_13",
          "difficulty": 3,
          "theme": "'타다'와 함께 자주 쓰는 말 (다의 동사)",
          "color": "blue",
          "words": [
            "버스",
            "자전거",
            "비행기",
            "커피"
          ]
        },
        {
          "groupId": "void_11",
          "difficulty": 4,
          "theme": "앞에 '말'을 붙일 수 있는 말 (언어·동물 혼합)",
          "color": "purple",
          "words": [
            "대꾸",
            "버릇",
            "실수",
            "솜씨"
          ]
        }
      ]
    }
  }
];
