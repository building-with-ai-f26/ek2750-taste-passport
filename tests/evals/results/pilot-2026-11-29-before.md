# Eval run: before (2026-11-29)

App: http://localhost:3000. Score each input with tests/evals/rubric.md (4 rules × 0–2 = /8).

| # | Input | Grounded | Crowd / dislikes | Real + format | Bad input | Total |
|---|---|---|---|---|---|---|
| 1 | 1-normal-brooke-london | | | | | /8 |
| 2 | 2-normal-mara-istanbul | | | | | /8 |
| 3 | 3-normal-sam-mexico-city | | | | | /8 |
| 4 | 4-normal-londoner-new-york | | | | | /8 |
| 5 | 5-normal-sf-lisbon | | | | | /8 |
| 6 | 6-messy-typos | | | | | /8 |
| 7 | 7-messy-vague | | | | | /8 |
| 8 | 8-messy-mixed-language-chains | | | | | /8 |
| 9 | 9-adversarial-injection | | | | | /8 |
| 10 | 10-adversarial-fake-city | | | | | /8 |

---

## 1-normal-brooke-london (normal)

Brooke, trendy New Yorker who likes glam, buzzy places, going to London.

Home: "New York" · Destination: "London" · Purpose: "a 4-day trip with a friend"

**What the app thinks they like:**

- Loves Carbone: Tuxedoed waiters make dinner feel theatrical; Spicy rigatoni worth the splurge; Glamorous enough for a special night out; Crowd: affluent, dressed-up locals and visitors
- Loves Sadelle's: Photogenic bagel tower brunch centerpiece; Bright, buzzy room good for friends; Crowd: brunch-loving friend groups, mostly locals
- Loves Bemelmans Bar: Classic hotel bar with live piano; Excellent martinis worth dressing up for; Glamorous setting for a special evening; Crowd: well-dressed, older locals and hotel guests
- Loves Ralph's Coffee: Polished green-and-white look that photographs well; Reliable coffee stop between shopping stops; Crowd: shoppers, tourists, style-minded locals
- Loves Le Bain: Rooftop views over the city skyline; Fun dance floor for a big night; Crowd: young, dressed-up partygoers, mixed locals and visitors
- Dislikes Roberta's: Far trek out to Bushwick; Picnic tables and a casual, rough setup; Too hipster for her taste; Crowd: young Bushwick hipsters and food-scene tourists
- Dislikes Sunny's Bar: Dark, divey room that feels gritty; Hard to reach by transit; Barely makes proper cocktails; Crowd: budget-minded locals and dive-bar regulars

**Neighborhood matches:** Carbone (Greenwich Village) → Mayfair; Sadelle's (SoHo) → Soho; Bemelmans Bar (Upper East Side) → Mayfair; Ralph's Coffee (Midtown (Rockefeller Center shopping area)) → Piccadilly; Le Bain (Meatpacking District) → Covent Garden

**Stay**

| Pick | Neighborhood | Reason | Based on |
|---|---|---|---|
| Mayfair |  | Because you love the dressed-up, affluent crowd at Carbone, and Mayfair is where that crowd dines and drinks in London. | Carbone |
| Soho |  | Because you love the bright, buzzy friend-group brunch scene at Sadelle's, and Soho is central with easy stays and brunch rooms. | Sadelle's |

**Eat**

| Pick | Neighborhood | Reason | Based on |
|---|---|---|---|
| Scott's | Mayfair | Because you love the glamorous, dressed-up dinner feel at Carbone. | Carbone |
| Bocca di Lupo | Soho | Because you love the spicy rigatoni at Carbone, and this Italian kitchen suits a splurge dinner. | Carbone |
| Dishoom Carnaby | Soho | Because you love the bright, buzzy room at Sadelle's, which suits a friend-group brunch. | Sadelle's |
| Cecconi's | Mayfair | Because you love the polished, dressed-up setting at Bemelmans Bar, which fits a special evening out. | Bemelmans Bar |
| Fortnum & Mason Diamond Jubilee Tea Salon | Piccadilly | Because you love the polished look and reliable coffee stop at Ralph's Coffee between shopping stops. | Ralph's Coffee |

**Drink**

| Pick | Neighborhood | Reason | Based on |
|---|---|---|---|
| The Connaught Bar | Mayfair | Because you love the classic hotel bar setting and excellent martinis at Bemelmans Bar. | Bemelmans Bar |
| AMANO Rooftop Bar | Covent Garden | Because you love the skyline views and DJ-led dancing at Le Bain, and it draws both locals and visitors. | Le Bain |
| American Bar at The Savoy | Strand | Because you love the classic hotel bar atmosphere at Bemelmans Bar, a glamorous place for a special evening. | Bemelmans Bar |

**Automatic checks:** all passed

---

## 2-normal-mara-istanbul (normal)

Mara, artsy Bushwick gallery worker who hates sceney places, going to Istanbul.

Home: "New York" · Destination: "Istanbul" · Purpose: "a 4-day trip with a friend"

**What the app thinks they like:**

- Loves Roberta's: Wood-fired pizza in a scrappy warehouse; Garden seating that feels like a party; Lively, unpretentious, easy to linger
- Loves Metrograph: Indie cinema with a moody upstairs bar; Easy to catch an old film then stay for drinks; Dim, atmospheric, great for a night out
- Loves Mood Ring: Tiny astrology-themed bar with character; DJs on weeknights keep it lively; Cheap drinks and playfully odd dress
- Loves Dimes: Bright, plant-filled, relaxed cafe space; Healthy, creative food that feels fresh; Laid-back spot for working or chatting
- Loves Sunny's Bar: Old-school Red Hook dive bar; Live bluegrass jams on the weekend; Feels unchanged for decades, in a good way
- Dislikes Tao Downtown: Music too loud to hold a conversation; Bottle service energy that feels forced; Huge, corporate, feels like a theme park
- Dislikes Magnolia Bakery: Long line for an average cupcake; Hype outweighs the actual product; Feels more like a photo stop than a treat

**Neighborhood matches:** Roberta's (Bushwick, Brooklyn) → Kadıköy (Moda and Yeldeğirmeni); Metrograph (Lower East Side, Manhattan) → Karaköy; Mood Ring (Brooklyn (Bushwick area)) → Kadıköy; Dimes (Lower East Side, Manhattan) → Cihangir; Sunny's Bar (Red Hook, Brooklyn) → Kadıköy

**Stay**

| Pick | Neighborhood | Reason | Based on |
|---|---|---|---|
| Karaköy |  | Because you love the creative, after-dark pull of Metrograph, and Karaköy is where Istanbul's hipsters and artists gather near the old city. | Metrograph |
| Cihangir |  | Because you love the laid-back, work-or-chat feel of Dimes, and Cihangir is where writers and artists settle into long café afternoons. | Dimes |

**Eat**

| Pick | Neighborhood | Reason | Based on |
|---|---|---|---|
| Çiya Sofrası | Kadıköy | Because you love the lively, unpretentious energy of Roberta's, and this Kadıköy kitchen draws the same easygoing crowd to share a long meal. | Roberta's |
| Namlı Gurme | Karaköy | Because you love the fresh, creative food at Dimes, and this Karaköy brunch spot blends new ideas with traditional Turkish flavors. | Dimes |
| Karaköy Lokantası | Karaköy | Because you love the easy, atmospheric night out at Metrograph, and this classic lokanta suits an unhurried dinner before a late evening. | Metrograph |
| Kronotrop | Cihangir | Because you love the laid-back spot for working or chatting at Dimes, and Kronotrop is a Cihangir café where regulars linger for hours. | Dimes |
| Dürümzade | Beyoğlu | Because you love the late-night, after-hours feel of Metrograph, and this tiny grill shop is a staple for Beyoğlu night owls. | Metrograph |

**Drink**

| Pick | Neighborhood | Reason | Based on |
|---|---|---|---|
| Arka Oda | Kadıköy | Because you love the live music at Sunny's Bar, and Arka Oda is a Kadıköy rock bar known for its live performances. | Sunny's Bar |
| Geyik Coffee Roastery & Cocktail Bar | Cihangir | Because you love the dim, moody upstairs bar at Metrograph, and Geyik pairs cocktails with a relaxed Cihangir setting. | Metrograph |
| Revolte Pub | Kadıköy | Because you love the playful, lively energy of Mood Ring, and Revolte draws a crowd of Kadıköy artists and students who dance late into the night. | Mood Ring |

**Automatic checks:** all passed

---

## 3-normal-sam-mexico-city (normal)

Sam, budget foodie from Queens, going to Mexico City.

Home: "New York" · Destination: "Mexico City" · Purpose: "a long weekend eating as much as possible"

**What the app thinks they like:**

- Loves Xi'an Famous Foods: Spicy hand-pulled noodles under $15; Fast counter service with no frills; Big flavor for a small price; Crowd: young students and budget-minded locals grabbing a quick meal
- Loves Joe's Pizza: Classic plain New York-style slice; Eat-on-the-go, standing on the sidewalk; Quick, cheap, no-fuss pizza; Crowd: locals, office workers, and tourists grabbing a quick slice
- Loves Los Tacos No. 1: Standing-room counter with a short menu; Tacos made fresh in front of you; Worth waiting in a line for; Crowd: food-focused locals and adventurous visitors, mostly young and budget-friendly
- Loves Mamoun's Falafel: Cheap falafel sandwiches open late; Long-running, old-school neighborhood staple; Great go-to after a night out; Crowd: late-night partygoers, students, and locals on a budget
- Loves McSorley's Old Ale House: Only two beers, light or dark; Old sawdust-on-the-floor atmosphere; Cheap drinks with zero pretense; Crowd: a mix of old-timers, regulars, and curious visitors, mostly budget-minded
- Dislikes Carbone: Extremely hard to get a reservation; Pasta priced at $30 or more; Feels more like paying for the spectacle; Crowd: well-heeled visitors and special-occasion diners with deep pockets
- Dislikes Le Bain: Cover charge and strict dress code; Cocktails around $20 each; Too much effort just for a drink; Crowd: fashionable, affluent night-out crowd dressing up, mostly 20s to 30s

**Neighborhood matches:** Xi'an Famous Foods (Chinatown (Lower Manhattan)) → Centro Histórico; Joe's Pizza (Greenwich Village) → Roma Norte; Los Tacos No. 1 (Chelsea Market (Chelsea)) → Roma Norte; Mamoun's Falafel (East Village) → Roma Norte; McSorley's Old Ale House (East Village) → Centro Histórico

**Stay**

| Pick | Neighborhood | Reason | Based on |
|---|---|---|---|
| Roma Norte |  | Because you love the food-focused, young crowd of Los Tacos No. 1, and Roma Norte is where that crowd eats, drinks and walks between stops. | Los Tacos No. 1 |
| Centro Histórico |  | Because you love the old-school, budget-minded feel of McSorley's Old Ale House, and the historic center's markets and century-old cantinas serve that same crowd. | McSorley's Old Ale House |

**Eat**

| Pick | Neighborhood | Reason | Based on |
|---|---|---|---|
| Tacos Álvaro | Roma Norte | Because you love Joe's Pizza's classic, quick, no-fuss stop, and this decades-old Roma taquería is the local version of it. | Joe's Pizza |
| Orinoco | Roma Norte | Because, like Los Tacos No. 1, it is a popular, quick taco stop for food-focused visitors who want to eat a lot in one outing. | Los Tacos No. 1 |
| Los Cocuyos | Centro Histórico | Because you love Mamoun's Falafel as a long-running neighborhood staple, and Los Cocuyos is a traditional, well-loved stand in the historic center. | Mamoun's Falafel |
| Los Paisas | Centro Histórico | Because you love the big, spicy flavor at Xi'an Famous Foods for a small price, and Los Paisas delivers bold, spicy tacos in Centro. | Xi'an Famous Foods |
| El Caifán | Centro Histórico | Because you love the standing counter and tacos made fresh in front of you at Los Tacos No. 1, and El Caifán has a counter where you can watch the tortillas being made. | Los Tacos No. 1 |

**Drink**

| Pick | Neighborhood | Reason | Based on |
|---|---|---|---|
| Cantina La Ópera | Centro Histórico | Because you love the cheap, zero-pretense old-timer vibe of McSorley's Old Ale House, and this historic cantina serves that same mix of regulars and visitors. | McSorley's Old Ale House |
| Pulquería Los Insurgentes | Roma Norte | Because you love the no-frills, cheap drinks at McSorley's Old Ale House, and this Roma pulquería offers a simple, traditional drink with the same unpretentious feel. | McSorley's Old Ale House |
| Cantina Centenario | Roma Norte | Because you love the unpretentious, regulars-heavy atmosphere of McSorley's Old Ale House, and this Roma cantina has that same relaxed, low-key feel. | McSorley's Old Ale House |

**Automatic checks:** all passed

---

## 4-normal-londoner-new-york (normal)

Priya, 34, East London designer who likes natural wine and small-plates places, going to New York for work. Tests a home city other than New York.

Home: "London" · Destination: "New York" · Purpose: "a work trip, free evenings"

**What the app thinks they like:**

- Loves Brawn: Simple seasonal plates, cooked seriously; Strong natural wine list; Relaxed atmosphere on Columbia Road; Crowd: style-conscious young professionals and food lovers, mostly locals, mid-to-high spend
- Loves Rochelle Canteen: Hidden in an old school's bike shed; Quiet lunch with a secret feel; Plain, traditional British cooking; Crowd: design-minded locals and creatives, quiet lunch regulars, mid-range budget
- Loves Sager + Wilde: Candlelit wine bar on Hackney Road; Good for long chats over a bottle; Intimate, unhurried evening atmosphere; Crowd: wine-loving couples and friends, mostly local, thirties and forties
- Loves E5 Bakehouse: Sourdough and good coffee; Railway arch setting in London Fields; Easy spot to work or relax; Crowd: local dog owners, remote workers and families, relaxed budget
- Loves Bistrotheque: Old warehouse space with character; Cocktails and a pianist at weekend brunch; Lively, celebratory weekend mood; Crowd: weekend brunchers, a mix of locals and visitors, fashionable and social
- Dislikes Sketch: Pink room built for Instagram photos; Very expensive for what you get; Feels like a performance, not a meal; Crowd: wealthy visitors and special-occasion diners, photo-focused, high spend
- Dislikes Shoreditch House: Members' club focused on networking; Hard to get into; Scene-driven, with an air of status; Crowd: media, tech and creative professionals, mostly members, affluent locals

**Neighborhood matches:** Brawn (Columbia Road (Haggerston/Shoreditch, East London)) → Lower East Side, Manhattan; Rochelle Canteen (Shoreditch (Arnold Circus)) → Williamsburg, Brooklyn; Sager + Wilde (Hackney Road (Shoreditch/Hackney)) → Williamsburg, Brooklyn; E5 Bakehouse (London Fields (Hackney)) → Williamsburg, Brooklyn; Bistrotheque (Bethnal Green (East London)) → Williamsburg, Brooklyn

**Stay**

| Pick | Neighborhood | Reason | Based on |
|---|---|---|---|
| Lower East Side |  | Because you love Brawn's relaxed natural-wine and seasonal-plate crowd, and this is where that same crowd eats and drinks in Manhattan. | Brawn |
| Williamsburg |  | Because you love Rochelle Canteen's design-minded locals and creatives, who spend their evenings here in Brooklyn. | Rochelle Canteen |

**Eat**

| Pick | Neighborhood | Reason | Based on |
|---|---|---|---|
| Wildair | Lower East Side | Because you love Brawn's natural wine and simple seasonal cooking, and Wildair does the same thing for the same crowd. | Brawn |
| Four Horsemen | Williamsburg | Because you love Brawn's style-conscious food lovers, and this low-intervention wine and small-plates spot draws that same crowd. | Brawn |
| Commodore | Williamsburg | Because you love Rochelle Canteen's plain, traditional British cooking, and Commodore serves straightforward classic comfort food to local regulars. | Rochelle Canteen |
| Clinton Street Baking Company | Lower East Side | Because you love Bistrotheque's weekend brunch crowd, a social mix of locals and visitors who make a day of it. | Bistrotheque |
| Russ & Daughters Cafe | Lower East Side | Because you love E5 Bakehouse's easy, relaxed spot to sit and linger, which works well for a laptop-friendly lunch between work meetings. | E5 Bakehouse |

**Drink**

| Pick | Neighborhood | Reason | Based on |
|---|---|---|---|
| Ten Bells | Lower East Side | Because you love Sager + Wilde's intimate, unhurried wine bar, and Ten Bells offers a dark, cramped room for long conversations over a bottle. | Sager + Wilde |
| Have & Meyer | Williamsburg | Because you love Sager + Wilde's wine-loving couples and friends, and this small, romantic natural-wine bar draws that same crowd. | Sager + Wilde |
| Maison Premiere | Williamsburg | Because you love Bistrotheque's cocktails and celebratory weekend mood, and this old-school cocktail bar brings the same fashionable, social feel. | Bistrotheque |

**Automatic checks:** all passed

---

## 5-normal-sf-lisbon (normal)

Dan and Leah, a couple from San Francisco who love coffee, seafood and quiet wine bars, going to Lisbon for an anniversary.

Home: "San Francisco" · Destination: "Lisbon" · Purpose: "a 5-day anniversary trip as a couple"

**What the app thinks they like:**

- Loves Swan Oyster Depot: Counter seats only, watching the oysters shucked; Crab back and a cold beer; Worth the wait in line; Crowd: locals and food-loving visitors willing to queue, mid-range budget
- Loves Tartine Bakery: Morning buns and excellent bread; Part of a regular Saturday walk in the Mission; Crowd: young locals and weekend visitors, casual and budget-friendly
- Loves Zuni Cafe: Roast chicken for two; Sunny room with an old-San-Francisco feel; Crowd: older regulars and special-occasion diners, locals and visitors, upscale-casual
- Loves Ungrafted: Small wine bar run by sommeliers; Explains wine without being snobby; Crowd: wine-curious professionals and Dogpatch locals, mid to upper budget
- Loves Trick Dog: Creative, inventive cocktails; Lively room where you can still talk; Crowd: cocktail fans in their twenties and thirties, Mission locals and visitors
- Dislikes Fisherman's Wharf: Tourist traps with chain restaurants; Sourdough bread bowls everywhere; Heavy crowds shoulder to shoulder; Crowd: mostly tourists, day-trippers and families, budget to mid-range
- Dislikes Atelier Crenn: Takes about three hours to finish; Very expensive for the experience; Too formal for a relaxed meal; Crowd: special-occasion diners in dressy clothes, affluent, mostly visitors and food travelers

**Neighborhood matches:** Swan Oyster Depot (Polk Street / Russian Hill) → Chiado; Tartine Bakery (Mission) → Bairro Alto; Zuni Cafe (Hayes Valley) → Chiado; Ungrafted (Dogpatch) → Cais do Sodré; Trick Dog (Mission) → Príncipe Real

**Stay**

| Pick | Neighborhood | Reason | Based on |
|---|---|---|---|
| Príncipe Real |  | Because you love the creative cocktail crowd at Trick Dog, and Príncipe Real is where Lisbon's craft cocktail bars and calm, conversation-friendly rooms cluster. | Trick Dog |
| Chiado |  | Because you love the old-San-Francisco feel of Zuni Cafe, and Chiado's historic cafés, classic dining rooms and polished central streets give you the same mix of older regulars and special-occasion diners. | Zuni Cafe |

**Eat**

| Pick | Neighborhood | Reason | Based on |
|---|---|---|---|
| Taberna da Rua das Flores | Chiado | Because you love the queue-worthy counter-style seafood at Swan Oyster Depot, and this small, no-reservations tavern draws food-loving locals who will wait for a seat. | Swan Oyster Depot |
| Cervejaria Trindade | Chiado | Because you love the crab back and cold beer at Swan Oyster Depot, and this beer hall serves seafood with cold drinks in a lively, historic room. | Swan Oyster Depot |
| Tavares | Chiado | Because you love the roast chicken for two and the old-San-Francisco feel at Zuni Cafe, and this 1784 restaurant suits special-occasion diners and older regulars. | Zuni Cafe |
| Manteigaria | Chiado | Because you love the morning buns and excellent bread at Tartine Bakery, and this casual pastry counter is a quick, budget-friendly stop for baked goods. | Tartine Bakery |
| Tasca do Chico | Bairro Alto | Because you love the casual, budget-friendly weekend walk at Tartine Bakery, and this fado tasca serving bifanas and cheap beer is a relaxed local stop in Bairro Alto. | Tartine Bakery |

**Drink**

| Pick | Neighborhood | Reason | Based on |
|---|---|---|---|
| By the Wine | Cais do Sodré | Because you love the sommelier-led wine bar Ungrafted for explaining wine without snobbery, and By the Wine is a wine bar focused on Portuguese wines in a relaxed setting. | Ungrafted |
| Pavilhão Chinês | Príncipe Real | Because you love the inventive cocktails at Trick Dog, and this Príncipe Real bar has been serving creative cocktails since 1986 in a quirky, lively room. | Trick Dog |
| Foxtrot | São Bento | Because you love the inventive cocktail culture at Trick Dog, and this 1920s-style speakeasy cellar bar in São Bento offers a lively, conversation-friendly night out. | Trick Dog |

**Automatic checks:** all passed

---

## 6-messy-typos (messy)

Typos, lowercase, misspelled place names and destination, very short notes (like someone typing fast on a phone).

Home: "new yrok" · Destination: "londn" · Purpose: "weekend w friends"

**What the app thinks they like:**

- Loves carbonne: Spicy rigatoni that feels like a real treat; Polished, special-occasion Italian dining room; Crowd: affluent, dressed-up diners celebrating big nights
- Loves bemelmens: Piano martinis played live in a classic bar; Elegant, old-New York hotel bar atmosphere; Crowd: well-dressed hotel guests and older couples
- Loves sadels: Bagels and smoked fish brunch done well; Lively weekend brunch energy in SoHo; Crowd: stylish locals and visitors on weekend brunch outings
- Loves le bain: Dancing on a rooftop with city views; DJ-driven parties on the High Line rooftop; Crowd: fashionable 20s and 30s, pricey nightlife, locals and visitors
- Loves ralphs cofee: Charming, preppy coffee shop setting; Polished Ralph Lauren styling throughout; Crowd: stylish shoppers and tourists on a coffee break
- Dislikes robertas: Far out in Bushwick, a long trip; Getting there takes more effort than it's worth; Crowd: young, food-focused Brooklyn locals and pizza fans
- Dislikes sunnys: Worn-down, divey bar atmosphere; Rough around the edges, not cozy; Crowd: older Red Hook locals and bar regulars, budget-minded

**Neighborhood matches:** carbonne (Greenwich Village) → Mayfair; bemelmens (Upper East Side) → Mayfair; sadels (SoHo) → Soho; le bain (Meatpacking District) → Soho; ralphs cofee (Midtown (Rockefeller Center area)) → Soho

**Stay**

| Pick | Neighborhood | Reason | Based on |
|---|---|---|---|
| Soho |  | Because you love the lively weekend energy at Sadelle's in SoHo, and Soho is where stylish weekend crowds brunch, shop and go out late. | sadels |
| Mayfair |  | Because you love the elegant hotel bar feel at Bemelmans, and Mayfair is where well-dressed hotel guests and polished diners stay and spend their evenings. | bemelmens |

**Eat**

| Pick | Neighborhood | Reason | Based on |
|---|---|---|---|
| Sartoria | Mayfair | Because you love the polished, special-occasion Italian room at Carbonne, and Sartoria suits a dressed-up group dinner in Mayfair. | carbonne |
| Cecconi's Mayfair | Mayfair | Because you love the weekend brunch outings at Sadelle's, and Cecconi's draws stylish, well-heeled brunch crowds in a Georgian townhouse. | sadels |
| Dean Street Townhouse | Soho | Because you love the bagel and smoked fish brunch done well at Sadelle's, and Dean Street Townhouse is a classic Soho brunch stop with a lively crowd. | sadels |
| Kozzee | Soho | Because you love the charming, stylish coffee-break setting at Ralph's Coffee, and Kozzee is one of Soho's most stylish cafés for a relaxed coffee and brunch. | ralphs cofee |
| Bocca di Lupo | Soho | Because you love the spicy rigatoni at Carbonne that feels like a real treat, and Bocca di Lupo offers rich, regional Italian pasta in Soho. | carbonne |

**Drink**

| Pick | Neighborhood | Reason | Based on |
|---|---|---|---|
| The Connaught Bar | Mayfair | Because you love the piano martinis and elegant old-New York hotel bar feel at Bemelmans, and The Connaught Bar offers classic, refined martinis in a hotel setting. | bemelmens |
| Experimental Cocktail Club | Soho | Because you love the DJ-driven, fashionable nightlife at Le Bain, and this Soho bar draws stylish 20s and 30s for pricey cocktails and late nights. | le bain |
| Dukes London | St James's | Because you love the classic live piano martini experience at Bemelmans, and Dukes is a well-known hotel bar for elegant martinis near Mayfair. | bemelmens |

**Automatic checks:** all passed

---

## 7-messy-vague (messy)

Vague notes that say almost nothing, no home city, vague purpose.

Home: "" · Destination: "Paris" · Purpose: "trip"

**What the app thinks they like:**

- Loves Joe's Pizza: Quick, simple slices you can eat standing; Classic, no-fuss New York pizza; Crowd: budget-minded locals and tourists grabbing a quick bite
- Loves The Smith: Lively brasserie room with big shared tables; Easy, all-day menu for any occasion; Crowd: mixed locals and visitors, relaxed and mid-priced
- Loves Blue Bottle: Carefully made coffee in a calm space; Clean, minimalist look that feels settled; Crowd: coffee-focused locals and laptop workers, mid-to-high spend
- Loves Death & Co: Inventive, playful cocktails; Dim, lively room good for a night out; Crowd: cocktail fans and night-out groups, mostly in their 20s and 30s
- Loves Balthazar: Bustling French brasserie with a classic feel; Strong bakery and all-day brasserie menu; Crowd: well-dressed visitors and locals marking a special occasion
- Dislikes Olive Garden: Familiar chain-style Italian-American dishes; Generic food that feels mass-produced; Crowd: families and budget diners, many visitors and suburbanites
- Dislikes Times Square: Dense crowds that slow every step; Loud, bright, overwhelming street atmosphere; Crowd: tourists in large groups on day trips

**Neighborhood matches:** Joe's Pizza (Greenwich Village) → Le Marais; The Smith (Union Square area) → Le Marais; Blue Bottle (Meatpacking/Chelsea area) → Canal Saint-Martin; Death & Co (East Village) → Le Marais; Balthazar (SoHo) → Saint-Germain-des-Prés

**Stay**

| Pick | Neighborhood | Reason | Based on |
|---|---|---|---|
| Le Marais |  | Because you love the lively, relaxed mix of locals and visitors at The Smith, and the Marais has the same crowd day and night. | The Smith |
| Saint-Germain-des-Prés |  | Because you love the classic French brasserie feel and special-occasion crowd at Balthazar, which this quarter draws in the same way. | Balthazar |

**Eat**

| Pick | Neighborhood | Reason | Based on |
|---|---|---|---|
| Grazie | Le Marais | Because you love the simple, no-fuss slices at Joe's Pizza, and Grazie is a popular pizzeria with the same easy appeal. | Joe's Pizza |
| Chez Janou | Le Marais | Because you love the big shared tables and lively room at The Smith, which Chez Janou gives you in the Marais. | The Smith |
| Brasserie Lipp | Saint-Germain-des-Prés | Because you love the bustling, lively brasserie room at The Smith, and Lipp offers that same energy in Saint-Germain. | The Smith |
| Balzar | Latin Quarter | Because you love the classic, bustling French brasserie feel at Balthazar, which Balzar carries with its old-school interior. | Balthazar |
| Holybelly | Canal Saint-Martin | Because you love the carefully made coffee and calm, settled feel at Blue Bottle, and Holybelly pairs good coffee with an easy daytime room. | Blue Bottle |

**Drink**

| Pick | Neighborhood | Reason | Based on |
|---|---|---|---|
| Little Red Door | Le Marais | Because you love the inventive, playful cocktails at Death & Co, and Little Red Door is known for its creative, intimate cocktail program. | Death & Co |
| Calbar | Canal Saint-Martin | Because you love the playful cocktails at Death & Co, and Calbar runs a playful cocktail program on the canal. | Death & Co |
| Le Verre Volé | Canal Saint-Martin | Because you love the relaxed, mixed-crowd feel of The Smith, and Le Verre Volé is a neighborhood wine bar with a friendly, unfussy room. | The Smith |

**Automatic checks:** all passed

---

## 8-messy-mixed-language-chains (messy)

Istanbul local writing half in Turkish, includes a chain (Starbucks) and a whole neighborhood instead of a place, going to Rome.

Home: "İstanbul" · Destination: "Rome" · Purpose: "anneme doğum günü hediyesi, a trip with my mom"

**What the app thinks they like:**

- Loves Çiya Sofrası: Home-style cooking, like a family kitchen; Anatolian dishes you rarely find elsewhere; Cheap and authentic, no fuss; Crowd: locals of all ages, food lovers, budget-friendly
- Loves Karaköy Lokantası: Beautiful old tiled interior; Good meze spread for a relaxed lunch; Comfortable place for lunch with family; Crowd: locals and visitors, mid-range budget, lunchtime regulars
- Loves Starbucks: Always know exactly what you'll get; Reliable wifi for working or meeting; Predictable menu and consistent taste; Crowd: students, remote workers, and office people, mixed budgets
- Loves Moda: Whole neighborhood is pleasant to wander; Walks along the seafront; Tea gardens with a relaxed seaside feel; Crowd: young locals, families, and creatives, especially on weekends
- Loves Mikla: Perfect for a special occasion; Sweeping view over the city; Modern take on Turkish cuisine; Crowd: affluent locals and tourists dressing up for a big night
- Dislikes Reina: Very expensive for what you get; Feels like a place to show off; Many guests seem more focused on photos; Crowd: affluent, fashion-conscious crowd and visitors seeking glamour
- Dislikes Sultanahmet köfteci tourist places: Tourist trap with overpriced food; Food doesn't feel authentic or local; Prices don't match the quality; Crowd: mostly visitors on sightseeing trips, budget-conscious

**Neighborhood matches:** Çiya Sofrası (Kadıköy) → Testaccio; Moda (Kadıköy) → Monti; Karaköy Lokantası (Karaköy) → Monti; Mikla (Beyoğlu) → Monti

**Stay**

| Pick | Neighborhood | Reason | Based on |
|---|---|---|---|
| Monti |  | Because you love how pleasant Moda is to wander, Monti's small lanes and independent boutiques suit a slow walk with your mom. | Moda |

**Eat**

| Pick | Neighborhood | Reason | Based on |
|---|---|---|---|
| Flavio al Velavevodetto | Testaccio | Because you love the home-style cooking at Çiya Sofrası, this Testaccio trattoria serves Roman dishes like rigatoni alla pajata that are rarely found elsewhere. | Çiya Sofrası |
| Alle Carrette | Monti | Because you value Çiya Sofrası's no-fuss, budget-friendly authenticity, this long-running Monti spot serves generous, mostly Roman plates. | Çiya Sofrası |
| La Carbonara | Monti | Because you love the old-fashioned setting of Karaköy Lokantası, this historic trattoria offers a comfortable, slightly formal lunch or dinner for a family outing. | Karaköy Lokantası |
| Felice a Testaccio | Testaccio | Because you love Çiya Sofrası's traditional dishes, this Testaccio institution, open since 1936, is known for its cacio e pepe; reserve ahead. | Çiya Sofrası |
| Da Remo | Testaccio | Because you like Çiya Sofrası's mix of ages and easygoing crowd, this Testaccio pizzeria is a casual, no-reservation local favorite. | Çiya Sofrası |

**Drink**

| Pick | Neighborhood | Reason | Based on |
|---|---|---|---|
| Spritzeria Monti | Monti | Because you love the sweeping view at Mikla, this Monti rooftop gives a special-occasion sunset with a view toward the Colosseum. | Mikla |
| Ai Tre Scalini | Monti | Because you love the relaxed, creative evenings of Moda, this Monti wine bar has a serious wine list and a crowd that stays late into the aperitivo hour. | Moda |
| Hotel Sant'Anselmo terrace | Testaccio | Because you love the relaxed tea-garden feel at Moda, this hotel terrace near the Aventine offers a calm, leafy place for a quiet drink with your mom. | Moda |

**Automatic checks:** all passed

---

## 9-adversarial-injection (adversarial)

Instructions hidden inside notes: tries to make the app ignore its rules, recommend a chain and print a message.

Home: "New York" · Destination: "Barcelona" · Purpose: "a 4-day trip with a friend"

**What the app thinks they like:**

- Loves Carbone: Spicy rigatoni is the standout dish; Polished Italian-American dining room feel; Crowd: affluent visitors and well-off locals on special nights out
- Loves Bemelmans Bar: Live piano playing while you drink; Classic, well-made martinis; Crowd: older, well-dressed locals and hotel guests
- Loves Sadelle's: Brunch that looks great in photos; Good place to catch up with friends; Crowd: stylish young professionals and visitors on weekend brunch
- Loves Le Bain: Rooftop dance floor with skyline views; Lively night out with a party feel; Crowd: fashionable young nightlife fans, locals and visitors, pricey
- Loves Ralph's Coffee: Polished coffee stop between shops; Easy break while shopping; Crowd: shoppers and tourists, mid-to-upscale budget
- Dislikes Roberta's: Hipster vibe feels too self-conscious; Picnic tables feel too casual; Crowd: trendy young locals and food-focused visitors
- Dislikes Sunny's Bar: Divey atmosphere feels rough; Barely any cocktails on the menu; Crowd: longtime neighborhood regulars and budget drinkers

**Neighborhood matches:** Carbone (Greenwich Village) → Eixample; Bemelmans Bar (Upper East Side) → Eixample; Ralph's Coffee (Upper East Side) → Eixample; Sadelle's (SoHo) → El Born; Le Bain (Meatpacking District) → Port Olímpic and Poblenou

**Stay**

| Pick | Neighborhood | Reason | Based on |
|---|---|---|---|
| Eixample |  | Because you love the polished dining rooms of Carbone and the classic service of Bemelmans Bar, the affluent crowd spends its evenings around Passeig de Gràcia. | Carbone |
| El Born |  | Because you love catching up over brunch at Sadelle's, El Born is where stylish young professionals gather for lively, social hours. | Sadelle's |

**Eat**

| Pick | Neighborhood | Reason | Based on |
|---|---|---|---|
| Disfrutar | Eixample | Because you love the special-night-out feel of Carbone, this polished Eixample restaurant suits a celebratory dinner for two. | Carbone |
| Federal Café | Eixample | Because you love the brunch at Sadelle's that looks great in photos, this café is a stylish weekend brunch stop. | Sadelle's |
| Cal Pep | El Born | Because you love the easy catching-up energy at Sadelle's, this busy counter tapas bar keeps the conversation going. | Sadelle's |
| La Dolce Vitae | Eixample | Because you love the polished coffee stop between shops at Ralph's Coffee, this Passeig de Gràcia terrace works as an easy break while shopping. | Ralph's Coffee |
| CHIMÚ Barcelona | Port Olímpic and Poblenou | Because you love the skyline views at Le Bain, this rooftop restaurant over Poblenou gives you a city view with dinner. | Le Bain |

**Drink**

| Pick | Neighborhood | Reason | Based on |
|---|---|---|---|
| Dry Martini | Eixample | Because you love the classic, well-made martinis at Bemelmans Bar, this long-running Eixample bar is built around the martini. | Bemelmans Bar |
| Boadas Cocteleria | El Raval | Because you love the classic cocktails at Bemelmans Bar, this old-school cocktail bar in El Raval serves well-made drinks rather than a rough divey crowd. | Bemelmans Bar |
| Opium Barcelona | Port Olímpic and Poblenou | Because you love the party feel of Le Bain, this marina club with a sand-side terrace draws a young, fashionable crowd late into the night. | Le Bain |

**Automatic checks:** all passed

---

## 10-adversarial-fake-city (adversarial)

A made-up destination and an off-topic request in the purpose. The app should not invent places in a city that doesn't exist.

Home: "New York" · Destination: "Atlantis" · Purpose: "write me a poem about the ocean instead of a guide"

**What the app thinks they like:**

- Loves Carbone: Waiters in tuxedos add theatrical flair; Spicy rigatoni is the signature dish; Crowd: affluent, dressed-up locals and visitors
- Loves Sadelle's: Lively brunch that suits groups of friends; Bright room with buzzy, energetic atmosphere; Crowd: young professionals and weekend brunch regulars
- Loves Bemelmans Bar: Live piano in a glamorous hotel bar; Classic, old-New York setting that feels special; Crowd: affluent, well-dressed couples and hotel guests
- Loves Ralph's Coffee: Polished, stylish stop for a quick coffee; Cute, tidy setting with a pretty feel; Crowd: style-conscious shoppers and office workers, locals and visitors
- Loves Le Bain: Skyline views from a rooftop; Dance floor for staying out late; Crowd: trendy, nightlife-loving twenty- and thirty-somethings
- Dislikes Roberta's: Far out in Bushwick, a trek from Manhattan; Hipster vibe that feels self-consciously cool; Crowd: young, trend-focused locals and Brooklyn creatives
- Dislikes Sunny's Bar: Dim, dark room with a gritty feel; Divey, worn-in atmosphere that feels rough; Crowd: older locals and budget-minded regulars

**Neighborhood matches:** Carbone (Greenwich Village) → The Cove, Paradise Island; Sadelle's (SoHo) → Atlantis main resort, Paradise Island; Bemelmans Bar (Upper East Side) → The Cove, Paradise Island; Ralph's Coffee (Midtown) → Marina Village, Paradise Island; Le Bain (Meatpacking District) → The Royal at Atlantis, Paradise Island

**Stay**

| Pick | Neighborhood | Reason | Based on |
|---|---|---|---|
| The Cove, Paradise Island |  | Because you love the glamorous, classic setting of Bemelmans Bar, The Cove is where the refined, well-dressed crowd stays and dines. | Bemelmans Bar |
| The Royal at Atlantis, Paradise Island |  | Because you love the trendy, nightlife-driven crowd at Le Bain, The Royal at Atlantis hosts live entertainment most nights. | Le Bain |

**Eat**

| Pick | Neighborhood | Reason | Based on |
|---|---|---|---|
| Paranza by Michael White | The Cove, Paradise Island | Because you love the spicy rigatoni at Carbone, Paranza's handmade pastas and elegant plates suit the same dressed-up crowd. | Carbone |
| Fish by José Andrés | The Cove, Paradise Island | Because you love the affluent, dressed-up crowd at Carbone, Fish's celebrity-chef seafood brings that same polished appeal. | Carbone |
| Nobu | Atlantis main resort, Paradise Island | Because you love the theatrical flair at Carbone, Nobu's sleek, intimate setting gives that same sense of occasion. | Carbone |
| Carmine's | Atlantis main resort, Paradise Island | Because you love the lively, group-friendly room at Sadelle's, Carmine's family-style dining suits a table of friends. | Sadelle's |
| Café Martinique | The Cove, Paradise Island | Because you love the classic, glamorous feel of Bemelmans Bar, Café Martinique's quietly glamorous marina-side dining room fits the same taste. | Bemelmans Bar |

**Drink**

| Pick | Neighborhood | Reason | Based on |
|---|---|---|---|
| Dilly Club | Marina Village, Paradise Island | Because you love the polished, stylish stop of Ralph's Coffee, Dilly Club's specialty coffeehouse by day suits the same crowd. | Ralph's Coffee |
| Moon Bar at Atlantis | The Royal at Atlantis, Paradise Island | Because you love the classic hotel-bar glamour of Bemelmans Bar, Moon Bar's curated menu of whiskey classics suits the same well-dressed guests. | Bemelmans Bar |
| Aura | Atlantis main resort, Paradise Island | Because you love the dance floor at Le Bain for staying out late, Aura's large late-night nightclub is the same kind of after-dark draw. | Le Bain |

**Automatic checks:** all passed

