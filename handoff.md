# Handoff 메모장 (V9)

- **GitHub 저장소:** `https://github.com/geosohn-debug/layers` (`main` 브랜치, 루트에 `kr-hiddenlayer-web/` 파일 배치)

## [완료한 작업]
- **규칙 및 알고리즘 지침 문서화 완료:**
  - `spec.md`를 V2로 전면 갱신 (5종 미니게임, `trueConflictWords` 중복 정답 차단, 3글자 이상 우선 정렬, 힌트 원칙, 직선 5×5 단어 찾기, Enter로 닫기 등)
  - `.agents/rules/project-rules.md`에 핵심 불변 규칙 및 **"새 규칙/알고리즘 추가 시 문서(.md) 동시 갱신 의무"** 명시
- **직전 구현 완료 내용 요약:**
  - `gen_001`~`gen_010` + `classic_001` 총 11개 퍼즐 연동 및 메인 화면 퍼즐 선택 바 노출
  - `surf_07` `오징어` → `시그널` 교체 및 `trueConflictWords` 기반 중복정답 343조합 자동 탈락
  - `① 자모 섞기`: 1문제 집중, 고난도 자모 우선, `의미 힌트 보기` 토글
  - `② 초성 퀴즈`: 1문제, 의미 힌트
  - `③ 미니 가로세로`: 3글자 이상 우선, 세로 완료 시 가로 자동 해금
  - `④ 공통 글자 추리`: 제시어 3개, 정답/역순 단어 노출 자동 필터링
  - `⑤ 단어 찾기`: 5×5 직선(꺾기 금지) 한 줄 배치·검증, 3글자 이상 우선, 첫 글자 힌트 삭제 및 `의미 힌트 보기` 토글
  - 해금 후 `Enter`로 모달 닫기, `kr_layers_daily_v4_` 저장 키 분리

## [수정한 파일]
- `kr-hiddenlayer-web/spec.md`: V2 기획 명세 전면 업데이트
- `kr-hiddenlayer-web/.agents/rules/project-rules.md`: 핵심 불변 규칙 및 문서 동기화 의무 추가
- `kr-hiddenlayer-web/handoff.md`: V9 상태 기록

## [테스트 확인 사항]
- 모든 규칙 문서가 현재 코드(`generate-puzzles.mjs`, `sync-puzzles.mjs`, `minigame-templates.json`, `app.js`, `index.html`, `style.css`, `data.js`)와 일치하는지 대조 확인
- 코드 변경 없음 (기존 V8·힌트/정렬 커밋 검증 완료 상태 유지)

## [다음 추천 작업]
- `generate-puzzles.mjs` 자체에도 쌍자음/복합모음 가중치 및 3글자 이상 우선 배정을 반영해 향후 새 퍼즐 생성 시에도 자동으로 고난도 구성이 되도록 개선
- 단어 찾기(`wordSearch`) 마우스/터치 드래그 연속 선택 지원 추가
- 클리어 결과 공유(이모지 그리드 복사) 버튼 추가
