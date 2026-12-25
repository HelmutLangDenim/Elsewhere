# Elsewhere

**A Colorado home search prototype by Ethan Ni** · Product design and development · JavaScript, WebGL, SVG

[**Launch the interactive prototype →**](https://helmutlangdenim.github.io/Elsewhere/) &nbsp; · &nbsp; [Jump to the price comparison](https://helmutlangdenim.github.io/Elsewhere/#activity)

[![Timber and stone entrance to the Elsewhere concept home](entry.png)](https://helmutlangdenim.github.io/Elsewhere/)

## The idea

A price cut is easy to spot. What matters to a buyer is how that cut fits into the home's history. Elsewhere brings the current ask, the change since January and the price per square foot into one view. The design pairs the feel of a home tour with the price history you might expect from a resale marketplace.

## Try it in 30 seconds

1. Choose **Step inside** for the 3D walkthrough or **Skip intro** to go straight to the market.
2. Compare **Aspen Ridge** with **Juniper Court**. Both finish below $500,000, but the smaller home costs more per square foot.
3. Select **Canyon House** to see a midyear price increase followed by two cuts. Save a home and open **Saved** to narrow the list.

## Design and engineering

| Decision | Implementation |
| --- | --- |
| Make the entrance optional | A skippable WebGL scene with two camera paths, a static fallback and reduced-motion support |
| Keep comparisons readable | An SVG chart labels each monthly ask and exposes the values as text to screen readers. Each chart scales to its own range. |
| Keep the demo private for visitors | Favorites stay in browser storage when available. No account or backend is required. |
| Keep the walkthrough responsive | Precomputed lighting, a capped rendering resolution and graphics cleanup after the tour |

## Explore the code

Start with [market.js](market.js) for the data, calculations, chart and watchlist. [entrance.js](entrance.js) contains the rendering code and baked lighting data. [index.html](index.html) connects the two experiences.

To run locally, download and extract the repository. From that folder, run `python -m http.server 8000 --bind 127.0.0.1` with Python 3 installed. This serves the files only on your computer. Open [localhost](http://127.0.0.1:8000/) and press Ctrl+C in the terminal to stop the server.

## Scope

This public prototype uses three fictional properties, six illustrative asking prices per home and concept imagery. It has no live MLS connection. The walkthrough illustrates the product experience and does not depict a listed property.

I directed the product concept, buyer workflows and visual revisions, using AI-assisted development for implementation, testing and imagery.

