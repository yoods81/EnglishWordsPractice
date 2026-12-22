# NAPLAN Prep — Phase 9 문제 작성 가이드 (에이전트용)

Koala Study Mate의 NAPLAN 스타일 연습 문제를 **짧은 형식(.mjs)**으로 쓴다. 빌더 `node scripts/naplan/build.mjs <bank>`가 JSON을 만든다. 손으로 `worker/naplan/items/*.json`을 고치지 않는다.

## 꼭 지킬 것
- **모두 직접 새로 쓴다.** NAPLAN·ACARA·교과서·시판 문제집의 문제나 지문을 복사하거나 살짝 바꿔 쓰지 않는다. 형식·난이도·주제만 닮게.
- **호주 영어 철자**(colour, centre, metre, litre, favourite, organise, practise(동사)/practice(명사), Mum, maths). 미국식은 테스트가 잡는다.
- 호주 맥락: 달러·센트, 미터법, 호주 지명·동물·학교생활(recess, canteen, assembly, excursion), 남반구 계절.
- 어린이 대상: 폭력·공포·도박·술·위험한 행동 없음. 실존 인물·브랜드 없음.
- 공식 성취 수준 이름(Exceeding, Strong …) 금지.
- 정답이 하나뿐이고, 오답 보기는 **실제로 학생이 하는 실수**에서 나온 것이어야 한다(why에 그 실수를 적음).
- 보기 사이에 "모두 맞음/모두 틀림" 같은 보기 없음.

## 한 문제 (짧은 형식)
```js
{ n: 1, lv: "f",                      // n = 이 은행에서 주제(strand)마다 겹치지 않는 번호, lv = f(foundation) / y(yearlevel) / a(advanced)
  strand: "inference",                // 파일 이름이 주제가 아닐 때(읽기, Test B 파일) 꼭 씀
  obj: "학습 목표 한 문장 (영어)",
  stem: "문제 (영어). **굵게**, __밑줄__ 가능. 줄바꿈 \n",
  // 아래 답 형식 중 하나
  mc: ["보기1", "보기2", "보기3", "보기4"], ans: "a",              // 객관식 4개(정답 위치는 빌더가 고르게 섞음; 숫자 보기는 오름차순 정렬)
  short: ["42", "forty-two"],                                      // 단답: 받아 줄 답 모두
  multi: ["보기1", "보기2", "보기3", "보기4", "보기5"], ans: ["a", "d"], // 여러 개 고르기: 2개 이상, 전부는 아님 (화면이 "Choose 2 answers."를 붙이므로 stem엔 **two** 정도만)
  order: ["첫째", "둘째", "셋째", "넷째"],                           // 순서 맞추기(drag): 맞는 순서대로 3~6개 — 빌더가 섞어서 보여 줌
  hot: "The dog runned to the park.", ans: "runned",                // 틀린 단어 누르기(hotspot): 띄어쓰기로 나눈 낱말 중 하나 (같은 낱말이 두 번이면 ansAt: 3)
  why: { b: "이 보기를 고른 학생이 한 실수", ... },                   // mc/multi: 오답 보기마다 / short: 흔한 오답 값마다 / order: { "*": "일반 설명" } / hot: { "*": "...", "낱말": "..." }
  hints: ["힌트1", "힌트2"],                                        // 1~3개, 답을 바로 말하지 않게 점점 구체적으로
  u: "Understand 단계", s: "Solve 단계", c: "Check 단계 (✓로 끝내면 좋음)",
  uf: 그림, sf: 그림, cf: 그림,                                       // 선택: 해설 그림 (_f.mjs 도우미)
  fig: 그림, alt: "그림 설명(화면 읽기용, 답을 말하지 않게)",          // 문제 그림이 있으면 alt 필수
  compute: ["7000 - 2450", "4550"],                                  // 수리력: 정답을 계산식으로 검사(가능하면 꼭)
  form: "A",                                                         // 시험지 문제면 "A" / "B" (없으면 연습 문제)
  calc: true,                                                        // 7·9학년 수리력 시험지: 계산기 파트 문제면 true, 비계산기면 생략
}
```
- 그림 도우미는 `scripts/naplan/src/_f.mjs`(numberLine `nl`, `table`, `graph`, `grid`, `shapes`, `ruler`, `jug`, `clock`, `cash`, `frBar`, `bars`, `arr`, `fix`, `wrong`, `clue`, `syl`, `punc`, `pos` …). 기존 파일(`scripts/naplan/src/numeracy-y5/*.mjs`, `conventions-y5/*.mjs`)을 먼저 몇 개 읽고 같은 스타일로 쓴다.
- 파일: `scripts/naplan/src/<영역>-y<학년>/NN-<주제>.mjs`, `export default [ ...문제 ]`, 선택 `export const examples = [ { lv, title, stem, answer, steps: [["u", "..."], ["s", "...", 그림?], ["c", "..."]], strand? } ]`(주제·레벨마다 풀이 예시 하나, yearlevel 하나면 충분).

## 읽기(Reading) — 지문 공유
```js
const P1 = { id: "y3-bush-bandicoot", title: "The Bandicoot Next Door", kind: "narrative", level: "f", text: `문단1\n\n문단2 ...` };
export default [
  { n: 11, strand: "detail", lv: "f", passage: P1, obj: "...", stem: "...", mc: [...], ans: "b", why: {...}, hints: [...], u, s, c },
  ...
];
```
- 파일 하나 = 지문 하나: `scripts/naplan/src/reading-y3/03-bandicoot.mjs`. 번호 n은 **지문번호×10 + 1..9**(파일 03 → 31, 32 …), 주제가 달라도 겹치지 않게.
- 주제(strand): `main-idea`, `detail`, `inference`, `purpose`, `vocab`, `structure`. 지문마다 4~6문제, 여러 주제를 섞는다.
- 지문 종류(kind): narrative(이야기), informative(설명문), persuasive(주장글), procedure(방법), recount(겪은 일), poem(직접 쓴 짧은 시), letter/email, ad/poster. 학년별 길이: Y3 120~220 낱말, Y5 200~350, Y7 300~500, Y9 400~650. 학년이 오를수록 어휘·문장·추론이 어렵게.
- 지문의 레벨: 지문 하나 안의 문제는 lv를 섞어도 되지만, 쉬운 지문은 f·y 중심, 어려운 지문은 y·a 중심.
- **연습 지문은 `level`(f/y/a) 필수 (2026-12-22):** 읽기 연습은 지문 단위로 난이도를 고르고, 한 판 = 지문 2개 × 앞에서부터 5문제(쓴 순서). 그래서 연습 지문은 **5문제**로 쓰고(더 쓰면 6번째부터는 같은 날 다음 판으로 밀림), 지문 `level`은 문제 lv 중 가장 많은 것으로 정한다. `level`은 내용 해시에서 빠져서 바꿔도 승인이 유지된다. 시험지 지문은 level이 필요 없다(검사 N: validate.js).
- 해설은 **지문의 어느 문장이 근거인지**를 꼭 짚는다("Paragraph 2 says …").
- 시험지 지문은 그 파일의 모든 문제에 `form: "A"`.

## 7·9학년 수리력
- 주제: 기존 11개(placevalue, addition, multiplication, fractions, money, time, measurement, shape, location, data, patterns) + `integers`(정수·거듭제곱·제곱근), `percentages`(분수·소수·백분율·비율), `algebra`(식·방정식·대입). 학년 수준: 호주 교육과정 v9 Year 7·9.
- 시험지는 비계산기 파트(calc 없음)를 먼저 치고 잠김, 그다음 계산기 파트(`calc: true`). 비계산기 문제는 암산·간단한 필산으로 풀 수 있게, 계산기 문제는 계산기가 있어야 편한 수.

- 그림(Phase 9 추가): `plane({ xmin, xmax, ymin, ymax, points: [{x, y, label}], lines: [[x1,y1,x2,y2]], polygon: [[x,y],…] })` 좌표평면, `boxplot(from, to, tick, [{ label, min, q1, med, q3, max }])` 상자 그림, `sides("right-triangle"|"triangle"|"rectangle", ["6 cm", "?", "8 cm"], angles?)` 변 길이 표시 도형.
- 음수 답: 7·9학년 수리력 단답 칸 옆에 **± 단추**가 있어 휴대폰에서도 음수를 쓸 수 있다(−, – 도 채점에서 - 로 침). 음수 답 단답 문제도 괜찮다.

## 7·9학년 언어 규칙
- 주제: spelling, punctuation, grammar, wordclass, sentence. 시험지 파트: 철자(spelling, 먼저 치고 잠김) → 문법·문장 부호.
- 철자는 **교정형**(밑줄 낱말 고쳐 쓰기 `short`, 틀린 낱말 고르기 `mc`, 틀린 낱말 누르기 `hot`) 위주. 듣고 쓰기(`audio`)는 mp3가 따로 필요하므로 쓰지 않는다.

## 새 유형 쓰임새 (각 은행에서 1~2할 정도)
- `multi`: "Which two sentences …?", 지문에서 사실 두 개 고르기, 성질을 가진 도형 두 개 고르기.
- `order`: 이야기 사건 순서, 방법 글 단계 순서, 수 크기 순서, 문장을 문단으로 배열.
- `hot`: 틀린 낱말/문장 부호가 필요한 낱말 누르기, 문장에서 동사·명사 누르기. 낱말에 붙은 따옴표·문장 부호도 함께 보이므로, 되도록 따옴표 없는 문장을 쓴다.

## 끝내기
1. `node scripts/naplan/build.mjs <bank>` (예: `reading-y3`)가 오류 없이 끝나야 한다.
2. `node --test tests/naplan-items.test.mjs`가 통과해야 한다(US 철자, 보기, compute, 정답 위치 등 검사).
3. 보고: 만든 문제 수(연습 f/y/a, 시험지), 주제별 개수, 새 유형 수, 확실하지 않은 문제(id + 이유).
