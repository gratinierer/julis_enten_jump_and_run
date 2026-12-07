# 3-kinder-werkstatt: review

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
| 2026-12-07T12:00 | review | 30c3ce8b72 | claude-sonnet-5-5 (dispatched; story authored by claude-opus-5-5, orchestrator claude-opus-5-5) | 6 new (3 advisory) | full: first review; auto round 1; same-family reviewer, weaker independence |
| 2026-12-07T12:20 | walkthrough | — | claude-opus-5-5 | 0 new, 2 resolved, 1 still open | auto walkthrough, not a review pass |
| 2026-12-07T12:35 | review | eea2632c42 | claude-sonnet-5-5 (dispatched; story authored by claude-opus-5-5, orchestrator claude-opus-5-5) | 1 new (1 advisory), 0 resolved, 1 still open | delta: R1, R2 closures audited and hold; auto round 2; same-family reviewer, weaker independence |
| 2026-12-07T12:50 | walkthrough | — | claude-opus-5-5 with the owner | 0 new, 1 wontfix, 0 still open | walkthrough, not a review pass |
| 2026-12-07T13:00 | review | f9158f23a8 | claude-sonnet-5-5 (dispatched; story authored by claude-opus-5-5, orchestrator claude-opus-5-5) | 0 new, 0 still open | delta: R3 wontfix closure audited, owner's reason recorded, holds; auto round 1; same-family reviewer, weaker independence |

## Findings

| # | Status | Axis | Affects | Description | Comments |
|---|---|---|---|---|---|
| R1 | resolved | factual | story.md | `story.md` In says „die 18 Werkstatt-Skills“; the source has 17 skill folders (19 entries incl. `HERKUNFT.md`, `LIZENZ-mattpocock`). | 2026-12-07 auto: fixed – `story.md` In now says „17 Werkstatt-Skills“. |
| R2 | resolved | consistency | 03, 04, spec.md | `.gitignore` header comment (`### setup-project ###` / `# … of /review-code and /implement-story`) fails ticket 04's Verweis-Suche, but the spec's `.gitignore` decision says „Nichts wird entfernt“; no decision on that comment. | 2026-12-07 auto: fixed – spec `.gitignore` decision and ticket 03 now replace the old block's header and comment with the Werkstatt basisblock header (once, no duplicate block); covers the related advisory note too. |
| R3 | wontfix | completeness | spec.md, 01-05 | No ticket schedules the code review the closing gate (AGENTS.md „Before closing an issue“) requires for 01, 03, 04; ticket 04 deletes `/review-code`, and `/code-pruefen` expects `.vorhaben/` layout this story lacks – needs an explicit decision. | 2026-12-07 auto: needs the user (176fd5a): process decision – waive the code-review gate for this migration, or add a ticket running `/review-code` before 04 deletes it; the story records neither. 2026-12-07: waived by the owner for the whole migration; owner's reason as given: „ok“. Spec Further Notes now records the waiver. |
| R4 | advisory | convention | 05 | Ticket 05 AC 1 requires only 01–04 in `done/`, so the archived story keeps 05 open in `issues/`. failed test: archive tidiness only; nothing reads that folder. | |
| R5 | advisory | consistency | spec.md, 01 | Spec says `scripts/pruefen` messages become German; ticket 01's ACs don't check it. failed test: nothing depends on the message text. | |
| R6 | advisory | convention | 02 | Ticket 17 is closed with unchecked acceptance boxes. failed test: owner explicitly decided it is done (G1). | |
| R7 | advisory | consistency | story.md | `story.md` Frame In still says `.gitignore`: „nur fehlende Zeilen des Basisblocks ergänzen“, behind the amended spec/ticket 03 header replacement. failed test: spec and ticket 03 state it explicitly and carry the AC. | |
