# Project Rules (kr-hiddenlayer-web)
1. 기술 스택: 별도 서버, npm, 빌드 도구 없이 브라우저에서 바로 열리는 순수 HTML, CSS, Vanilla JS (`index.html`, `style.css`, `app.js`, `data.js`)만 사용한다.
2. 언어 및 데이터: 모든 UI와 단어 데이터는 한국어로 작성한다.
3. 데이터 저장: `localStorage`에 일일 진행 상태, 연승(Streak), 클리어 기록을 저장한다.
4. 한글 처리: 유니코드 기반 초성 추출 및 자모 분리/조합 유틸 함수를 별도로 구현하고 `NFC` 정규화를 유지한다.
5. 완료 보고: 작업이 끝나면 반드시 `handoff.md`에 [완료한 작업], [수정한 파일], [테스트 확인 사항], [다음 추천 작업]을 최신 상태로 갱신한다.
