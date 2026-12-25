# Elsewhere

**Colorado real estate explorer** · A product prototype by Ethan Ni

[**Launch Elsewhere →**](https://helmutlangdenim.github.io/Elsewhere/) · [Explore price history](https://helmutlangdenim.github.io/Elsewhere/#activity) · [Try the 3D walkthrough](https://helmutlangdenim.github.io/Elsewhere/#room)

Elsewhere brings the price-history charts familiar from resale marketplaces to home search. A listing might advertise a $40,000 cut after a $30,000 increase. The timeline shows both moves, so buyers can see that the home is only $10,000 below its original ask. They can then weigh that history against nearby asking prices and their estimated monthly costs before deciding whether to take a closer look.

[![Enter the Elsewhere mountain home](entry.png)](https://helmutlangdenim.github.io/Elsewhere/)

## Who Elsewhere is for

A home drops from $525,000 to $485,000. Is it a good deal, or was it priced too high to begin with? Elsewhere helps two kinds of buyers decide which homes deserve a closer look.

**First-time homebuyers** can see when a price cut brings a home within reach. Set a $500,000 limit in **Homes**, check how the asking price has changed, then use **Run numbers** to see how different down payments affect the estimated monthly cost. Save the homes that fit your budget to **Watchlist**.

**Real estate investors** can use **Pulse** to spot reductions and **Price timeline** to distinguish a one-time cut from repeated drops. Compare the current ask per square foot with similar homes in the same ZIP code. A $40,000 cut might still leave a property above the local median. That comparison helps narrow the shortlist before researching rents, repairs and operating costs.

## Try the prototype

1. Choose **Step inside** or skip the introduction. On **Pulse**, open a featured home and browse the gallery.
2. Open **Price timeline** and select a past price to see how the ask changed. Use **Run numbers** to explore a monthly payment.
3. Use **Homes** to filter by city, price and bedrooms. Save a candidate, then revisit it in **Watchlist**.
4. Explore **Radar** to compare inventory and price reductions by area.

## Product Strategy & Development

Elsewhere explores how real estate discovery can move beyond browsing listings toward informed decision-making. Inspired by the pricing transparency of platforms like StockX, the project brings historical pricing, market comparisons and affordability analysis into a single experience.

### Core Development Principles

- **Product differentiation:** Develop an opportunity-focused alternative to traditional real estate browsing platforms.
- **Consumer understanding:** Address the financial uncertainty of first-time homebuyers and the opportunity-screening needs of real estate investors.
- **Data-driven decision-making:** Provide accessible visualizations that help users evaluate price movements, affordability and local market conditions.
- **Brand identity and user experience:** Establish a distinctive visual identity that combines architectural aesthetics with approachable, functional technology.
- **Iterative product development:** Continuously evaluate functionality, identify shortcomings and refine the experience through prototype testing.
- **Digital execution:** Translate a product concept into a functional, publicly accessible application using AI-assisted development and GitHub.

## My Role

As the creator of Elsewhere, I lead the product vision, audience definition, competitive positioning, feature prioritization, visual direction and iterative review. Development, testing and artwork are AI-assisted.

The project represents an ongoing exploration of the intersection between business, marketing, consumer behavior, technology and digital product development.

## Future Development

- Licensed real estate data integration
- Expanded historical pricing and market analytics
- Personalized opportunity discovery
- User testing and experience optimization
- Improved photorealistic 3D environments
- Scalable application infrastructure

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
