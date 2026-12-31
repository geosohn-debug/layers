# Handoff 메모장 (V11)

- **GitHub 저장소:** `https://github.com/geosohn-debug/layers` (`main` 브랜치, 루트에 `kr-hiddenlayer-web/` 파일 배치)

## [완료한 작업]
- **다크 모드 미니게임 내 글자 안 보이는 버그 수정 (`style.css`):**
  - 하드코딩된 밝은 배경(`#f8fafc`, `#fff`, `#fffbeb`, `#fef08a`)이 `body.theme-dark`의 밝은 글자(`#f8fafc`)와 겹쳐 보이지 않던 문제 일괄 수정
  - 대상: `.jamo-preview-box`, `.chosung-stage`, `.cw-cell` (일반/타깃/활성/정답/첫글자힌트), `.cw-clue-item`, `.cw-active-hint`, `.common-word-card`, `.ws-cell`, `.result-panel`, `.dev-panel`, `.ob-ready-mid`, `.text-input:focus/:disabled`
- **Supabase 연동 완료 (`kr-layers`, 리전 `ap-northeast-2` 서울, ref `htcrikhqsjituqfuhogz`):**
  - DB 테이블·RLS·뷰 구축: `public.puzzle_scores`(랭킹·통계, `anon` SELECT/INSERT), `public.puzzle_stats_view`(`security_invoker = true`), `public.puzzle_feedback`(설문 자동 수집, `anon` INSERT 전용)
  - 프런트엔드 연동 (`supabase-config.js`, `index.html`, `style.css`, `app.js`):
    - **6. 실시간 랭킹보드:** 클리어 후 닉네임 입력·등록 → 통계 모달(`📊`)에서 현재 퍼즐 TOP 10 확인
    - **7. 전체 플레이어 통계:** `puzzle_stats_view` 기반 도전 수, 클리어율, 평균 오답, 평균 시간
    - **설문란 자동 수집:** `피드백 저장 및 복사` 클릭 시 `puzzle_feedback` 테이블 자동 저장 + 로컬 저장 + 클립보드 복사
- **업적 배지 8종 · 통계 대시보드 · 클리어 타이머 · 다크 모드 · 효과음 토글 추가 (`index.html`, `style.css`, `app.js`):**
  - **업적 배지 8종:** `첫 클리어`, `3연승`, `7연승`, `무실수 퍼펙트`, `노힌트 마스터`, `가로세로 원샷`, `스피드 러너(3분)`, `전 퍼즐 제패`
  - **통계 모달 (`📊`):** 총 클리어, 승률, 현재/최장 연승, 평균/최단 시간, 오답 횟수 분포 막대 그래프(`0~3오답`, `실패`), 업적 배지 진열장
  - **타이머:** 퍼즐별 `elapsedSec` 측정 (헤더 `#stat-timer` + `결과 복사` 텍스트 포함)
  - **편의 설정 (`kr_layers_prefs_v1`):** 다크/라이트 모드(`🌙`/`☀️`), Web Audio API 효과음(`🔊`/`🔇`, 외부 파일 없음)
- **미니 가로세로 단계적 오답 힌트 추가 (`app.js`, `style.css`, `sync-puzzles.mjs`, `minigame-templates.json`):**
  - 1회 오답 시 **예문 빈칸 힌트**(`crosswordExamples`, 세로 단어 48종 작성) 자동 공개
  - 2회 이상 오답 시 **첫 글자** 자동 공개 (피드백 문구 + 격자 첫 칸 파란 글자 표시)
  - 오답 횟수를 `localStorage`(`crosswordWrongCounts`)에 저장하고 `revision` 해시에 `example` 포함
  - 가로(해금 단어)만 3글자 이상 필수, 세로 단어 글자수 제한 없음(2·3·4글자 허용) 원칙을 `spec.md`, `.agents/rules/project-rules.md`에 반영
- **모바일 화면 확대·오른쪽 삐져나옴(가로 오버플로우) 수정 (`style.css`):**
  - 원인: `.board-grid`의 `repeat(4, 1fr)`(`minmax(auto, 1fr)`) + `.sm-box` 고정 `min-width: 17px`로 인해 4글자 해금 타일이 360px 화면 폭을 초과하며 전체 뷰포트가 오른쪽으로 밀리고 확대되어 보임
  - 수정: `html, body` `overflow-x: hidden`, `.app-shell` `overflow-x: clip` + 모바일 여백 축소, `.board-grid` `repeat(4, minmax(0, 1fr))`, `.board-tile` `min-width: 0; overflow: hidden`, `.sm-box`/`.sm-cw-col` `flex: 1 1 0; min-width: 0` 반응형 축소 적용
- **구 캐시 재발 방지 강화 (`revision` 해시 + 다중 무결성 검증):**
  - `sync-puzzles.mjs`: 보드 16단어·그룹·미니게임 정답/힌트 기반 결정적 `revision` 해시(`rev_xxxxxxxx`)를 각 퍼즐에 자동 부여
  - `app.js`: `loadDaily()`에서 ① `revision` 불일치 ② 16단어 집합 불일치 ③ 그룹 인덱스·가로세로 ID 범위 이상 시 구 캐시를 자동 폐기·초기화 (`resetStaleCache`)
- **퍼즐 업데이트 후 예전 단어가 남던 `localStorage` 캐시 버그 수정 (`app.js`):**
  - `loadDaily()`가 저장된 `final.wordOrder` 길이(`16`)만 검사하던 문제를 수정해, 현재 퍼즐의 16단어 집합과 다르면 구 캐시를 자동 폐기하고 최신 단어로 초기화하도록 개선
- **납득감 원칙 적용 (`spec.md`, `.agents/rules/project-rules.md`, `groups-pool.json`):**
  - `moss_04`(백화점): 지역 한정 `대구` → **`갤러리아`** 교체
  - `surf_01`(천만 영화): 일부 차용(`직업`, `시장`, `택시`) → 단일 명사 제목 전체(**`괴물`, `명량`, `베테랑`, `암살`**)로 교체 + `신세계` 충돌 차단
  - `surf_07`(유명 드라마): 일부 차용(`겨울`, `태양`) → 단일 명사 제목 전체(**`도깨비`, `시그널`, `미생`, `무빙`**)로 교체
  - 전체 파이프라인(`build-word-labels.mjs` → `generate-puzzles.mjs` → `sync-puzzles.mjs`) 재실행 및 `육개장`, `갤러리아`, `화면` 힌트 보강
- **클리어/종료 후 별점·한줄평 설문란 추가 (`#survey-box`):**
  - 별점(1~5점), 빠른 태그 6종(`재밌었어요`, `적당한 난이도`, `너무 어려워요`, `억지·납득 어려움`, `중복 정답 느낌`, `미니게임 굿`), 한줄평 입력란 추가 (`index.html`, `style.css`, `app.js`)
  - 서버 없이 `localStorage`(`kr_layers_survey_v1`) 자동 저장 + **`피드백 저장 및 복사`** 버튼으로 클립보드 공유
- **단어 단위 다중 분류 역인덱스(`word-labels.json`) 도입 — 이중 라벨링 구조 완성:**
  - `build-word-labels.mjs` 추가: `groups-pool.json` 전체(403개 단어, 2개 이상 그룹 연관 40개 단어)를 스캔해 단어별 `groups`, `backupGroups`, `trueConflictGroups`, `decoyGroups`, `tags` 역인덱스 생성 (수동 `extraTags` 보존)
  - `generate-puzzles.mjs`가 `word-labels.json`의 `trueConflictGroups`도 함께 참조해 중복 정답 하드 리젝트
- **해금 타일 미니게임 흔적 비주얼 개편 (참고 이미지 스타일):**
  - 단순 `★` 표시를 제거하고 5종 미니게임별 전용 그래픽으로 교체 (`app.js`, `style.css`)
    - ① 자모 섞기: 양방향 화살표(`→ 단어 ←`) / ② 초성 퀴즈: 파란 글자 박스 / ③ 미니 가로세로: 세로 스텁 + 노란 가로줄 / ④ 공통 글자 추리: 초록 글자 박스 / ⑤ 단어 찾기: 대각선 계단식 배치
  - 선택 시(`is-selected`) 배경/글자/화살표/스텁 색상 깔끔하게 반전
- **재사용 그룹 `backupWords` 단어 샘플링 추가 (`generate-puzzles.mjs`):**
  - 같은 그룹이 재사용될 때 `trueConflictWords`·규칙 충돌 없는 안전한 비-해금 단어를 자동 교체 (예: `moss_04` `롯데→동아, 현대→한화`, `moss_02` `국민→신한, 기업→부산`, `surf_07` `겨울→미생, 태양→무빙`)
- **클리어/종료 결과 공유(`결과 복사`) + 오답 흔들림(`shakeX`) 애니메이션 추가:**
  - 보드 제출 기록(`final.guessHistory`)을 저장해 이모지 그리드(`🟨🟩🟦🟪`) + 오답 수 + `?puzzle=<id>` 링크로 클립보드 복사 (`index.html`, `app.js`, SNS 연동 불필요)
  - 오답 시 보드 격자에 `shakeX` 좌우 흔들림 애니메이션 적용 (`style.css`, `app.js`)
- **`surf_01`(영화 제목) `바람` 중복 정답 차단:** `surf_01.trueConflictWords`에 `바람` 추가 → 중복정답 탈락 `1,487` → **`1,596`조합**으로 강화, `gen_001`~`gen_010` 재생성 및 `minigame-templates.json` 보강(`토스`, `배민`, `네이버`, `직업`) — **10/10 가로세로 3글자 + 10/10 단어 찾기 3~4글자 달성**
- **모바일 일반 단어 선택 시 글자 안 보이는 버그 수정 (`style.css`):**
  - 원인: `.board-tile:hover:not(:disabled)` 명시도 `(0,3,0)`가 `.board-tile.is-selected` `(0,2,0)`보다 높아 모바일 터치의 sticky `:hover`에서 배경 `#0f172a` + 글자 `#0f172a`가 겹침 (해금 단어는 `.is-unlocked-accent.is-selected` `(0,3,0)`가 뒤쪽에 있어 정상 반전됨)
  - 수정: `:hover`에 `:not(.is-selected)` + `@media (hover: hover) and (pointer: fine)` 적용 및 `.board-tile.is-selected:hover:not(:disabled)` 추가
- **첫 접속 카드뉴스형 게임 방법 모달 추가 (`#onboarding-modal`):**
  - 4장 슬라이드 구성(환영·규칙 요약 → 미니게임 5종 안내 → 4단계 난이도·미끼 주의 → 퍼즐 선택 바 안내)
  - `localStorage` 키 `kr_layers_onboarding_seen_v1`로 최초 1회 자동 노출, 상단 **`?`** 버튼으로 언제든 재열람 가능
  - `건너뛰기`, `‹ 이전` / `다음 ›` / `시작하기`, 하단 점 인디케이터, 키보드(`←`/`→`/`Enter`/`Esc`) 지원
- **`void_09`(앞에 '개') `개강` 중복 정답 차단:** `void_09.trueConflictWords`에 `강`, `장`, `수`, `살`, `시`, `판` 추가 → 중복정답 탈락 1,357 → **1,487조합**으로 강화, `gen_002`는 `void_03`(앞에 '눈')으로 자동 교체 (`generate-puzzles.mjs`에서 희귀 음절 `롯데`를 `commonChar` 후순위 처리)
- **공통 글자 추리 황금 비율 적용 (2글자 3개 + 3글자 1개):**
  - 2글자 한자어만 4개(`□실`, `□장`, `발□`, `표□`)일 때의 복수 정답과, 4~5글자 단어(`□금영수증`)가 너무 쉬운 문제를 동시에 해결 (`□실`, `□장`, `표□`, `□관문`)
  - 규칙을 `spec.md`, `.agents/rules/project-rules.md`에 반영
- **공통 글자 추리 복수 정답 근본 해결 (2글자 한자어 → 3~4글자 구체어):**
  - `□실`, `□장`, `발□`, `표□`처럼 `현`/`정`/`상` 복수 정답이 발생하는 2글자 한자어 제시어를 **전부 3~4글자 구체어·고유어**(예: `□미경`, `□관문`, `□악기`, `□금영수증`)로 교체 (`minigame-templates.json`, `data.js`, `puzzle-archive.js`)
  - 규칙을 `spec.md`, `.agents/rules/project-rules.md`에 반영
- **공통 글자 추리 제시어 3개 → 4개 변경** (`sync-puzzles.mjs`, `data.js`, `puzzle-archive.js`, `spec.md`, `.agents/rules/project-rules.md`) — 3개일 때의 복수 정답 가능성 감소
- **그룹 풀 대규모 확장 (32개 → 48개, 티어별 12개):**
  - Amber 4종(`amber_09`~`amber_12`: 길거리 간식, 사물놀이 악기, 커피 메뉴, 여름 면·국물)
  - Moss 4종(`moss_09`~`moss_12`: 편의점 브랜드, 모바일 앱·플랫폼, 유명 해수욕장, 서울 고궁)
  - Surf 4종(`surf_09`~`surf_12`: `__기` 가전, `__실` 공간, `'풀다'` 대상, `'가'`로 시작하는 장소)
  - Void 4종(`void_09`~`void_12`: `개__` 단어, `__감` 단어, `ㅇ`받침 2글자, 첫·끝 글자 같은 3글자)
  - `void_10`에 `trueConflictWords`(`긴장`, `피로` 등) 추가해 `긴장감`/`피로감` 중복 정답 차단
- **퍼즐 간 다양성 제약 (`--maxOverlap=1`) 도입:**
  - `generate-puzzles.mjs`에서 이미 선택된 어떤 퍼즐과도 **겹치는 그룹 수가 1개 이하**가 되도록 강제 제한
  - `void_11`, `void_12` 규칙 기반 유일성 검증기 추가
  - 20,736조합 탐색 → 중복정답 1,357조합 자동 탈락 → **상위 10개 퍼즐 (`gen_001`~`gen_010`) + `classic_001` = 총 11개 플레이 가능**
  - 모든 생성 퍼즐 간 **최대 겹치는 그룹 수 = 1** (`Max group overlap: 1`)
  - **10/10 가로세로 3글자**, **9/10 단어 찾기 3~4글자**
- **신규 템플릿 추가:** `신세계`, `이마트`, `해운대`, `카카오`, `경복궁` 3글자 가로세로 5종 및 신규 힌트/제시어 보강
- **지침 문서 동기화:** `spec.md`, `.agents/rules/project-rules.md`, `handoff.md` 최신화

## [수정한 파일]
- `kr-hiddenlayer-web/groups-pool.json`: 32개 → 48개 그룹 확장 및 `void_10` 충돌 라벨 추가
- `kr-hiddenlayer-web/generate-puzzles.mjs`: `--maxOverlap` 제약 및 `void_11`/`void_12` 규칙 검증 추가
- `kr-hiddenlayer-web/generated-puzzles.json`: 다양성 보장 상위 10개 퍼즐 재생성
- `kr-hiddenlayer-web/minigame-templates.json`: 신규 가로세로 5종 및 힌트·제시어 추가
- `kr-hiddenlayer-web/puzzle-archive.js`: 10개 생성 퍼즐 동기화
- `kr-hiddenlayer-web/spec.md`, `.agents/rules/project-rules.md`, `handoff.md`: 다양성 규칙 반영

## [테스트 확인 사항]
- `node kr-hiddenlayer-web/sync-puzzles.mjs`: 10개 퍼즐 경고 없이 변환·검증 통과
- 중복 그룹 검사: `Total playable: 11 | Max group overlap between any 2 gen puzzles: 1`

## [다음 추천 작업]
- 각 그룹의 `backupWords`를 확장(6~8개 단어)하고 `generate-puzzles.mjs`에서 재사용 시 **서로 다른 4단어 조합(예: 6개 중 4개 = 15조합)**을 뽑도록 조합 샘플링 추가
- 단어 찾기(`wordSearch`) 마우스/터치 드래그 연속 선택 지원 추가
- 클리어 결과 공유(이모지 그리드 복사) 버튼 추가
