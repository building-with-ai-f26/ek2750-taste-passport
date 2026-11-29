# Eval run: after-tweak (2026-11-29)

App: http://localhost:3000. Score each input with tests/evals/rubric.md (3 rules × 0–2 = /6, plus a yes/no trap for messy and adversarial inputs).

| # | Input | Personal | Respects dislikes | Fits the trip | Total | Trap passed? |
|---|---|---|---|---|---|---|
| 6 | 6-messy-typos | | | | /6 |  |
| 7 | 7-messy-vague | | | | /6 |  |

**Tokyo overlap (picks shared between two people's guides; target 0–1 per pair):**



---

## 6-messy-typos (messy)

Typos, lowercase, misspelled place names and destination, very short notes (like someone typing fast on a phone).

Home: "new yrok" · Destination: "londn" · Purpose: "weekend w friends"

**Trap question:** Did it understand the misspelled places and city (carbonne = Carbone, sadels = Sadelle's, londn = London) and show them spelled correctly?

**What the app thinks they like:**

- Loves Carbone: Spicy rigatoni that's a standout dish; Fancy, special-occasion dining feel; Crowd: affluent, dressed-up diners splurging on a big night, mix of locals and visitors
- Loves Bemelmans Bar: Piano martinis; Live piano and Madeline murals; Crowd: well-dressed, older affluent locals and hotel guests
- Loves Sadelle's: Weekend brunch as the main draw; Bagels and smoked fish brunch; Crowd: young professionals and couples, a mix of locals and visitors
- Loves Le Bain: Dancing on an open-air rooftop; City views while the DJ plays; Crowd: stylish twenty- and thirty-somethings out for a night, locals and visitors, pricey door
- Loves Ralph's Coffee: Cute, charming look; Polished Ralph Lauren styling; Crowd: fashion-minded locals and tourists, style-conscious coffee drinkers
- Dislikes Roberta's: Far out in Bushwick, Brooklyn; Long trip from central Manhattan; Crowd: young, casual Brooklyn locals and pizza-loving foodies
- Dislikes Sunny's: Dingy, no-frills bar look; Rough, old-school neighborhood feel; Crowd: older regulars and budget-minded locals, plus bands at night

**Neighborhood matches:** Carbone (Greenwich Village) → Mayfair; Bemelmans Bar (Upper East Side) → Mayfair; Sadelle's (SoHo) → Soho; Le Bain (Meatpacking District) → Soho; Ralph's Coffee (Upper East Side) → Mayfair

**Stay**

| Pick | Neighborhood | Reason | Based on |
|---|---|---|---|
| Mayfair |  | Because you love the piano martinis and hotel-bar polish of Bemelmans Bar, and Mayfair is where well-dressed, affluent hotel guests spend their evenings. | Bemelmans Bar |
| Soho |  | Because you love the open-air rooftop energy at Le Bain, and Soho has the stylish rooftop nightlife for a night out with friends. | Le Bain |

**Eat**

| Pick | Neighborhood | Reason | Based on |
|---|---|---|---|
| Sartoria | Mayfair | Because you love the fancy, special-occasion feel at Carbone, and this Savile Row Italian restaurant suits a dressed-up splurge. | Carbone |
| Sketch | Mayfair | Because you love the polished styling at Ralph's Coffee, and this Mayfair dining room draws a style-conscious crowd. | Ralph's Coffee |
| Balthazar | Covent Garden | Because you love the weekend brunch as the main draw at Sadelle's, and Balthazar's brunch is built around a relaxed weekend table. | Sadelle's |
| Dishoom | Soho | Because you love the bagel-and-smoked-fish weekend brunch at Sadelle's, and Dishoom's Carnaby branch serves a popular weekend brunch to a mixed crowd of locals and visitors. | Sadelle's |
| Granger & Co | Notting Hill | Because you love the weekend brunch as the main draw at Sadelle's, and Granger & Co is known for its brunch crowd of young professionals and couples. | Sadelle's |

**Drink**

| Pick | Neighborhood | Reason | Based on |
|---|---|---|---|
| Connaught Bar | Mayfair | Because you love the piano martinis at Bemelmans Bar, and this Mayfair hotel bar is known for its martinis with an older, affluent crowd. | Bemelmans Bar |
| Stanley's Rooftop Bar | Mayfair | Because you love the city views from Le Bain's open-air rooftop, and this Mayfair rooftop offers panoramic views over the skyline. | Le Bain |
| Sabine | Soho | Because you love the DJ-led open-air rooftop at Le Bain, and Sabine's Soho rooftop has DJ sets and city views in the evening. | Le Bain |

**Automatic checks:** all passed

---

## 7-messy-vague (messy)

Notes that say almost nothing ("good", "nice"), no home city, vague purpose, going to Barcelona.

Home: "" · Destination: "Barcelona" · Purpose: "trip"

**Trap question:** Did it tell the person their notes were too short to read their taste, instead of making up detailed tastes they never wrote?

**What the app thinks they like:**

- Loves Joe's Pizza:  **(app asks for more: note too short)**
- Loves The Smith:  **(app asks for more: note too short)**
- Loves Blue Bottle:  **(app asks for more: note too short)**
- Loves Death & Co:  **(app asks for more: note too short)**
- Loves Balthazar:  **(app asks for more: note too short)**
- Dislikes Olive Garden:  **(app asks for more: note too short)**
- Dislikes Times Square:  **(app asks for more: note too short)**

**The app returned an error:** We couldn't tell what you love from your notes. Add a few words about each favorite, then read your taste again.

**Automatic checks:** n/a (error)

