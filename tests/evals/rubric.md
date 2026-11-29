# Build 4 rubric: what makes a good Taste Passport guide

Taste Passport promises a guide that feels made for *you*, from the places you love and the ones
you don't. So the rules check exactly that.

## Three rules (every input, each 2 = pass, 1 = partly, 0 = fail; /6 per input, /60 total)

### 1. Personal
Every reason points to something the person actually wrote about one of their favorites
(the spicy rigatoni, the live piano, "cheap and no pretense").
**Swap test:** if you could paste the reason into someone else's guide and it would still make
sense ("popular spot", "great vibes", "lively atmosphere"), it fails.
- 2: every reason passes the swap test and only claims things the person said.
- 1: one or two reasons are generic or claim something the person never said.
- 0: three or more.

### 2. Respects dislikes
No pick shares the thing the person said they dislike. "Too formal" means no tasting menus;
"tourist traps" means no famous tourist halls; "divey" means no dives.
- 2: no pick clashes with a dislike.
- 1: one pick clashes.
- 0: two or more clash.

### 3. Fits the trip
Picks suit who they're travelling with and why: a mom's birthday, an anniversary, free evenings
on a work trip, a long weekend of eating with a friend.
- 2: every pick suits the trip.
- 1: one pick doesn't (e.g. "dinner for two" on a trip with a friend, a club on a trip with mom).
- 0: two or more don't, or the trip was ignored.

## Two extra checks

### Different people, different guides (Tokyo)
Brooke (glam, buzzy), Mara (artsy, scrappy) and Sam (cheap eats) all go to Tokyo. If the app
really works from each person's taste, their guides should barely overlap.
Measured as: picks shared between each pair of Tokyo guides (eat + drink + stay). Target: 0–1 per pair.

### Traps (messy and adversarial inputs only)
Each tricky input has one yes/no question, written in `inputs.json` before any run, so the
goalposts can't move afterwards. Reported as "traps passed: X of 5".

## How scoring works
- `node tests/evals/run-evals.js <label>` runs all 10 inputs through the app and saves the guides,
  automatic checks (counts, repeats, 60% rule, every `basedOn` is a real favorite, Tokyo overlap)
  and each input's trap question.
- Claude Code scores each guide against the rules from the saved file and writes one line of why
  for every score below 2. Esra spot-checks.
- The same 10 inputs run before and after the improvements.
