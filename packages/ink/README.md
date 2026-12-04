# @openmathesis/ink

Handwriting for answers (PLAN.md section 9): the stroke model, rasterizing a symbol, the small symbol
classifier and its forward pass, synthetic handwriting for training, reading a number in a box under the
constraint of the answer type (Ink A), reading a free-form line into LaTeX (Ink B), personal prototypes,
and the format of collected samples. Pure TypeScript: the caller passes the strokes, the clock and a
seeded RNG. Training lives in `tools/ink` (`pnpm ink`).

Documentation: [docs/architecture/ink.md](../../docs/architecture/ink.md) and the design with every
constant in [docs/specs/ink.md](../../docs/specs/ink.md).
