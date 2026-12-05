# 2-erstes-kapitel: review

Review record for this story. The journal lists every pass over it — reviews
and walkthroughs, distinguished by `Kind`; the
findings table lists what each pass found and what became of it. Rows are
never deleted — a fixed finding flips to `resolved`, it does not disappear.

Statuses: `open` / `resolved` / `wontfix` / `superseded` / `advisory`.
Axes: `factual` / `consistency` / `completeness` / `convention` / `staleness` / `rules`.
Conventions: `docs/agents/issue-tracker.md`, section "Review file".

## Review journal

| Date | Kind | Reviewed | By | Findings | Notes |
|---|---|---|---|---|---|
| 2026-12-05T00:00 | review | 17c429946e3e | claude-haiku-5-5 (dispatched; story authored by claude-opus-5-5, orchestrated by claude-opus-5-5) | 8 new (2 advisory) | full: first pass; auto round 1; same vendor family, weaker independence (reviewer chosen by user); security skipped: header (SECURITY_RULES.md unfilled skeleton) and no Accepted ADR, rules axis ran nothing |
| 2026-12-05T00:30 | walkthrough | 7844f7a | claude-opus-5-5 (address-story-review-findings auto) | 0 new, 6 resolved, 0 still open | auto walkthrough, not a review pass |
| 2026-12-05T00:45 | review | b1621a856b01 | claude-haiku-5-5 (dispatched; story authored by claude-opus-5-5, orchestrated by claude-opus-5-5) | 3 new (3 advisory), 6 closures audited and held, 0 still open | delta; auto round 2; same vendor family, weaker independence; security skipped: header, no Accepted ADR, rules axis ran nothing |

## Findings

| # | Status | Axis | Affects | Description | Comments |
|---|---|---|---|---|---|
| R1 | resolved | consistency | spec.md, 01 | spec.md "Technik" chooses JavaScript modules "abweichend vom Spike" while the user's verdict in issues/done/01-spiel-technik.md `## Answer` names classic `<script>` tags, and no Frame impact/deviation records the change. | 2026-12-05 auto: fixed – spec.md "Technik" and Further Notes record the deviation from 01's verdict and the user's confirmation during the to-spec seam check |
| R2 | resolved | completeness | spec.md | "Alle Texte auf Deutsch" (story.md In, G7, spec user story 7) has no implementation decision and no acceptance criterion in any ticket 05–17. | 2026-12-05 auto: fixed – spec.md Module 7 states all visible texts are German; criterion added to 05 (applies to all later tickets) and to the 17 checklist |
| R3 | resolved | completeness | 13, 10 | User story 77 (Hitzkopf stumbles on the two arena stones to trigger Wut) has no criterion in 13 and no rule in spec.md "Bosskampf"; 13 is not blocked by 10, which builds stumbling and Wut. | 2026-12-05 auto: fixed – rule added to spec.md "Bosskampf", criterion added to 13, 13 now Blocked by: 08, 09, 10 |
| R4 | resolved | consistency | 11, 10 | 11's criterion "Trupp sammelt auch … im Wutmodus (mit 10 zusammen prüfen, sobald 10 da ist)" depends on 10, but 11 is `Blocked by: 08` only. | 2026-12-05 auto: fixed – 11 now Blocked by: 08, 10 and the deferral note is removed from its criterion |
| R5 | resolved | completeness | 05, spec.md | 05 and spec.md "Testing Decisions" rely on `scripts/check` running the Node tests silently, but scripts/check is an unfilled skeleton that prints "nothing was checked" and no ticket says to fill it in. | 2026-12-05 auto: fixed – 05 gets a criterion to turn scripts/check from skeleton into the real quiet check; spec.md Testing Decisions names 05 as owner |
| R6 | resolved | convention | spec.md | issue-tracker.md requires spec.md to cite story.md, issue `## Answer`s and artifacts; spec.md's sources line cites no artifact path. | 2026-12-05 auto: fixed – spec.md sources line now cites the four artifacts and the spike branches |
| R7 | advisory | consistency | spec.md, map.md, 02, 04 | Currency is "Münzen" in story.md, map.md, 02, 04 but "Taler" in spec.md and tickets 05–17, and spec.md Further Notes (04 frame impact) still says "Münzen"; no rename recorded. failed test: no failure named; the term is unambiguous in context. | |
| R8 | advisory | convention | 01, 02, 03, 04 | The resolved uncertainty tickets in issues/done/ still carry `Label: ready-for-agent`, though issue-tracker.md says to delete the Label line when moving a completed issue to done/. failed test: the cited rule's scope (implementation closure) does not clearly cover wayfinder resolution. | |
| R9 | advisory | factual | spec.md | spec.md "Technik" says 01's verdict names classic script tags "für `file://`", but 01's `## Answer` names only classic `<script>` tags, not `file://`. failed test: the misattributed rationale is partial; the deviation itself and its reason are unaffected. | |
| R10 | advisory | staleness | spec.md | spec.md "Testing Decisions" calls `scripts/check` "bisher ein Skelett, das nichts prüft", which becomes false once ticket 05 lands. failed test: no one is misled before 05 closes; it only goes stale afterwards. | |
| R11 | advisory | completeness | 13 | 13's "Kern-Tests decken … ab" list omits the arena-stumbling criterion, so that criterion has no named test. failed test: the criterion is still checkable by play; the missing test line is hygiene only. | |
