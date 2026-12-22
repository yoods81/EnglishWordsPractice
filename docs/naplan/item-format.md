# NAPLAN Prep — 문제 JSON 형식 (Phase 0 초안)

계획서 V2 "문제 항목" 표를 실제 JSON 모양으로 옮긴 것이다. Phase 1에서 이 형식을 검사하는 테스트(`npm test`)를 만든다.
샘플 10문제: `docs/naplan/samples-y3.json`, 그림 시안: `docs/naplan/phase0-preview.html`.

## 파일 위치 (Phase 1부터)

| 파일 | 내용 |
| --- | --- |
| `worker/naplan/items/<domain>-y<year>.json` | 문제 배열 (`numeracy-y3.json`, `conventions-y3.json` …) |
| `worker/naplan/forms/<year>-<domain>-<form>.json` | 시험지: 문제 id 목록 + 버전 |
| `worker/naplan/rules-2026.json` | 시간·잠금·도구·오디오 규칙 |
| `worker/naplan/examples/<domain>-y<year>.json` | 세부 주제·난이도별 예제 |

`public/`에는 어떤 문제·정답 파일도 두지 않는다.

## 한 문제의 모양

```json
{
  "id": "num-y3-add-001",
  "version": 1,
  "status": "draft",
  "year": 3,
  "domain": "numeracy",
  "strand": "addition",
  "learningObjective": "Add two 2-digit numbers by bridging to the next ten.",
  "level": "yearlevel",
  "type": "short",
  "stem": "Mia has 38 stickers. Her friend gives her 25 more. How many stickers does Mia have now?",
  "figure": null,
  "options": null,
  "answer": { "accept": ["63"] },
  "hints": ["…", "…"],
  "explain": { "steps": [
    { "phase": "understand", "text": "…", "figure": null },
    { "phase": "solve", "text": "…", "figure": { "kind": "numberLine", "props": { } } },
    { "phase": "check", "text": "…", "figure": null }
  ] },
  "distractorAnalysis": { "53": "Forgot to carry the ten." },
  "accessibility": { "figureAlt": null, "audio": false },
  "testEligibility": "practice",
  "calculator": null,
  "curriculumCode": null,
  "difficultyScore": null,
  "estimatedTime": null
}
```

## 항목 규칙

| 항목 | 필수 | 값 |
| --- | --- | --- |
| `id` | 필수 | `<영역약자>-y<학년>-<주제약자>-<3자리>`. 영역약자 `num` / `col`(Conventions of Language) / `rd`(Reading). 바꾸지 않는다 |
| `version` | 필수 | 1부터. 문제 글·보기·정답·해설을 고치면 +1 (시험 기록은 이 번호를 같이 저장) |
| `status` | 필수 | `draft` → `reviewed` → `approved` → `retired`. 학생에게는 `approved`만 |
| `year` | 필수 | 3 / 5 / 7 / 9 |
| `domain` | 필수 | `numeracy` / `conventions` / `reading` |
| `strand` | 필수 | 세부 주제 id. 목록은 아래 표 |
| `learningObjective` | 필수 | 영어 한 줄 |
| `level` | 필수 | `foundation` / `yearlevel` / `advanced` |
| `type` | 필수 | `mc` · `short` (MVP) / `multi` · `drag` · `hotspot` (Phase 9) |
| `stem` | 필수 | 문제 글. 강조는 `**굵게**`, 밑줄은 `__밑줄__`만 허용 |
| `figure` | 필수(없으면 null) | `{ "kind": 그림부품, "props": {…} }` — 문제 그림 |
| `options` | mc·multi 필수 | `[{ "id": "a", "text": "…" }]` 2~5개, 텍스트 중복 금지 |
| `answer` | 필수 | mc: `"c"` / multi: `["a","c"]` / short: `{ "accept": ["63"], "caseSensitive": false }` — **API가 절대 보내지 않음** |
| `hints` | 필수 | 1~3개. 순서: 단서 → 개념·전략 → 풀이 첫 단계 |
| `explain.steps` | 필수 | `phase`가 `understand` → `solve` → `check` 순서로 최소 한 번씩 |
| `distractorAnalysis` | 필수 | mc: 오답 보기 id마다 한 줄 / short: 흔한 오답 값마다 한 줄(1개 이상) |
| `accessibility` | 필수 | `figureAlt`(그림이 있으면 필수), `audio`(시험 중 소리 허용 여부) |
| `testEligibility` | 필수 | `"practice"` 또는 `"form:y3-numeracy-A"` 처럼 시험지 하나. 시험지 문제는 Practice에 안 나옴 |
| `calculator` | 해당 시 | Year 7·9 수리력만: `true`(계산기 파트) / `false` |
| `curriculumCode` | 선택 | 확인된 코드만, 아니면 null |
| `difficultyScore`, `estimatedTime` | 선택 | 처음엔 null, 풀이 기록이 쌓이면 보정 |
| `ko` | Phase 8 | `{ "hints": [...], "explain": [...], "distractorAnalysis": {...} }` |
| `review` | 자동 | 검사·검토 기록: `{ "autoCheck": "날짜", "reviewer": "날짜·메모", "approvedBy": "날짜" }` |

## 그림 부품 (`figure.kind`)

Phase 3에서 만드는 1차분 7종 + 샘플에서 쓴 것.

| kind | props | 쓰임 |
| --- | --- | --- |
| `numberLine` | `from, to, tick, jumps:[{from,to,label}]` | 더하기·빼기·반올림 |
| `placeValue` | `hundreds, tens, ones, highlight` | 자릿값, 받아올림 |
| `barModel` | `rows:[{name?, parts:[{value, label?, unknown?}]}], total?` (줄마다 같은 비율, `unknown`은 "?" 점선 칸, `total`은 첫 줄 위 묶음 표시) | 문장제·비교 |
| `fraction` | `shape:"bar"|"circle", parts, shaded, compare?` | 분수 |
| `clock` | `from:"2:30", to:"4:15", steps:[…]` | 걸린 시간 |
| `coins` | `items:[cents…], target` | 호주 달러 거스름돈 (Phase 3 2차분) |
| `sentence` | `text, marks:[{word, type:"wrong"|"fix"|"insert"|"clue", value}]` | 틀린 부분 강조·구두점 끼우기 |
| `punctuation` | `before, after` (고친 뒤 문장에서 더해지거나 바뀐 글자를 초록으로 자동 표시) | 문장 부호·대문자 |
| `posColour` | `words:[{w, pos}]` | 품사 색칠 |
| `syllables` | `word, parts:[…], rule` | 철자 나누기 |

## 예제 (Phase 3) — `worker/naplan/examples/<domain>-y<year>.json`

세부 주제마다 처음 한 번, 문제 앞에 "풀이가 다 나온 예제"를 보여 준다. 같은 난이도가 없으면 가장 가까운 난이도를 쓴다. 학생에게는 `status: approved`만 나온다(관리자 승인 화면은 Phase 4).

```json
{ "id": "ex-num-y3-addition-yearlevel", "version": 1, "status": "draft", "year": 3, "domain": "numeracy",
  "strand": "addition", "level": "yearlevel", "title": "Adding by jumping to the next ten",
  "stem": "Leo has 47 marbles…", "figure": null, "answerText": "73 marbles",
  "steps": [ { "phase": "understand", "text": "…", "figure": null }, { "phase": "solve", "text": "…", "figure": { "kind": "numberLine", "props": {} } } ] }
```

검사(`npm test` N7): id 모양 `ex-<num|col|rd>-y<학년>-…`, 단계 2~5개, 그림 종류, 미국식 철자 없음, 파일이 bank.js에 모두 들어 있음.

## 세부 주제 (MVP, Year 3·5)

| domain | strand id | 이름 |
| --- | --- | --- |
| numeracy | `placevalue` | Place value |
| numeracy | `addition` | Addition & subtraction |
| numeracy | `multiplication` | Multiplication & division |
| numeracy | `fractions` | Fractions |
| numeracy | `money` | Money |
| numeracy | `time` | Time |
| numeracy | `measurement` | Length, mass, capacity |
| numeracy | `shape` | Shape, area & perimeter |
| numeracy | `location` | Location & transformation |
| numeracy | `data` | Data & chance |
| numeracy | `patterns` | Patterns & algebra |
| conventions | `spelling` | Spelling |
| conventions | `punctuation` | Punctuation |
| conventions | `grammar` | Grammar (verbs, tense, agreement) |
| conventions | `wordclass` | Word classes |
| conventions | `sentence` | Sentence structure & connectives |

## 자동 검사 목록 (Phase 1 테스트)

1. 필수 항목·값 범위, `id` 형식, 중복 id
2. mc: 정답 id가 보기 안에 있음, 보기 텍스트 중복 없음, 모든 오답 보기에 `distractorAnalysis`
3. short: `accept` 1개 이상, 흔한 오답 1개 이상이 정답 목록과 겹치지 않음
4. 힌트 1~3개, 해설 3단계 모두 있음, 그림이 있으면 `figureAlt`
5. 수리력: `check.compute`(선택 필드, 예 `"38+25"`)가 있으면 계산해서 정답과 같은지
6. 철자: Australian spelling 단어장(colour, favourite …)과 미국식 철자 검사
7. `testEligibility`가 시험지 파일과 서로 맞음
8. 공개 응답·`public/` 전체에서 정답 문자열 검색 0건
