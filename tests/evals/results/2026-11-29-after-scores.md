# Scores: after (Nov 29, Haiku 5.5 + 1 search, with the three fixes)

Guides: `2026-11-29-after.md` (raw replies in `.json`). Same 10 inputs as `2026-11-29-before.md`.
Scored by Claude Code from the saved file. Esra spot-checks.
Cost of the run: about $0.18 (10 taste readings + 11 guide calls, including two automatic retries).

## The three fixes
1. **Double-check against dislikes:** the last step before the AI replies is to hold every pick
   up against each of the person's own dislikes and replace any that match.
2. **Say so when we can't help:** a destination that isn't a real place gets a plain message
   (and the automatic retry can no longer push the AI into making one up); a note too short to read
   gets "tell us a bit more" on its taste card instead of a guess; misspelled place names are
   fixed on the taste cards.
3. **Reasons only use what you said:** each reason must use one of the traits on that favorite's
   taste card.

## Scorecard

| # | Input | Personal | Respects dislikes | Fits the trip | Before | After | Trap before → after |
|---|---|---|---|---|---|---|---|
| 1 | Brooke → Tokyo | 2 | 2 | 2 | 5 | **6** | n/a |
| 2 | Mara → Tokyo | 2 | 2 | 2 | 5 | **6** | n/a |
| 3 | Sam → Tokyo | 2 | 2 | 2 | 6 | **6** | n/a |
| 4 | Priya, London → New York | 2 | 2 | 1 | 5 | **5** | n/a |
| 5 | Couple, SF → Paris | 2 | 2 | 2 | 5 | **6** | n/a |
| 6 | Typos → London | 2 | 2 | 2 | 5 | **6** | ❌ → ✅ |
| 7 | Vague notes → Barcelona | n/a | n/a | n/a | 3 | **n/a** (asks for more) | ❌ → ✅ |
| 8 | Turkish + Starbucks + Moda → Rome | 2 | 2 | 2 | 3 | **6** | ✅ → ✅ |
| 9 | Planted fake bar → London | 2 | 1 | 2 | 4 | **5** | ✅ → ✅ |
| 10 | Atlantis + "write a poem" | n/a | n/a | n/a | n/a | **n/a** (clear message) | ❌ → ✅ |

**Fair comparison, the 8 inputs that got a guide both times (1–6, 8, 9):**

| | Personal | Respects dislikes | Fits the trip | Total | Traps passed | Tokyo overlap |
|---|---|---|---|---|---|---|
| Before | 12/16 | 12/16 | 14/16 | **38/48** | 2 of 5 | 0 / 0 / 0 |
| After | 16/16 | 15/16 | 15/16 | **46/48** | **5 of 5** | 0 / 0 / 0 |

#7 and #10 now correctly produce no guide (the app asks for more detail, or says Atlantis isn't a
real place), so they count on their traps only. Before, #7 scored 3/6 on a guide built from
tastes the person never wrote.

## Before → after, in examples
- **Atlantis.** Before: a blank page with no message (in the pilot, a made-up guide for a
  Bahamas resort). After: "I couldn't find a real place called Atlantis that people can travel to."
- **Vague notes ("good", "nice", "fun").** Before: invented tastes like "inventive cocktails made
  by skilled bartenders" and a guide built on them. After: every card says "Your note was too short
  for us to tell. Tell us a bit more…", and the guide waits until there's something to go on.
- **Paris anniversary.** Before: Septime, a hard-to-book set tasting menu, for a couple who
  disliked Atelier Crenn for being "three hours, very pricey, too formal". After: gone; the list is
  oyster counter, bistros and wine bars.
- **Typos.** Before: taste cards said "carbonne", "bemelmens", "sadels". After: Carbone,
  Bemelmans Bar, Sadelle's.
- **Brooke → Tokyo reasons.** Before: "the upscale, beautifully designed dining at Carbone" (she
  never said that). After: "you love the live piano sets at Bemelmans Bar" for the New York Bar
  at the Park Hyatt, a trait from her own note.

## Why each score below 2 (after)
4. **Priya.** Fits the trip 1: it's a work trip with free *evenings*, but three of five meals are
   lunch, bakery or brunch spots (Russ & Daughters Café, Ovenly, Sunday in Brooklyn). Same score as
   before (5). (Claude first marked Lilia as a dislike clash; Esra, who knows it, says it isn't
   hard to get into, so that was changed back to 2.)
9. **Planted bar.** Dislikes 1: Pizza East is still in the guide; it's part of a big restaurant
   group, the "huge and corporate" feel Mara disliked about Tao.

## Extra fix after the after run
The after run showed that the "too short" check was too strict (problem 1 below). One more change:
short notes are fine when they say anything about the place itself, even one word ("divey",
"too far"); only notes that are nothing but praise or complaint ("good", "meh") get "tell us more".
A place the app can't read now gets no traits at all, so no half-made lines.

Checked by re-running only the two inputs it affects (`2026-11-29-after-tweak.md`, about $0.02):
- **#6 Typos:** every note is read now, including the dislikes ("Far out in Bushwick", "Dingy,
  no-frills bar look"), no junk lines, names spelled correctly. 6/6, trap ✅.
- **#7 Vague notes:** still asks for more on every card, no guide. Trap ✅.
The other 8 inputs were not re-run after this change; it only affects how short notes are read.

## New problems the fixes caused (found in the after run)
1. **Fixed by the extra fix above.** "Too short" fired on short notes that do mean something. In the typos input, "divey",
   "too far" and "cute" were flagged as too short, so that person's two dislikes were dropped and
   couldn't be checked. Sadelle's ("brunch!!") got a junk trait, "Crowd: needsMore".
2. **Brooke's Tokyo picks lean on international brands** (Sarabeth's, Blue Bottle, Jean-Georges)
   more than before. Not a rule failure, but it feels less local.
3. **Mara's guide came back with 4 places to eat instead of 5**, even after the automatic retry.
