# Sponsor Memo: Taste Passport

**Esra Karamanci (ek2750)** · [Live app](https://taste-passport-7jya.onrender.com) · [Product Page](https://building-with-ai-f26.github.io/ek2750-taste-passport/)

## My call: Pause

I'm pausing Taste Passport. It works well in cities the internet knows well, but not yet in cities with less written about them. Fixing that would take local knowledge that the AI doesn't have today, not a bigger model or a bigger budget.

## What worked

In cities like London and Los Angeles, my testers rated their guides 7.5 to 8 out of 10, above my target of 7. In Build 4, I scored the app on a fixed set of 10 test inputs. The score went from 38/48 to 46/48 after I made the AI check every pick against the places each person said they dislike.

## Why I'm pausing

Being from Istanbul, I realized that the app is only as good as what the internet knows about a city. The app learns what you love about your places at home and finds similar places in the city you're visiting. For New York, London and Tokyo, there's so much written online that the picks felt like places I'd actually go. For Istanbul, they didn't. The AI left out whole neighborhoods like Bebek and Etiler, and its picks leaned toward the places tourists already go, not the ones locals love. My friend Selin, who is also from Istanbul, rated an early version 5.5 out of 10.

I tried spending more to fix this, and it didn't help much:

| Setup | Cost per guide | Istanbul |
| :--- | :--- | :--- |
| Claude Haiku + 1 web search (current) | about $0.06 | weak |
| Claude Sonnet + 1 web search | about $0.16 | only slightly better |
| Claude Sonnet + 3 web searches | about $0.23–0.40 | not clearly better |

The higher cost on its own wouldn't stop me, since even $0.40 is small next to the cost of a trip. What stops me is that a bigger model still only knows what's online, and most of that is in English. In Istanbul, many of the best local places are written about in Turkish, shared on Instagram, or just known through friends. Cities like that are where a guide like this would help most, because travelers can't easily find good places there on their own.

## What would make me restart

1. **More time.** Fixing this is a bigger project than the six weeks allowed, and I'd need real time to invest in it.
2. **Better sources than the open web.** Instead of a bigger model, I'd connect the app to places where people actually share what they love:
   - **Beli:** connecting people's own Beli accounts would bring in the places they've already saved and rated, so they wouldn't have to type them in. It would also show what locals rate highly in the city they're visiting. My pod suggested this early on. Beli doesn't offer a public way to connect yet, so this would depend on an API or a partnership.
   - **Instagram, X and Reddit:** this is where locals post about new places, often in their own language. Each one limits or charges for access to its data, so this would also mean some cost or approval.
   - **Google reviews in the local language:** the app's existing Google connection can already reach these, so this would be the easiest place to start.
3. **Domain expertise.** People who live in less-covered cities, to judge whether the picks are actually good.

## Cost of pausing

Keeping the app live while it's paused costs $0 a month. Hosting (Render), the database (Supabase) and the place photos (a Google free trial that can't charge my card) are all on free plans. The AI key has an $8 limit and expires on February 18, and I'll only renew it if I restart. Over the six weeks, I spent about $5 on AI calls, plus my Claude subscription and about 16.5 hours of my time.
