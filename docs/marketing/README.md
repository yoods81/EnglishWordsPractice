# 홍보 자료 (Koala Study Mate)

2026-12-01 작성, 앱 v301 기준.

## 완성본 — `out/`

| 파일 | 내용 |
|---|---|
| `Koala-Study-Mate-기능-매뉴얼.pdf / .docx` | 전체 기능 매뉴얼 (목차 36항목 + 부록, 항목마다 왜 필요한가·아이에게 주는 효과·사용 방법) |
| `Koala-Study-Mate-Brochure-EN.pdf / .docx` | 3단 접지 브로셔 영어판 (A4 가로 2면: 바깥 = 이렇게 해요·요금제/안전·표지, 안 = 단어·타이핑&구구단·보상) |
| `Koala-Study-Mate-브로셔-KO.pdf / .docx` | 같은 브로셔 한국어판 |
| `Koala-Study-Mate-영상-제작-플랜.pdf / .docx` | 숏폼 12편(EP0~EP11) 기획·스토리보드·제작 가이드·배포 일정·광고·측정·주의 사항 |
| `EP0-teaser-sample.mp4` | EP0 30초 러프 컷 샘플 (9:16, 1080×1920, 무음) |

`clips/` — 실제 앱 화면 녹화 클립(mp4)과 미리보기 GIF. `images/` — 문서에 쓴 스크린샷(로컬 테스트 계정)과 그림.

## 다시 만들기

원본은 `01-manual.md`, `03-video-plan.md`, `brochure.py`(브로셔 문구 영어·한국어). 고친 뒤:

```
python3 docs/marketing/build.py            # 전부
python3 docs/marketing/build.py manual     # manual | video | brochure
```

필요한 것: pandoc, python-docx, Chromium + `.claude/skills/browser-test`의 playwright-core. PDF는 HTML을 Chromium으로 인쇄(글꼴 `fonts/`), Word는 pandoc + `assets/reference.docx`(맑은 고딕).

가격은 문서에 숫자로 쓰지 않았다(Stripe에서 바뀔 수 있음 → /pricing 안내). 무료 체험 행사 날짜(2027-01-31까지)가 바뀌면 매뉴얼 34항·브로셔·영상 플랜 EP11을 함께 고친다.
