# Handoff 메모장 (V8)

- **GitHub 저장소:** `https://github.com/geosohn-debug/layers` (`main` 브랜치, 루트에 `kr-hiddenlayer-web/` 파일 배치)

## [완료한 작업]
- **단어 라벨링 강화 및 중복 정답 원천 차단 (`trueConflictWords`):**
  - `surf_07`(한국 드라마 핵심어)의 `오징어`를 **`시그널`**로 교체해 `amber_02`(라면 키워드, 오징어짬뽕)와의 중복 정답 제거
  - `groups-pool.json`의 주요 그룹에 **`trueConflictWords`** 필드를 추가해 진짜 정답으로도 성립하는 타 그룹 단어(예: `오징어`, `부산`, `대구`, `제주`, `청주`, `인천`, `물수건`, `눈꽃`, `눈병`, `밤안개`, `밤바다` 등)를 명시
  - `generate-puzzles.mjs`에 `checkTrueConflictWords()` 하드 리젝트 검증 추가 → 전체 4,096조합 중 **중복정답 위험 343조합 자동 탈락**
  - `gen_001`~`gen_010` 재생성 및 `puzzle-archive.js` 동기화 완료
- **⑤ 단어 찾기 직선 5×5 개편:** 중간에 꺾이지 않고 가로·세로·대각선 8방향 중 한 줄로만 배치·검증
1. **공통 글자 추리 제시어 5개 → 3개 축소** (`sync-puzzles.mjs`, `data.js`, `puzzle-archive.js`)
2. **미니 가로세로 자동 해금:** 세로 단어를 모두 맞혀 가로(해금 단어) 칸이 전부 채워지면 추가 입력 없이 즉시 해금되도록 개선 (`app.js`)
3. **정답 후 Enter로 모달 닫기:** 미니게임이 해금된 상태에서 `Enter` 키를 누르면(IME 조합 중 제외) 즉시 보드로 복귀하도록 개선, 버튼에 `(Enter)` 안내 추가 (`app.js`, `index.html`)
4. **자모 섞기 1문제 집중 + 난이도 상향:** 워밍업 2문제를 제거하고 핵심 단어 1문제만 출제하며, 보드 단어 중 쌍자음·복합모음·겹받침이 포함된 단어(`참깨`, `괴물`, `된장`)를 우선 선정 (`sync-puzzles.mjs`, `data.js`)
5. **⑤ 단어 찾기 미니게임 추가 (총 5종):** 4×4 한글 격자에서 인접한 글자(상하좌우·대각선)를 순서대로 이어 해금 단어를 찾는 미니게임 추가 (첫 글자 힌트, 마지막 칸 되돌리기, 선택 지우기, 전용 썸네일 아이콘 포함)
6. **저장 키 버전 업:** `kr_layers_daily_v4_`로 올려 기존 진행 상태와의 충돌 방지

## [수정한 파일]
- `kr-hiddenlayer-web/sync-puzzles.mjs`: 자모 1문제 + 어려운 자모 우선, 공통 글자 3단어, ⑤ 단어 찾기 대상 단어 자동 배정
- `kr-hiddenlayer-web/puzzle-archive.js`: 10개 생성 퍼즐(`gen_001`~`gen_010`) 재생성
- `kr-hiddenlayer-web/data.js`: `classic_001` 폴백도 동일 규칙(5종 미니게임, 자모 1문제, 공통 글자 3단어)으로 최신화
- `kr-hiddenlayer-web/index.html`: ⑤ 단어 찾기 모달 UI, 해금 카운트 `0 / 5`, `보드로 돌아가기 (Enter)`
- `kr-hiddenlayer-web/style.css`: ⑤ 단어 찾기 격자 및 썸네일 스타일 추가
- `kr-hiddenlayer-web/app.js`: 단어 찾기 게임 로직, 가로세로 자동 완료, 해금 후 Enter 닫기, `v4` 저장 키
- `kr-hiddenlayer-web/handoff.md`: 최신 상태 및 GitHub 저장소 주소 기록

## [테스트 확인 사항]
- `node kr-hiddenlayer-web/sync-puzzles.mjs`: 10개 퍼즐 변환·검증 통과
- `node --check`: `puzzle-archive.js`, `data.js`, `app.js` 문법 검사 통과
- VM 통합 검증: 총 11개 퍼즐(`gen_001`~`gen_010` + `classic_001`) 모두 16단어 중복 없음, 5개 고유 해금 단어 포함, 자모 1문제, 공통 글자 3단어 조건 통과 (`true`)

## [다음 추천 작업]
- `generate-puzzles.mjs` 자체에도 쌍자음/복합모음 가중치를 반영해 `gen_010`까지 모두 고난도 자모 단어가 배정되도록 개선
- 단어 찾기(`wordSearch`)에 마우스/터치 드래그로 연속 선택하는 제스처 지원 추가
- 클리어 결과 공유(이모지 그리드 복사) 버튼 추가
