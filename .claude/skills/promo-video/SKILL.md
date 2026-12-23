---
name: promo-video
description: Koala Study Mate 홍보 영상(쇼츠·릴스·인스타 피드 4:5·유튜브 16:9·6초 범퍼)을 대본 표에서 mp4까지 만든다. 로컬 앱 화면 녹화(모의 API, 탭 위치 기록), 커서 링, 민트 띠 자막, ElevenLabs 내레이션, -14 LUFS 음량 맞추기, 길이·무음 검사, 확인 캡처까지 포함. 사용자가 홍보 영상·쇼츠·릴스·범퍼를 만들거나 고치거나, 비율을 바꾸거나, 대본 표(장면·시간·화면·내레이션·자막)를 주면 사용한다.
---

# 홍보 영상 만들기 (promo-video)

입력 = 대본 표 하나(`promo/storyboards/<이름>.md`) → 출력 = 비율별 mp4 + 확인 캡처 한 장(`promo/out/`, git에 안 올라감).
로드맵(원본 문서): https://claude.ai/artifact/G9he1L7NpJZoyYT9wbcPxT · 게시글 문구: `docs/promo-posts.md`

## 공통 규칙 (사용자가 정함 — 어기면 다시 작업)

✔ = 스크립트가 검사해서 멈춤. 나머지는 확인 캡처를 보고 직접 판단한다.

**영상**
- 앱 화면은 자르거나 확대하지 않고 전체가 보이게 한다. (배치 `promo/src/layout.ts`가 보장)
- 자막은 버튼·입력칸·단어 뜻풀이를 절대 가리지 않는다. ✔ (자막 자리는 항상 앱 화면 밖, 안 들어가면 렌더가 멈춤)
- 버튼을 누를 때마다 진한 커서 링(흰 테두리 + 진한 초록 외곽선)과 주황색 클릭 파동을 넣는다.
- 장면이 바뀌어도 앱 화면 속 숫자(코인·점수)가 서로 맞아야 한다.
- 그래픽(연필·물음표 등)이 단어를 0.5초 넘게 덮지 않는다.
- 엔드카드는 밝은 사이트 테마(흰색→연민트, 주황 알약 버튼).
- 소리는 끝나기 0.5~0.6초 전에 멈춘다. 음량은 -14 LUFS 안팎. ✔

**목소리·음악·저작권**
- 내레이션은 ElevenLabs "Koala - Aussie Mum". API 키는 클라우드 환경 비밀값에만 있다. 문서·채팅·코드에 적지 않는다.
- 음악은 Kevin MacLeod "Carefree" (CC BY 4.0). 게시글에 `Music: "Carefree" by Kevin MacLeod (incompetech.com), CC BY 4.0`를 꼭 넣으라고 결과 보고에 적는다.
- 다른 앱·게임·교과서·NAPLAN 지문을 베끼지 않는다.

**아이 대상 안전·문구**
- 실제 아이 얼굴·목소리·이름은 쓰지 않는다. 코알라와 앱 화면 위주.
- 도박·성인 연상 이모지(🎴 🎲 카드 등) 금지. ✔
- 자동 결제 문구("해지 안 하면 결제" 등) 금지. 체험은 "카드 없이 1개월 무료"로만 말한다. 마감은 "Start by 31 Jan"이고 "free until"이 아니다. ✔
- **홍보 문구·내레이션·게시글에 coin/coins(코인)를 쓰지 않는다** (2026-12-23 사용자: 아이 학습 앱인데 코인을 번다고 하면 부모가 거부감을 느낀다). ✔ 코인 비·코인 카운터·코인 소리 같은 강조 효과도 넣지 않고, 코인이 크게 나오는 화면(퀴즈 결과, NAPLAN 해설 아래 코인 줄)은 쓰지 않는다. 앱 화면 구석의 작은 숫자는 괜찮다. 대신 부모에게 끌리는 것: NAPLAN-style practice(Years 3, 5, 7, 9) → 코알라 방 꾸미기.
- 성적 보장 같은 사실과 다른 약속 금지. NAPLAN은 "NAPLAN-style practice"로만 쓰고, 게시글에 `Independent practice, not affiliated with ACARA.`를 넣는다.
- 유튜브 '아동용 콘텐츠' 여부는 올리는 사람이 정한다.

**테스트·배포**
- 녹화는 로컬 서버·로컬 DB에서만. 실제 사이트 DB·설정은 건드리지 않는다.
- 영상 작업만으로는 사이트를 배포하지 않는다.

**크레딧**
- 있는 녹화(`promo/public/clips30/`)와 음성을 먼저 재사용한다. 앱 화면이 바뀐 장면만 다시 녹화한다.
- ElevenLabs 음성은 대본이 확정된 뒤, 사용자가 허락했을 때 한 번만 만든다.

## 순서

준비(컨테이너마다 한 번): `npm ci --prefix promo`

```bash
S=.claude/skills/promo-video/scripts
node $S/voice.mjs trial30                              # 1. 음성이 있는지 확인 (무료)
node $S/voice.mjs trial30 --make                       #    없는 줄만 녹음 (크레딧 사용, 허락받은 뒤에만)
node $S/make.mjs trial30,trial15 --formats 4x5,16x9    # 2. 렌더 → 음량 → 검사 → 확인 캡처
node $S/make.mjs trial30 --formats 4x5 --check         #    이미 렌더한 파일의 검사·캡처만 다시
```

- 표가 아닌 옛 구성(기본 30초판)은 `make.mjs --comp Script30:KoalaStudyMate-30s`로 같은 음량·검사를 거친다.
- 음성에서 한 부분만 빼면 되는 경우, 새로 만들기 전에 기존 wav를 쉬는 자리에서 잘라 새 id로 저장하고 `lines.json`에 적는다(`tr5b`·`bf2a`·`bf2b`가 그 예).
- 비율: `9x16`(1080×1920, 기본) · `4x5`(1080×1350) · `16x9`(1920×1080).
- 음성이 아직 없으면 `--draft`: 길이를 글자 수로 어림잡고(숫자를 늘어놓으면 하나에 0.5초쯤 더 걸린다) 그 줄은 소리 없이 렌더한다(파일 이름에 `-draft`).
- 렌더는 6초판 30초, 15초판 1분 30초, 30초판 2분 30초쯤. 여러 편이면 백그라운드로 돌린다.
- 3단계: **확인 캡처를 Read로 직접 보고**, 애매한 시점은 `ffmpeg -ss <초> -i <mp4> -frames:v 1`로 크게 본다. 자막 줄바꿈, 커서 링 위치, 숫자를 확인한 뒤에 사용자에게 보낸다.

## 대본 표

```markdown
---
out: KoalaStudyMate-Trial-15s     ← 파일 이름
voice: trial                      ← 음성 폴더 promo/public/audio/<voice>/
---
| 장면 | 시간 | 화면 | 내레이션 | 자막 |
|---|---|---|---|---|
| 1 혜택 | 0–2 | card:offer | bf1 +0.13: Premium, free for a month. No card. | |
| 2 사진 | 2–5 | extract@0.85 x1.8 | bf2 +0.33: Snap their word list… | +0.13 *Snap* their word list |
| 3 연습 | 5–10 | quiz@2.27 for=2 taps<3.5 → naplan@4.4 x1.15 | | *NAPLAN-style* practice |
```

- **시간**: 초, 앞 장면 끝과 이어져야 한다.
- **화면**: `card:holiday|offer|end`(글이 카드에 있으므로 자막 칸은 비움) 또는 `녹화@시작초` + 옵션. 여러 컷은 `→`로 잇고 마지막 컷이 남은 시간을 채운다.
  `x1.8` 빠르기 · `for=1.9` 길이(초) · `hold` 멈춘 화면 · `taps=none` 커서 링 끔 · `taps<3.5` 녹화 3.5초 전 탭만
- **내레이션**: `id +늦춤초: 문장`. 한 장면에 여러 줄이면 `<br>`. 문장이 `lines.json`과 똑같을 때만 있는 음성을 다시 쓴다.
- **자막**: `*별표*`는 강조색, `+0.2`는 늦춤. 짧게 쓴다(세로·4:5는 한 줄).
- 채팅에서 받은 대본 표에 카드·녹화 이름이 없으면 위 형식으로 옮겨 적고, 문구는 바꾸지 않는다.
- 효과음은 `promo/public/clips30/sfx.json`이 녹화의 탭·표시 시점에 맞춰 저절로 넣는다.

## 화면 배치 (자막 빈자리 = 민트 띠)

앱 녹화(1080×1920)를 줄여 놓고 남는 민트 배경에 자막을 둔다. 자막은 그 칸에 맞을 때까지 저절로 작아지고, 읽을 수 있는 최소 크기에서도 안 맞으면 렌더가 멈춘다 → 자막을 줄인다.

| 비율 | 앱 화면 | 자막 |
|---|---|---|
| 9x16 | 88%, 아래 | 위 띠, 진한 초록 상자 |
| 4x5 | 61%, 아래 가운데 | 위 띠, 진한 초록 상자 |
| 16x9 | 53%, 오른쪽 | 왼쪽 큰 글씨 + 코알라 |

작은 화면에서는 커서 링을 키운다(`ring`). 새 카드는 `promo/src/cards.tsx`(세로·가로)와 `storyboard.mjs`의 `CARDS`에 함께 넣는다.

## 앱 화면 다시 녹화

```bash
bash .claude/skills/browser-test/setup.sh            # 로컬 DB·테스트 계정 (한 번)
npx wrangler dev --port 8787                         # 백그라운드로, 끝나면 이것만 끈다
node $S/record.mjs extract,flash,quiz,spell          # → promo/out/rec/*.mp4 + *.json(탭 위치·시점)
node $S/record.mjs wardrobe,house --install          # 확인한 뒤 clips30에 넣기
```

- 로컬 서버(127.0.0.1:8787)만 쓴다. 사진 읽기·사전 답은 `promo/scripts/v2/mocks.mjs`가 대신한다. 그 단어를 바꾸면 `DICT`의 뜻·예문도 직접 써 넣는다.
- 화면 구석의 코인 숫자는 장면끼리 맞춘다(체험판은 50). `house`가 숫자를 알려 준다. 옷 살 코인이 모자라면 `--coins <모자란 만큼>`만 더 준다. 이미 너무 많으면 로컬 테스트 계정의 코인을 줄인 뒤 다시 찍는다.
- `naplan`은 서버를 `--var NAPLAN_DEV_DRAFTS:on`으로 켜고 찍는다(로컬에는 승인 기록이 없음). 문제 하나를 풀어 해설까지 보여 주고, 해설 아래 코인 줄은 빼고 찍는다. 같은 날 다시 찍으려면 로컬 DB의 `naplan_answers`·`naplan_attempts`를 비운다(`--local`만).
- `flash`·`quiz`·`spell`은 `extract`가 넣은 단어를 쓴다.
- 새 장면은 `record.mjs`의 `SCENES`에 함수로 추가한다. 누르기는 꼭 `r.tap()`·`r.drag()`로 — 그래야 커서 링이 생긴다. 중요한 순간은 `r.mark("이름")`.
- `--install`은 그 녹화를 쓰는 **모든 영상**을 바꾼다. 새 녹화는 시점이 조금씩 다르므로 대본 표의 `@초`를 새 json의 시점에 맞춰 고치고, 옛 구성(`promo/src/script30.tsx`)도 확인한다.

## 끝낼 때

mp4와 확인 캡처를 대화에 첨부하고(mp4는 저장소에 없음) 소스만 커밋·push한다. 배포하지 않는다.
보고에는 영상별 길이·비율·음량, 새로 만든 음성 수, 음악 출처 줄, 확인하지 못한 것을 적는다.
