# Handoff 메모장 (V6)

## [완료한 작업]
- **퍼즐 10개 생성 및 메인 화면 퍼즐 선택 UI 추가:**
  - `generate-puzzles.mjs --count=10 --maxReuse=3` 실행 → 상위 10개 퍼즐(`gen_001`~`gen_010`) 생성 후 `sync-puzzles.mjs`로 [puzzle-archive.js](file:///c:/Users/geoso/Downloads/hiddenlayerlabs_kr/kr-hiddenlayer-web/puzzle-archive.js) 재생성 (`classic_001` 포함 총 11개 플레이 가능)
  - 메인 화면 상단에 **`‹ 이전` / 드롭다운(`1/11 · gen_001 · 점수 33`) / `다음 ›`** 퍼즐 선택 바를 상시 노출해 개발자 모드를 열지 않고도 모든 퍼즐을 바로 플레이 가능
  - 클리어한 퍼즐은 드롭다운에 `✓` 표시가 붙고, 결과 패널에 **`다음 퍼즐 풀기 ›`** 버튼 추가
- **퍼즐 생성기 ↔ 게임 연동 완료 (`generated-puzzles.json` → `window.PUZZLE_ARCHIVE` / `window.PUZZLE_DATA`):**
  - `minigame-templates.json` 추가: 생성된 8개 퍼즐의 모든 `unlockWords`(17종)에 대해 중립적인 초성 힌트, 충돌 없는 가로세로(4×3·3×2) 교차 퍼즐, 공통 글자 5제시어, 자모 섞기 워밍업 단어 은행 구축
  - `sync-puzzles.mjs` 추가: `generated-puzzles.json`과 `minigame-templates.json`을 결합하고 무결성(16단어 중복 없음, 4개 `unlockWord` 보드 포함 여부, 가로세로 교차 충돌 0개, 공통 글자 조합 일치)을 검증한 뒤 순수 브라우저용 `puzzle-archive.js`를 생성
  - `data.js` 개편: `window.PUZZLE_ARCHIVE`(생성된 `gen_001`~`gen_008` + 기존 샘플 `classic_001` 총 9개)를 불러오며, URL 쿼리(`?puzzle=gen_002`), `localStorage` 선택값, 오늘 날짜 순으로 출제 퍼즐을 자동 선택
  - `app.js` / `index.html` / `style.css` 업데이트:
    - 개발자 모드(DEV) 패널에 **출제 퍼즐 선택 드롭다운**(`#dev-puzzle-select`) 추가 → 서버 없이 즉시 모든 퍼즐 전환 가능
    - 퍼즐별 `localStorage` 진행 키 분리(`kr_layers_daily_v3_<id>`)로 퍼즐 전환 시 진행도 독립 유지
    - 가로세로 규칙 안내 문구의 세로 단어 수를 동적 계산(2개/3개 모두 대응) 및 모달 제목에서 `(5×5)` 고정 문구 제거
    - 색상 호환(`amber`/`moss`/`surf`/`void` → `yellow`/`green`/`blue`/`purple` 매핑 + CSS 별칭 추가)

## [수정한 파일]
- `kr-hiddenlayer-web/minigame-templates.json` (신규): 미니게임 템플릿 뱅크
- `kr-hiddenlayer-web/sync-puzzles.mjs` (신규): 생성 퍼즐 → `puzzle-archive.js` 변환 및 검증 스크립트
- `kr-hiddenlayer-web/puzzle-archive.js` (신규, 자동 생성): `window.PUZZLE_ARCHIVE` 데이터 (8개 생성 퍼즐)
- `kr-hiddenlayer-web/data.js`: 아카이브 로더 및 퍼즐 선택 로직으로 개편 (`classic_001` 폴백 유지)
- `kr-hiddenlayer-web/index.html`: `puzzle-archive.js` 로드, 개발자 모드 퍼즐 선택 드롭다운 추가, 가로세로 제목 동적화
- `kr-hiddenlayer-web/app.js`: `DATA` 동적 전환(`switchPuzzle`), 퍼즐별 저장 키, 가로세로 안내 문구 동적화
- `kr-hiddenlayer-web/style.css`: `amber`/`moss`/`surf`/`void` 색상 별칭 및 `.dev-select` 스타일 추가
- `kr-hiddenlayer-web/handoff.md`: 최신 상태 반영

## [테스트 확인 사항]
- `node kr-hiddenlayer-web/sync-puzzles.mjs` 실행: 8개 생성 퍼즐(`gen_001`~`gen_008`) 변환·무결성 검증 모두 통과
- `node --check`: `puzzle-archive.js`, `data.js`, `app.js`, `sync-puzzles.mjs` 문법 검사 통과
- Node VM 로드 테스트: `window.PUZZLE_ARCHIVE` 총 9개(생성 8 + 기본 1), 기본 활성화 `gen_001` (`2026-12-30`), 모든 퍼즐 16단어 중복 없음 및 4개 해금 단어 포함 확인 (`true`)

## [다음 추천 작업]
- `generate-puzzles.mjs` 실행 후 `sync-puzzles.mjs`를 한 번에 돌릴 때 새 `unlockWord`가 추가되면 `minigame-templates.json`에 템플릿을 채우도록 자동 누락 리포트 활용
- 클리어 결과 공유(이모지 그리드 복사) 버튼 추가
- 해금 완료 시 보드 타일 뒤집기 애니메이션 및 효과음 토글 추가
