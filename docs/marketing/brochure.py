#!/usr/bin/env python3
"""Tri-fold brochure (A4 landscape, 2 sides x 3 panels) in English and Korean.

    python3 brochure.py html            -> 02-brochure-en.html, 02-brochure-ko.html
    python3 brochure.py docx en OUT.docx -> Word version (3 columns, same text)
"""
import sys, os

HERE = os.path.dirname(os.path.abspath(__file__))

T = {
 "en": {
  "lang": "en", "title": "Koala Study Mate brochure",
  "cover_kicker": "For Australian primary students · Years 3–6",
  "cover_h": "10 minutes a day.<br>Words that stick.",
  "cover_p": "Spelling, vocabulary, typing and times tables — practised as games, rewarded with a koala and a 3D town kids love to grow.",
  "cover_cta": "START FREE",
  "cover_cta_sub": "No card needed · koalastudymate.com",
  "trial": "🎁 Premium free for 1 month — no card. Offer ends 31 Jan 2027.",
  "trust": ["No ads", "No chat", "Parent email only"],
  "how_h": "How it works",
  "how": [
    ("Pick their year", "Years 3–4 or 5–6 (up to 10–12). Only words at their level."),
    ("Practise 10 minutes", "Today's Mission: 15 flashcards, 15 spelling words, 15 times-table facts."),
    ("Earn Koala Coins", "Coins come from right answers — not from tapping through."),
    ("Watch them grow", "Streaks, 28 badges and a weekly report for parents."),
  ],
  "how_note": "New words every time — nothing repeats on the same day.",
  "plans_h": "Plans for every family",
  "plans": [
    ("Visitor", "$0", "30 questions a day per mode · try Koala House on this device"),
    ("Free account", "$0", "100 a day per mode · unlimited flashcards & typing · coins, badges, 3D koala"),
    ("Premium", "Monthly / yearly", "Unlimited · own word lists from photos · full mistakes review · weekly email report · 4 child profiles · every device"),
  ],
  "plans_note": "Current prices: koalastudymate.com/pricing (AUD). Cancel anytime.",
  "safe_h": "Safe by design",
  "safe": ["Parent email and password only — no child's name", "No ads, no chat, no strangers", "Leaderboards show automatic nicknames", "Your words stay private to your account"],
  "scan": "Scan to try one question — no sign-up",
  "contact": "admin@koalastudymate.com",
  "disclaimer": "Practice tool. Not affiliated with NAPLAN or ACARA.",
  "p1_h": "Words", "p1_sub": "Vocabulary · Spelling · Flashcards",
  "p1": [
    ("💡 Quiz", "Read the meaning, pick the word. Hints cost a leaf — five right in a row wins one back."),
    ("✏️ Spelling", "Hear it, tap the letter tiles, win a star. Builds the sound–letter link."),
    ("🃏 Flashcards", "Look, flip, “I know this!” — then a quick quiz earns the coins."),
    ("🏫 Places", "19 places in town — school, library, bakery, café… 50 words each."),
    ("📷 Their own words", "Snap this week's spelling list or type a word — meaning and example fill in by themselves."),
  ],
  "p2_h": "Typing & Times Tables", "p2_sub": "Real skills, played as games",
  "p2a": "⌨️ Typing hub — 20 finger-placement lessons, falling words, sentences (see or listen), paragraphs in Aussie English, a daily challenge and nickname leaderboards. Accuracy counts.",
  "games": ["Balloon Pop", "Koala Calculator", "Wombat Whack", "Memory Match", "Koala Claw", "Koala Café"],
  "p2b": "🧮 Six times-table games for automatic recall — pick the tables, set the pace, earn a Master badge for each one.",
  "p3_h": "Rewards that motivate", "p3_sub": "Learn → earn → create",
  "p3": [
    ("🐨 3D Koala", "Spend coins on hats, outfits and shoes."),
    ("🏠 Koala House", "Start with one empty room, furnish it, decorate the garden."),
    ("🏘️ Koala Town", "Build a school, bakery or library — or learn its 50 words to build it."),
    ("📊 For parents", "Weekly report: days studied, questions, accuracy, streak, mistakes to review."),
  ],
 },
 "ko": {
  "lang": "ko", "title": "Koala Study Mate 브로셔",
  "cover_kicker": "호주 초등학생 Years 3–6을 위한 학습 앱",
  "cover_h": "하루 10분,<br>단어가 쏙쏙!",
  "cover_p": "영어 단어·스펠링·타이핑·구구단을 게임처럼 — 공부한 만큼 코알라와 3D 마을이 자라요.",
  "cover_cta": "START FREE",
  "cover_cta_sub": "카드 없이 무료 시작 · koalastudymate.com",
  "trial": "🎁 프리미엄 1개월 무료 — 카드 없음. 2027년 1월 31일까지.",
  "trust": ["광고 없음", "채팅 없음", "부모님 이메일만"],
  "how_h": "이렇게 해요",
  "how": [
    ("학년 고르기", "Years 3–4 또는 5–6(최대 10–12). 아이 레벨 단어만 나와요."),
    ("하루 10분 연습", "오늘의 미션: 플래시카드 15·스펠링 15·구구단 15문제."),
    ("코알라 코인 모으기", "화면을 넘기기만 해서는 안 되고, 맞힌 정답만큼 받아요."),
    ("성장 확인", "연속 학습일, 배지 28개, 부모님 주간 리포트."),
  ],
  "how_note": "같은 날 같은 단어는 다시 나오지 않아요 — 늘 새 단어!",
  "plans_h": "가정마다 맞는 요금제",
  "plans": [
    ("비회원", "0원", "모드별 하루 30문제 · 이 기기에서 코알라 하우스 체험"),
    ("무료 회원", "0원", "모드별 하루 100문제 · 플래시카드·타이핑 무제한 · 코인·배지·3D 코알라"),
    ("프리미엄", "월간 / 연간", "무제한 · 사진으로 내 단어장 · 전체 오답 복습 · 주간 이메일 리포트 · 자녀 4명 · 모든 기기"),
  ],
  "plans_note": "최신 가격: koalastudymate.com/pricing (호주 달러). 언제든 해지 가능.",
  "safe_h": "안심하고 쓰는 설계",
  "safe": ["부모님 이메일·비밀번호만 — 아이 이름 불필요", "광고·채팅·낯선 사람 없음", "순위표는 자동 별명만 표시", "추가한 단어는 내 계정에만"],
  "scan": "QR을 찍고 한 문제 풀어 보세요 — 가입 없이",
  "contact": "admin@koalastudymate.com",
  "disclaimer": "연습용 도구이며 NAPLAN·ACARA와 관련이 없습니다.",
  "p1_h": "단어 공부", "p1_sub": "어휘 · 스펠링 · 플래시카드",
  "p1": [
    ("💡 퀴즈", "뜻을 읽고 단어 고르기. 힌트는 잎 1장, 5연속 정답이면 돌려받아요."),
    ("✏️ 스펠링", "듣고, 글자 타일을 누르고, 별 받기. 소리와 철자가 연결돼요."),
    ("🃏 플래시카드", "보고 → 뒤집고 → “알아요!” 끝 퀴즈 정답으로 코인."),
    ("🏫 장소 단어", "학교·도서관·빵집·카페 등 마을 19곳, 곳마다 50단어."),
    ("📷 내 단어", "숙제 단어장을 찍거나 단어만 입력하면 뜻·예문이 자동으로."),
  ],
  "p2_h": "타이핑 & 구구단", "p2_sub": "진짜 실력을 게임으로",
  "p2a": "⌨️ 타이핑 — 손가락 자리 레슨 20개, 떨어지는 단어, 문장(보고/듣고 치기), 호주식 영어 문단, 오늘의 도전, 별명 순위표. 정확도가 중요해요.",
  "games": ["풍선 터뜨리기", "코알라 계산기", "웜뱃 두더지", "짝 맞추기", "인형 뽑기", "코알라 카페"],
  "p2b": "🧮 구구단 게임 6종으로 자동 암산 — 단 고르기, 속도 설정, 단마다 마스터 배지.",
  "p3_h": "동기를 키우는 보상", "p3_sub": "배우고 → 모으고 → 만들기",
  "p3": [
    ("🐨 3D 코알라", "코인으로 모자·옷·신발을 사서 입혀요."),
    ("🏠 코알라 하우스", "빈 방 하나에서 시작해 가구와 정원을 꾸며요."),
    ("🏘️ 코알라 마을", "학교·빵집·도서관 짓기 — 그곳 단어 50개를 익혀 짓기도!"),
    ("📊 부모님용", "주간 리포트: 공부한 날·문제 수·정확도·연속일·복습할 단어."),
  ],
 },
}

CSS = """
@import url(assets/fonts.css);
@page{size:A4 landscape;margin:0}
*{box-sizing:border-box}
html{-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{margin:0;font-family:"Nunito","Noto Sans KR",sans-serif;color:#1f2d2a;font-size:9.2pt;line-height:1.45;background:#fff}
.sheet{width:297mm;height:210mm;display:grid;grid-template-columns:repeat(3,99mm);break-after:page;overflow:hidden}
.panel{padding:11mm 9mm 9mm;position:relative;overflow:hidden}
.panel+.panel{border-left:1px dashed #cfe9df}
h2{font-family:"Fredoka","Jua",sans-serif;font-weight:700;color:#0b7a62;font-size:17pt;margin:0 0 1mm;line-height:1.15}
.sub{color:#5c6965;font-size:8.6pt;margin:0 0 4mm;font-weight:700;letter-spacing:.2px}
h3{font-family:"Fredoka","Jua",sans-serif;font-size:10.5pt;margin:0;color:#0f5b4a}
.mint{background:linear-gradient(170deg,#e9f8f2 0,#d3f5e9 100%)}
.deep{background:linear-gradient(165deg,#0b7a62 0,#22c9a3 100%);color:#fff}
.deep h2,.deep h3{color:#fff}
/* cover */
.cover{display:flex;flex-direction:column;align-items:center;text-align:center;background:radial-gradient(circle at 50% 42%,#fff 0,#e9f8f2 52%,#bdeedd 100%)}
.brand{display:flex;align-items:center;gap:3mm;font-family:"Fredoka";font-weight:700;font-size:13pt;color:#0b7a62}
.brand img{width:12mm;height:12mm}
.kicker{margin-top:5mm;font-size:8.4pt;color:#0b7a62;font-weight:800;text-transform:none}
.cover h1{font-family:"Fredoka","Jua",sans-serif;font-size:25pt;line-height:1.08;color:#123b33;margin:2mm 0 2mm}
.cover p.lead{font-size:9.4pt;color:#33514a;margin:0 2mm}
.cover .art{height:62mm;margin:3mm 0 1mm;filter:drop-shadow(0 3mm 3mm rgba(11,122,98,.18))}
.cta{display:inline-block;background:linear-gradient(#ffd66b,#ffb92e);color:#5a3a00;font-family:"Fredoka";font-weight:700;font-size:15pt;padding:2.4mm 11mm;border-radius:20mm;box-shadow:0 1.2mm 0 #d68f00;letter-spacing:.5px}
.cta-sub{font-size:8pt;color:#33514a;margin-top:2.5mm;font-weight:700}
.trial{margin-top:auto;background:#fff;border-radius:4mm;padding:2.2mm 3mm;font-size:8.2pt;font-weight:800;color:#a2431b;box-shadow:0 1mm 0 #f6d7c6}
.trust{display:flex;gap:2mm;justify-content:center;margin-top:3mm;font-size:7.6pt;font-weight:800;color:#0b7a62}
.trust span:before{content:"✓ "}
/* steps */
.steps{list-style:none;padding:0;margin:0;counter-reset:s}
.steps li{display:grid;grid-template-columns:9mm 1fr;gap:2.5mm;margin-bottom:3.4mm;counter-increment:s}
.steps li:before{content:counter(s);width:8mm;height:8mm;border-radius:50%;background:#fff;color:#0b7a62;font-family:"Fredoka";font-weight:700;font-size:12pt;display:flex;align-items:center;justify-content:center;box-shadow:0 .8mm 0 rgba(0,0,0,.15)}
.steps p{margin:.6mm 0 0;font-size:8.6pt;opacity:.95}
.note{background:rgba(255,255,255,.18);border-radius:3mm;padding:2.4mm 3mm;font-weight:800;font-size:8.6pt;margin-top:2mm}
.phone{display:block;margin:4mm auto 0;width:44mm;height:64mm;object-fit:cover;object-position:top;border-radius:5mm;box-shadow:0 1.5mm 0 rgba(0,0,0,.15),0 4mm 8mm rgba(0,0,0,.18)}
/* plans */
.plan{display:grid;grid-template-columns:1fr auto;column-gap:2mm;background:#fff;border-radius:3mm;padding:2.2mm 3mm;margin-bottom:2mm;box-shadow:0 .8mm 0 #cdeee2}
.plan b{font-family:"Fredoka","Jua";color:#0b7a62;font-size:10pt}
.plan i{font-style:normal;font-weight:800;color:#a2431b;font-size:8.6pt}
.plan span{grid-column:1/3;font-size:7.8pt;color:#33514a}
.plan.prem{background:linear-gradient(#fffaf0,#fff3d6);box-shadow:0 .8mm 0 #f3dca3}
.small{font-size:7.6pt;color:#5c6965}
.safe{list-style:none;padding:0;margin:1mm 0 0}
.safe li{padding-left:5mm;position:relative;margin:1mm 0;font-size:8.4pt}
.safe li:before{content:"🛡";position:absolute;left:0;font-size:7.5pt}
.qr{display:flex;gap:3mm;align-items:center;background:#fff;border-radius:3mm;padding:2.5mm;margin-top:3mm;box-shadow:0 .8mm 0 #cdeee2}
.qr img{width:22mm;height:22mm}
.qr div{font-size:8.4pt;font-weight:800;color:#0b7a62}
.qr small{display:block;font-weight:400;color:#5c6965;margin-top:1mm}
/* inside */
.feat{display:grid;grid-template-columns:1fr;margin-bottom:2.6mm}
.feat p{margin:.4mm 0 0;font-size:8.5pt}
.shots{display:flex;gap:2.5mm;justify-content:center;margin:2mm 0 3mm}
.shots img{width:27mm;border-radius:3mm;box-shadow:0 .8mm 0 #bfeedd,0 2mm 4mm rgba(11,122,98,.15)}
.games{display:grid;grid-template-columns:repeat(3,1fr);gap:1.6mm;margin:2.5mm 0}
.games span{background:#fff;border-radius:2.5mm;padding:1.6mm 1mm;text-align:center;font-weight:800;font-size:7.6pt;color:#0b7a62;box-shadow:0 .7mm 0 #cdeee2}
.tt{width:100%;border-radius:3mm;margin:1mm 0 2mm;box-shadow:0 .8mm 0 #bfeedd}
.house{display:flex;gap:2mm;margin:2mm 0 3mm}
.house img{width:calc(33.3% - 1.4mm);border-radius:3mm;background:#fff}
.koala-corner{position:absolute;right:-4mm;bottom:-6mm;width:30mm;opacity:.95}
"""


def esc(s):
    return s


def html(lang):
    t = T[lang]
    how = "".join(f"<li><div><h3>{h}</h3><p>{p}</p></div></li>" for h, p in t["how"])
    plans = "".join(
        f'<div class="plan{" prem" if i == 2 else ""}"><b>{n}</b><i>{pr}</i><span>{d}</span></div>'
        for i, (n, pr, d) in enumerate(t["plans"]))
    safe = "".join(f"<li>{s}</li>" for s in t["safe"])
    trust = "".join(f"<span>{s}</span>" for s in t["trust"])
    p1 = "".join(f'<div class="feat"><h3>{h}</h3><p>{p}</p></div>' for h, p in t["p1"])
    p3 = "".join(f'<div class="feat"><h3>{h}</h3><p>{p}</p></div>' for h, p in t["p3"])
    games = "".join(f"<span>{g}</span>" for g in t["games"])
    return f"""<!doctype html><html lang="{t['lang']}"><head><meta charset="utf-8"><title>{t['title']}</title>
<style>{CSS}</style></head><body>
<section class="sheet">
  <div class="panel deep">
    <h2>{t['how_h']}</h2><div class="sub" style="color:#e4fff6">Koala Study Mate</div>
    <ol class="steps">{how}</ol>
    <div class="note">✨ {t['how_note']}</div>
    <img class="phone" src="images/home.jpg" alt="">
  </div>
  <div class="panel mint">
    <h2>{t['plans_h']}</h2><div class="sub">koalastudymate.com/pricing</div>
    {plans}
    <div class="small">{t['plans_note']}</div>
    <h2 style="font-size:13pt;margin-top:4mm">{t['safe_h']}</h2>
    <ul class="safe">{safe}</ul>
    <div class="qr"><img src="images/qr.png" alt=""><div>{t['scan']}<small>{t['contact']}</small></div></div>
    <div class="small" style="margin-top:2.5mm">{t['disclaimer']}</div>
  </div>
  <div class="panel cover">
    <div class="brand"><img src="images/logo.png" alt="">Koala Study Mate</div>
    <div class="kicker">{t['cover_kicker']}</div>
    <h1>{t['cover_h']}</h1>
    <p class="lead">{t['cover_p']}</p>
    <img class="art" src="images/koala-teaser.png" alt="">
    <div class="cta">{t['cover_cta']}</div>
    <div class="cta-sub">{t['cover_cta_sub']}</div>
    <div class="trust">{trust}</div>
    <div class="trial">{t['trial']}</div>
  </div>
</section>
<section class="sheet">
  <div class="panel">
    <h2>{t['p1_h']}</h2><div class="sub">{t['p1_sub']}</div>
    <div class="shots"><img src="images/play_quiz.jpg" alt=""><img src="images/play_spelling.jpg" alt=""><img src="images/play_flash.jpg" alt=""></div>
    {p1}
  </div>
  <div class="panel mint">
    <h2>{t['p2_h']}</h2><div class="sub">{t['p2_sub']}</div>
    <p style="margin:0 0 2mm">{t['p2a']}</p>
    <img class="tt" src="images/tt-grid.jpg" alt="">
    <div class="games">{games}</div>
    <p style="margin:0">{t['p2b']}</p>
  </div>
  <div class="panel">
    <h2>{t['p3_h']}</h2><div class="sub">{t['p3_sub']}</div>
    <div class="house"><img src="images/house-house.jpg" alt=""><img src="images/house-living.jpg" alt=""><img src="images/house-village.jpg" alt=""></div>
    {p3}
    <div class="shots"><img src="images/koala.jpg" alt=""><img src="images/parent.jpg" alt=""><img src="images/badges.jpg" alt=""></div>
  </div>
</section>
</body></html>"""


def docx(lang, out):
    from docx import Document
    from docx.shared import Mm, Pt, RGBColor
    from docx.enum.section import WD_ORIENT
    from docx.enum.text import WD_BREAK, WD_ALIGN_PARAGRAPH
    from docx.oxml.ns import qn
    from docx.oxml import OxmlElement
    t = T[lang]
    D = Document()
    st = D.styles["Normal"]
    st.font.name = "Malgun Gothic"; st.font.size = Pt(9)
    st.element.rPr.rFonts.set(qn("w:eastAsia"), "Malgun Gothic")
    st.paragraph_format.space_after = Pt(3)
    s = D.sections[0]
    s.orientation = WD_ORIENT.LANDSCAPE
    s.page_width, s.page_height = Mm(297), Mm(210)
    s.left_margin = s.right_margin = Mm(10); s.top_margin = s.bottom_margin = Mm(10)
    cols = s._sectPr.xpath("./w:cols")
    c = cols[0] if cols else OxmlElement("w:cols")
    if not cols: s._sectPr.append(c)
    c.set(qn("w:num"), "3"); c.set(qn("w:space"), str(int(Mm(14).twips if hasattr(Mm(14), 'twips') else 794)))
    c.set(qn("w:sep"), "1")
    DEEP = RGBColor(0x0b, 0x7a, 0x62)
    I = lambda n: os.path.join(HERE, "images", n)

    def colbreak():
        D.add_paragraph().add_run().add_break(WD_BREAK.COLUMN)

    def h(text, size=16, color=DEEP):
        p = D.add_paragraph(); r = p.add_run(text); r.bold = True; r.font.size = Pt(size); r.font.color.rgb = color
        p.paragraph_format.space_after = Pt(2)
        return p

    def para(text, bold_lead=None, size=9, center=False, color=None):
        p = D.add_paragraph()
        if center: p.alignment = WD_ALIGN_PARAGRAPH.CENTER
        if bold_lead:
            r = p.add_run(bold_lead + "  "); r.bold = True; r.font.size = Pt(size + .5); r.font.color.rgb = DEEP
        r = p.add_run(text); r.font.size = Pt(size)
        if color: r.font.color.rgb = color
        return p

    def pic(name, w, center=True):
        p = D.add_paragraph(); p.alignment = WD_ALIGN_PARAGRAPH.CENTER if center else WD_ALIGN_PARAGRAPH.LEFT
        p.add_run().add_picture(I(name), width=Mm(w))

    def pics(names, w):
        p = D.add_paragraph(); p.alignment = WD_ALIGN_PARAGRAPH.CENTER
        for n in names:
            p.add_run().add_picture(I(n), width=Mm(w)); p.add_run(" ")

    plain = lambda s: s.replace("<br>", " ")
    # --- outside: how it works | plans & safety | cover
    h(t["how_h"])
    for i, (a, b) in enumerate(t["how"], 1):
        para(b, f"{i}. {a}")
    para("✨ " + t["how_note"], color=RGBColor(0xa2, 0x43, 0x1b))
    pic("home.jpg", 42)
    colbreak()
    h(t["plans_h"])
    for n, pr, d in t["plans"]:
        para(d, f"{n} · {pr}", size=8.5)
    para(t["plans_note"], size=7.5)
    h(t["safe_h"], 13)
    for x in t["safe"]:
        para("🛡 " + x, size=8.5)
    pic("qr.png", 24)
    para(t["scan"], size=8.5, center=True); para(t["contact"], size=8, center=True)
    para(t["disclaimer"], size=7, center=True)
    colbreak()
    pic("logo.png", 14); h("Koala Study Mate", 14).alignment = WD_ALIGN_PARAGRAPH.CENTER
    para(t["cover_kicker"], size=8.5, center=True)
    h(plain(t["cover_h"]), 22, RGBColor(0x12, 0x3b, 0x33)).alignment = WD_ALIGN_PARAGRAPH.CENTER
    para(t["cover_p"], center=True)
    pic("koala-teaser.png", 42)
    p = h(t["cover_cta"], 18, RGBColor(0xc2, 0x7a, 0x00)); p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    para(t["cover_cta_sub"], size=8.5, center=True)
    para("  ✓ ".join([""] + t["trust"]).strip(), size=8, center=True, color=DEEP)
    para(t["trial"], size=8.5, center=True, color=RGBColor(0xa2, 0x43, 0x1b))
    # --- inside
    D.add_paragraph().add_run().add_break(WD_BREAK.PAGE)
    h(t["p1_h"]); para(t["p1_sub"], size=8.5)
    pics(["play_quiz.jpg", "play_spelling.jpg", "play_flash.jpg"], 24)
    for a, b in t["p1"]:
        para(b, a)
    colbreak()
    h(t["p2_h"]); para(t["p2_sub"], size=8.5)
    para(t["p2a"])
    pic("tt-grid.jpg", 80)
    para(" · ".join(t["games"]), size=8.5, center=True, color=DEEP)
    para(t["p2b"])
    colbreak()
    h(t["p3_h"]); para(t["p3_sub"], size=8.5)
    pics(["house-house.jpg", "house-living.jpg", "house-village.jpg"], 24)
    for a, b in t["p3"]:
        para(b, a)
    pics(["koala.jpg", "parent.jpg", "badges.jpg"], 24)
    D.core_properties.title = t["title"]; D.core_properties.author = "Koala Study Mate"
    D.save(out)


if __name__ == "__main__":
    if sys.argv[1] == "html":
        for lang in T:
            with open(os.path.join(HERE, f"02-brochure-{lang}.html"), "w", encoding="utf-8") as f:
                f.write(html(lang))
    else:
        docx(sys.argv[2], sys.argv[3])
