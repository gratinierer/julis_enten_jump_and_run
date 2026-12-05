# 2-erstes-kapitel: code review

Code reviews of this story's issues. The journal lists every pass: `code-review` runs of `/review-code`,
`check` rows for each `scripts/check` run or skip, and `walkthrough` passes of
`/address-code-review-findings`. The findings table lists what each run found and what became of it. Rows are never
deleted or renumbered: a fixed finding flips to `resolved`.

Statuses: `open` / `resolved` / `wontfix` / `superseded` / `advisory`.
Axes: `standards` / `spec` / `security`.
Conventions: `docs/agents/issue-tracker.md`, section "Code review file".

## Review journal

| Date | Kind | Reviewed | By | Findings | Notes |
|---|---|---|---|---|---|
| 2026-12-05T02:00 | code-review | 05, 06, 07, 08, 09, 10, 11, 12, 13, 14, 15, 16 @ 4eb9d9f57bff..b936c18c12cd | claude-haiku-5-5 (dispatched; code by claude-sonnet-5-5, orchestrated by claude-opus-5-5) | 15 new: 11 standards, 4 spec, 0 security (4 advisory) | auto round 1, caller mode from implement-story, commit filter (#2); same vendor family, weaker independence |
| 2026-12-05T02:00 | check | @ b936c18c12cd | scripts/check | — | caller baseline: skeleton at run start (nothing checked); run now: green |
| 2026-12-05T02:40 | walkthrough | 05, 06, 07, 08, 09, 10, 11, 12, 13, 14, 15, 16 | claude-opus-5-5 (auto) | 0 new, 8 resolved, 3 still open | auto walkthrough, not a review pass |

## Findings

| # | Status | Axis | Affects | Description | Comments |
|---|---|---|---|---|---|
| C1 | resolved | standards | 12, spiel/js/kern.js:153 | `schritt()` runs about 120 lines handling gegner, taler, trupp, stolpern, erfinder, gadget and kamera in one function, breaching CODING_STANDARDS.md rule 9 ("Kurze Funktionen"); also possible Divergent Change. | 2026-12-05: found. 2026-12-05: auto: split schritt() into named sub-steps (bewegeSpieler, gefahren, talerSchritt, rufSchritt, stolperSchritt, erfinderSchritt, ausgangPruefen, kameraSchritt); schritt is now ~15 lines, same order of rules and events; node --test 110/110 green. |
| C2 | resolved | standards | 13, spiel/js/boss.js:108 | Literal landing tolerance `fy + 6` is not a named constant in konfig.js (CODING_STANDARDS.md rule 6). | 2026-12-05: found. 2026-12-05: auto: named the landing tolerance SACK_LANDE_TOLERANZ in konfig.js and used it in bewegeSack; node --test tests/boss.test.js green. |
| C3 | resolved | standards | 13, spiel/js/boss.js:186 | Literal `- 6` in `arena.boden - 2 * TALER_RADIUS - 6` is not a named constant (CODING_STANDARDS.md rule 6). | 2026-12-05: found. 2026-12-05: auto: named the hover height BOSS_TALER_SCHWEBE in konfig.js and used it in beuteTaler; node --test tests/boss.test.js green. |
| C4 | resolved | standards | 13, spiel/js/boss.js:117 | `bewegeRaeuber()` is about 62 lines with a per-art if-cascade, breaching CODING_STANDARDS.md rule 9. | 2026-12-05: found. 2026-12-05: auto: split bewegeRaeuber() into schrittFlinker/schrittWerfer/schrittDicker chosen through the table RAEUBER_SCHRITT; bewegeRaeuber is now ~10 lines (result renamed aus -> ergebnis on the way); node --test 110/110 green. |
| C5 | resolved | standards | 11, spiel/js/kern.js:62 | English name `radius` inside the otherwise German kern module breaches CODING_STANDARDS.md rule 8 (names uniform within a module). | 2026-12-05: found. 2026-12-05: auto: renamed the local radius to umkreis in talerSammler; node --test tests/kern.test.js green. |
| C6 | open | standards | 06, spiel/js/figuren.js:7 | The figure state mixes German `t: Sekunden` with English `walk`, `face`, `angry`, breaching CODING_STANDARDS.md rule 8. | 2026-12-05: found. 2026-12-05: needs the user (f95683d): figuren.js and stil.js carry the drawing code of the de-risk 03 prototype with English internals (draw, body, headCol, walk, face, angry) next to German exports (ladeBild, FIGUREN, SPRITES); making the module uniform means either a rename across figuren.js, stil.js, renderer.js and main.js or an exception to rule 8 for the prototype's drawing code. Which one is the user's call. |
| C7 | resolved | standards | 13, spiel/js/boss.js:18 | Possible Duplicated Code: `ueberlappt` duplicates kern.js:17-18 and `mitteX` duplicates the inline centre math at kern.js:63-64. | 2026-12-05: found. 2026-12-05: auto: kern.js now exports ueberlappt and mitteX; boss.js imports them instead of its own copies, and talerSammler uses mitteX; node --test 110/110 green. |
| C8 | resolved | standards | 13, spiel/js/boss.js:162 | Possible Duplicated Code / Repeated Switches: the Werfer post reset repeats boss.js:54 and 63, and `r.art === 'derWerfer'` branches recur at boss.js:54, 62, 145. | 2026-12-05: found. 2026-12-05: auto: the post reset is one helper aufPosten(arena, r) used in aufstellen, nachTreffer and schrittWerfer; the per-art if-cascade went with C4 (table RAEUBER_SCHRITT), two small Werfer special cases remain where only he differs; node --test tests/boss.test.js green. |
| C9 | resolved | standards | 12, spiel/js/main.js:115 | Possible Duplicated Code: the `style.width = Math.round(anteil * 100)%` bar update repeats at main.js:68 (zeigeWut) and 86 (zeigeTrupp). | 2026-12-05: found. 2026-12-05: auto: one helper fuelleBalken(fuellung, anteil) in main.js used by zeigeWut, zeigeTrupp and zeigeGadget; browser-only code, checked with node --check (syntax ok), not run in a browser. |
| C10 | advisory | standards | 13, spiel/js/boss.js:185 | Magic index `(i - 2)` in `beuteTaler`. failed test: no cited rule, no failure named. | 2026-12-05: found. |
| C11 | advisory | standards | 13, spiel/js/boss.js:121 | Possible Mysterious Name: `aus` is an unclear name for the step result. failed test: no cited rule, no failure named. | 2026-12-05: found. |
| C12 | open | spec | 07, spiel/js/kern.js:196 | A fall into an abyss within the 2 s protection still costs a life (`leben -= 1` without checking `schutz`), contradicting issue 07 "in der Zeit kein weiterer Lebensverlust". | 2026-12-05: found. 2026-12-05: needs the user (d77b452): issue 07 has two criteria that pull apart here, "Sturz in einen Abgrund: 1 Leben weg" and "Nach einem Treffer 2 s Schutz ..., in der Zeit kein weiterer Lebensverlust" (spec Spielregeln also says "Abgrund → 1 Leben weg"); whether the protection also covers falls is a game-design choice the story does not record. |
| C13 | open | spec | 10, spiel/js/kern.js:238 | Only `stolpersteine` trigger stumbling; edges ("Kanten") from issue 10 and spec "Spielregeln" ("Berührung eines Stolpersteins/einer Kante") do not. | 2026-12-05: found. 2026-12-05: needs the user (8ffce90): the story never says what a stumble edge ("Kante") is (platform rims, the brick edge of an abyss, steps in the ground?) nor how it is placed in the level data; only Stolpersteine exist. Defining it is a design decision; fix after the user's answer (likely edges as level data like stones). |
| C14 | advisory | spec | 13, spiel/js/level.js:393 | Arena stones at x=190 and x=430 of 640 px read as mid-arena, while spec/issue 13 say "nahe den Rändern". failed test: the cited wording is ambiguous and no concrete failure is named. | 2026-12-05: found. |
| C15 | advisory | spec | 13, spiel/js/ablauf.js:23 | Boss announcement texts ("Jetzt kommt …!", "Die Bande ist besiegt!") are extra UI beyond "Bewegung, Symbol und Ton". failed test: no cited rule requires or forbids it, and no failure is named. | 2026-12-05: found. |
