# Handoff 메모장 (V10)

- **GitHub 저장소:** `https://github.com/geosohn-debug/layers` (`main` 브랜치, 루트에 `kr-hiddenlayer-web/` 파일 배치)

## [완료한 작업]
- **새 규칙(`spec.md` V2)을 `generate-puzzles.mjs` 자체에 반영해 점수 상위 퍼즐 재생성:**
  - `assignUnlockWords()`를 **5종 미니게임**(`jamoMix`, `chosung`, `crossword`, `commonChar`, `wordSearch`)으로 확장
  - `crossword` 3글자(+), `wordSearch` 3글자(+), `jamoMix` 고난도 자모(쌍자음·복합모음·겹받침) 우선 배정 및 품질 가산점(`+4`, `+4`, `+2`) 부여
  - `trueConflictWords` 충돌 343조합 하드 리젝트 적용
  - 생성 결과(`--count=10 --maxReuse=3`): **`gen_001`~`gen_009` (9개) + `classic_001` (1개) = 총 10개 플레이 가능**
    - 9/9 가로세로 3글자 (`너구리`, `순두부`, `도깨비`, `호랑이`, `동대구`)
    - 8/9 단어 찾기 3글자 (`육개장`, `신세계`, `시그널`, `도깨비`, `동대구`, `독수리`)
    - 9/9 자모 섞기 고난도 자모 (`참깨`, `된장`, `회사`, `싸움`)
- **신규 템플릿 추가 (`minigame-templates.json`):** `너구리`, `순두부`, `호랑이`, `동대구` 3글자 가로세로 교차 퍼즐 4종 및 신규 `jamoHints`/`chosungHints`/`wordSearchHints`/`commonCharClues` 추가
- **`sync-puzzles.mjs`:** `generate-puzzles.mjs`가 배정한 5개 해금 단어를 그대로 사용해 `puzzle-archive.js` 재생성

## [수정한 파일]
- `kr-hiddenlayer-web/generate-puzzles.mjs`: 5종 해금 단어 배정, 고난도 자모/3글자 우선 가산점
- `kr-hiddenlayer-web/generated-puzzles.json`: 새 규칙 기준 상위 9개 퍼즐 재생성
- `kr-hiddenlayer-web/minigame-templates.json`: 신규 가로세로 4종 및 힌트·제시어 추가
- `kr-hiddenlayer-web/sync-puzzles.mjs`: 생성기 배정 `wordSearch` 단어 직접 사용
- `kr-hiddenlayer-web/puzzle-archive.js`: 9개 생성 퍼즐 동기화
- `kr-hiddenlayer-web/handoff.md`: V10 상태 기록

## [테스트 확인 사항]
- `node kr-hiddenlayer-web/sync-puzzles.mjs`: 9개 퍼즐 경고 없이 변환·검증 통과
- `node --check`: `puzzle-archive.js`, `generate-puzzles.mjs`, `sync-puzzles.mjs` 통과
- VM 통합 검증: 총 10개(`gen_001`~`gen_009` + `classic_001`) 전 규칙 통과 (`ALL RULES VALID: true`)

## [다음 추천 작업]
- 그룹 풀(`groups-pool.json`)에 테마를 추가해 `--maxReuse=2`에서도 10~20개 이상의 다양한 퍼즐 생성
- 단어 찾기(`wordSearch`) 마우스/터치 드래그 연속 선택 지원 추가
- 클리어 결과 공유(이모지 그리드 복사) 버튼 추가
