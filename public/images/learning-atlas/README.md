# What You'll Learn — subject visuals

Photographs here are AI-generated ILLUSTRATIVE images (Canva image generator), not photos of
real CapFolio students, staff or sessions. AVIF + JPEG, wired up in `src/data/atlas.js`.

Present:
- `personal-finance-planning-{800,1200}.{avif,jpg}` (1:1 crop — laptop brand mark cropped out)
- `indian-stock-market-analyst-{900,1600}.{avif,jpg}` (4:3)

PENDING — these three subjects currently show an on-brand illustrative line-art plate
(`src/components/AtlasPlate.jsx`) because image-generation credits ran out:
- Equity & Derivatives, Global Forex, Risk Management

To add a photo: save `<name>-900.{avif,jpg}` and `<name>-1600.{avif,jpg}` (4:3, subject centred —
the desktop frame crops to portrait) and in `src/data/atlas.js` set
`image: photo('<name>', 1600, 1200)` for that subject and update its `alt`.

Prompts (shared style: photorealistic premium editorial photograph, natural daylight, shallow
depth of field, neutral palette with subtle green accents, no text, no logos, no watermark):
1. `equity-derivatives-educator` — an Indian financial educator at a large display explaining a
   market chart to three adult learners seated in the foreground, slightly out of focus.
2. `global-forex-analyst` — a young professional seen over the shoulder studying currency-market
   line charts across two monitors in a calm, modern workspace.
3. `risk-management-mentor` — a mentor and a young adult learner side by side reviewing a printed
   trading plan, the mentor pointing at a line on the page.
