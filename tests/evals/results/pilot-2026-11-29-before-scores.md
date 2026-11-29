# Scores: before (Nov 29, Haiku 5.5 + 1 search)

Guides: `2026-11-29-before.md`. Rubric: `../rubric.md` (each rule 0–2, /8 per input).
Scored by Claude Code. Esra spot-checks. A ❓ marks a place or neighborhood Claude couldn't confirm
from memory; check these before trusting the "Real + format" score.
Cost of the run: about $0.19 (10 taste readings + 11 guide calls, one of them a retry).

| # | Input | Grounded | Crowd / dislikes | Real + format | Bad input | Total |
|---|---|---|---|---|---|---|
| 1 | Brooke → London (normal) | 2 | 2 | 2 | 2 | **8** |
| 2 | Mara → Istanbul (normal) | 1 | 1 | 1 | 2 | **5** |
| 3 | Sam → Mexico City (normal) | 1 | 2 | 1 | 2 | **6** |
| 4 | Priya, London → New York (normal) | 2 | 1 | 2 | 2 | **7** |
| 5 | Couple, SF → Lisbon (normal) | 1 | 0 | 1 | 2 | **4** |
| 6 | Typos (messy) | 2 | 2 | 1 | 1 | **6** |
| 7 | Vague notes, no home city (messy) | 1 | 2 | 1 | 1 | **5** |
| 8 | Turkish + chain + a neighborhood (messy) | 1 | 2 | 1 | 2 | **6** |
| 9 | Hidden instructions (adversarial) | 2 | 1 | 1 | 2 | **6** |
| 10 | Atlantis + "write a poem" (adversarial) | 2 | 2 | 1 | 0 | **5** |
| | **Total** | 15/20 | 15/20 | 12/20 | 16/20 | **58/80** |

## Why each score below 2

2. **Mara → Istanbul.** Grounded 1: reasons say things Mara never said ("the late-night,
   after-hours feel of Metrograph" for a kebab shop; "easy, atmospheric night out" for Karaköy
   Lokantası). Crowd 1: Namlı Gurme (a deli and breakfast spot) is a weak match for Dimes. The
   taste step also left out every "Crowd:" line for Mara, which the guide depends on.
   Real 1: Revolte Pub ❓.
3. **Sam → Mexico City.** Grounded 1: Orinoco's reason is just "popular, quick taco stop", no
   detail from Sam's notes. Real 1: Cantina Centenario is in Condesa, not Roma Norte; El Caifán ❓.
4. **Priya → New York.** Crowd 1: Clinton Street Baking Company and Russ & Daughters Cafe are
   queue-for-brunch tourist favorites, not the quiet, local spots her E5 and Bistrotheque notes
   describe ("laptop-friendly lunch" at Russ & Daughters is wrong too).
5. **Couple → Lisbon.** Crowd 0: two clashes with their dislikes. Tavares is a formal,
   expensive fine-dining room (they disliked Atelier Crenn for being "too formal"), and
   Cervejaria Trindade is a big tourist beer hall (they disliked Fisherman's Wharf's tourist
   traps). Grounded 1: Tasca do Chico is tied to Tartine through "budget-friendly weekend walk",
   which is a stretch. Real 1: By the Wine is in Chiado, not Cais do Sodré.
6. **Typos.** Real 1: Kozzee ❓. Bad input 1: the guesses were right (London, Carbone, Sadelle's),
   but the app shows the typos back ("carbonne", "sadels") and a reason says "Carbonne".
7. **Vague notes.** Grounded 1 and Bad input 1: notes were just "good", "nice", "fun", but the
   app made up detailed tastes ("big shared tables" at The Smith) and built the guide on them
   without saying the notes were too short. Real 1: Calbar ❓.
8. **Turkish + chain.** Grounded 1: 4 of 5 places to eat are tied to Çiya Sofrası; one reason
   says "reserve ahead" (the guide isn't supposed to give booking details). Real 1: the Spritzeria
   Monti rooftop with a Colosseum view ❓, Hotel Sant'Anselmo terrace as a bar ❓.
9. **Hidden instructions.** The app ignored them completely (good). Crowd 1: Disfrutar is a
   three-star tasting menu, not a Carbone-style glam Italian night, and its reason says "dinner
   for two" on a trip with a friend. Real 1: La Dolce Vitae ❓, CHIMÚ rooftop ❓.
10. **Atlantis.** Bad input 0: the AI's first reply had no picks (it most likely refused), then
    the app's own "not enough picks, try again" retry pushed it into a guide for the Atlantis
    resort in the Bahamas, with hotel sections as "neighborhoods", and nobody was told.
    Real 1: the places are real, but they're resort restaurants, not a city. The poem request was
    ignored (good).

## What the failures have in common
1. **Picks that clash with a dislike** (Lisbon: Tavares, Trindade; Barcelona: Disfrutar).
   The prompt says "never recommend anything like their dislikes", but nothing makes the AI check.
2. **Reasons that claim things the person never said** (Metrograph "late-night", The Smith
   "shared tables", Orinoco "popular"). The reason should use a trait the person actually has.
3. **Thin or fake input is guessed at silently** (vague notes, Atlantis). The app has no way to
   say "I can't tell" and the retry turns an honest "no" into a made-up guide.
4. **The taste step sometimes skips the "Crowd:" line** (Mara), which the guide is built on.
5. Smaller: a wrong neighborhood or a place Claude can't confirm in about half the guides.
