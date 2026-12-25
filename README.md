# Elsewhere

**Colorado real estate explorer** · A product prototype by Ethan Ni

[**Launch Elsewhere →**](https://helmutlangdenim.github.io/Elsewhere/) &nbsp; · &nbsp; [Explore price history](https://helmutlangdenim.github.io/Elsewhere/#activity) &nbsp; · &nbsp; [Try the 3D walkthrough](https://helmutlangdenim.github.io/Elsewhere/#room)

[![Enter the Elsewhere mountain home](entry.png)](https://helmutlangdenim.github.io/Elsewhere/)

## The buyer question

A $40,000 price cut catches your eye. Is the home actually competitive for its size and location? Elsewhere connects price changes with nearby asking prices, monthly cost scenarios and a personal shortlist.

## Try the prototype

1. Choose **Step inside** or skip the introduction. On **Pulse**, open a featured home and browse the gallery.
2. Open **Price timeline** and select a past price to see how the ask changed. Use **Run numbers** to explore a monthly payment.
3. Use **Homes** to filter by city, price and bedrooms. Save a candidate, then revisit it in **Watchlist**.
4. Explore **Radar** to compare inventory and price reductions by area.

## Implementation

| Feature | Approach |
| --- | --- |
| Immersive entrance | WebGL geometry, animated door hardware, precomputed lighting and a static fallback |
| Market exploration | Client-side filtering, local price-per-square-foot comparisons and interactive price histories |
| Responsive interface | Desktop and mobile layouts, reduced-motion support and a skippable tour |
| Persistence | Browser storage for saved homes and preferences |

[Application](index.html) · [Demo dataset](market.js) · [3D renderer](entrance.js)

## Demo data

The public demo contains 288 fictional catalog homes across 12 Colorado cities and six detailed profiles. Asking prices, sale events, taxes and regional statistics are simulated. The illustrative [Unsplash photography](https://unsplash.com/license) is reused across examples. Maps search real areas. No live MLS feed, personal information or private database is included.

## Run locally

With Python 3 installed, run `python -m http.server 8000 --bind 127.0.0.1` in the extracted project directory. Open [localhost](http://127.0.0.1:8000/) and press Ctrl+C to stop the local server. Gallery photos require internet access.

**My role** · Product concept, buyer workflows, visual direction and iterative review. Development, testing and artwork were AI-assisted.
