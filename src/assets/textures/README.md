# Textures

Pre-rendered once from the SVG filters this site used to compute in the browser on every load
(`feTurbulence`, plus `feDiffuseLighting` for the stone):

- `stone.webp`  — fractalNoise baseFrequency 0.006 0.011, 5 octaves, seed 11, diffuse light #D4A95C (1600 x 1600).
- `paper.webp`  — fractalNoise baseFrequency 0.02 0.5, 2 octaves, seed 3, tinted by a colour matrix (768 x 768, seamless tile).
- `grain.webp`  — fractalNoise baseFrequency 0.9, 3 octaves, desaturated (256 x 256, seamless tile).

Why they are images: a lighting filter over a whole section is expensive, and some GPUs split it into blocks
and draw a 1px seam where the blocks meet (a hairline across the page). Static images cost nothing and have no seams.
