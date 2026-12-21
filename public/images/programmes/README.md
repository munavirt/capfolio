# Programme photographs

AI-generated ILLUSTRATIVE photographs (Canva image generator). The people shown are not
real CapFolio students, mentors or staff — never caption or present them as such.
Replace with authentic CapFolio photography when available.

Each image ships as AVIF + JPEG at 800w and 1280w (16:9), wired up in `src/data/programmes.js`:

- `beginner-programme-learning-{800,1280}.{avif,jpg}` — learner writing notes beside a laptop in a bright classroom
- `market-learners-mentor-chart-{800,1280}.{avif,jpg}` — mentor pointing to a candlestick chart while a learner takes notes
- `live-trading-hub-group-session-{800,1280}.{avif,jpg}` — mentor and small group in discussion, market chart on the wall screen

To replace: export 16:9 photos at the same names and sizes (macOS:
`sips --resampleWidth 1280 -s format avif in.jpg --out name-1280.avif`). Update `alt` in the data file.
