# 홍보 영상 로드맵 (요약)

전체 문서(공유용, 계속 갱신): https://claude.ai/artifact/G9he1L7NpJZoyYT9wbcPxT
게시글 문구: `docs/promo-posts.md`

- 소스: `promo/` (브랜치 `claude/au-year4-english-vocab-app-6nw6iz`), 출처는 `promo/CREDITS.md`
- 진행 (2026-12-22): 30초판 민트 띠·빨간 안내 수정 완료, 체험 홍보판(방학 30초·혜택 15초)과 게시글 문구 완료 → 다음은 실제 사이트 점검(1-4)과 업로드(1-5)
- 2-1·2-2 완료 (2026-12-23): 스킬 `.claude/skills/promo-video`(대본 표 → 녹화·음성·렌더·검사·확인 캡처, 공통 규칙 포함), 대본 표 `promo/storyboards/trial30.md`·`trial15.md`·`trial6.md`. 4:5·16:9와 6초 범퍼는 `node .claude/skills/promo-video/scripts/make.mjs trial30,trial15,trial6 --formats 4x5,16x9`로 다시 만든다. 새 영상은 대본 표를 추가해서 만든다(9:16 체험판도 이제 표에서 나온다)
- 1-5 업로드 예약 (2026-12-23, Buffer 'My organization', 시드니 시간): 방학 30초 12/27(일) 19:30, 혜택 15초 12/30(수) 19:30 — 틱톡(koalastudymate)·유튜브 쇼츠(Leon Yoo, 아동용 아님)·스레드(yoods81), 모두 6개. 인스타그램은 Buffer 채널 3개 한도 때문에 연결하지 않음. 계정 시간대는 퍼스라 예약할 때 시드니 오프셋(여름 +11:00)을 붙인다
- 2-4 Back to school판 완료 (2026-12-26): 대본 표 `promo/storyboards/bts30.md`·`bts15.md`, 6개(30초·15초 × 9:16·4:5·16:9). 새 카드 `school`·`term1`, 새 음성 bts1·bts2·bts3·bts5. 대본과 다른 점: 퀴즈 결과 화면은 "+50 Coins"가 크게 나와 연속 정답 장면으로 바꿈, 플래시카드는 코인 안내를 뺀 새 녹화 `flash2`, NAPLAN 장면은 음성 길이(4.9초)에 맞춰 21초에 시작
- 남은 할 일: 12/27 전에 두 영상 소리를 휴대폰으로 듣기, 예전 스레드 글(12/1) 코인 문구 지우기(사용자), 게시 뒤 결과 확인, Back to school판 확인·예약(1월 중순), 6초 범퍼·기본 30초 전용 게시글 문구
- 순서: 1단계(12/22–12/28) 체험 홍보판 + 30초판 마무리 → 2단계 `promo-video` 스킬·비율 변형·Back to school → 3단계 기능 시리즈·도입부 A/B → 4단계 한국어판·UTM
- 담당: 대본·문구는 Claude 채팅, 녹화·렌더는 Claude Code 클라우드 세션, 실제 사이트 점검은 koala-site-check, 업로드·최종 승인은 사용자
- 꼭 지킬 것: 홍보 문구·내레이션·게시글에 coin/coins 금지(2026-12-23, 대신 NAPLAN-style practice·방 꾸미기), 앱 화면 자르지 않기, 자막이 버튼·입력칸·뜻풀이를 가리지 않기, 누를 때마다 커서 링, 실제 아이 등장 금지, 자동 결제 문구 금지, 음악 CC BY 출처 표기, 로컬 DB에서만 녹화
