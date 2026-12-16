# Hero learner photographs

Five AI-generated photographic cut-outs (Canva image generation + background removal),
each a separate transparent asset so it can be positioned and animated on its own.
`.webp` is served first; `.png` is the fallback. Images are trimmed to the figure.

| File | Pose | Size |
| --- | --- | --- |
| hero-walking-learner | walking left → right with backpack | 552×1000 |
| hero-laptop-learner | seated on the ground, laptop on lap | 1000×708 |
| hero-seated-learner | seated on the top edge of the "F", legs hanging | 587×1000 |
| hero-standing-learner | standing, holding a tablet | 297×1000 |
| hero-reading-learner | cross-legged with a laptop | 774×1000 |

These people are AI-generated. Do not present them as actual CapFolio students or staff.
To replace one, keep the filename and update `width` / `height` in `src/components/Hero.jsx`
(the seated learner's seat line sits at ~60% of its height; see `.fig--top` in `index.css`).
