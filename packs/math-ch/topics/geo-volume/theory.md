---
topic: geo.volume
title: Volume and surface area
title_de: Volumen und Oberfläche
area: MA.2
years: [6, 9]
lp21: [MA.2.A.3, MA.3.A.2]
skills: [geo.cuboid.volume, geo.cuboid.surface, geo.prism.volume, geo.cylinder]
status: draft
---

## 1. The mathematics

The volume (Volumen, Rauminhalt) of a solid is the number of unit cubes that fill it; the surface area
(Oberfläche) is the area of all its faces together, what you would need to wrap it.

- **Cuboid (Quader).** With edges a, b, c: one layer on the base holds a · b unit cubes, and there are
  c layers, so V = a · b · c. A cube (Würfel) with edge a: V = a³. The surface consists of three pairs of
  equal rectangles: S = 2 · (ab + ac + bc); for a cube S = 6a².
- **Units.** 1 cm³ is a cube of edge 1 cm. 1 dm³ = 10 · 10 · 10 cm³ = 1000 cm³ = 1 l; 1 cm³ = 1 ml;
  1 m³ = 1000 dm³ = 1000 l. All edges must be in the same unit before multiplying.
- **Prism (Prisma).** Any solid with two equal, parallel base faces (Grundfläche G) joined by
  rectangles. The layer argument still works: V = G · h, where h is the height of the prism (the
  distance between the two bases). For a triangular prism G = g · h_g / 2.
- **Cylinder (Zylinder).** A prism with a circle as base: V = π r² h. Its side (Mantel) unrolls to a
  rectangle of width 2πr (the circumference) and height h: M = 2πrh. Surface S = 2πr² + 2πrh.
- **Doubling.** Doubling every edge multiplies the volume by 8 and the surface by 4 (link to
  `geo.similarity`).

## 2. Place in the curriculum

- **Before:** counting cube buildings (`geo.cubes.count`); area of rectangles (`geo.rect.area`); nets
  (`geo.nets`) for the surface; area of triangles (`geo.triangle.area`) for prisms; circle area
  (`geo.circle.area`) for the cylinder; units of volume (`qty.volume.units`, 6.6, built on this topic).
- **After:** pyramid, cone and sphere (extended, year 9, not yet skills); density and mass in Natur und
  Technik; rates such as flow in l/min; similarity of solids.
- **School year:** cuboid volume year 6, cuboid surface 6–7, prisms 7–8, cylinder 8–9 (curriculum
  notes: "6 (cuboid), 7–8 (prisms, cylinders)"). *(check)*
- **LP21:** MA.2.A.3 (calculating lengths, areas, volumes), MA.3.A.2 (units) *(check the step letters)*.
- **Tier:** cuboid and prism basic; cylinder basic in year 8–9 *(check: in some cantons Erweiterung)*.

## 3. How understanding develops

1. Count unit cubes in a full cuboid built of cubes, layer by layer.
2. V = a · b · c with whole centimetres; cube a³.
3. Missing edge: V and two edges given. Volume in litres (dm edges) and in ml.
4. Surface of a cuboid from a net, then from a drawing; open box without lid.
5. Edges in mixed units (cm and dm); decimals of one place.
6. Triangular prism with a right-angled base, then any triangle with its height drawn; prisms with an
   L-shaped base (composite area).
7. Cylinder: volume, Mantel, surface, capacity in litres.

Stages 1–3 and 5 belong to `geo.cuboid.volume`, 4 to `geo.cuboid.surface`, 6 to `geo.prism.volume`,
7 to `geo.cylinder`.

**Item families (planned).** All answers are `number`; the unit stands next to the box (cm³, dm³, l,
cm², m²). The solid is a `solid` scene with labels a b c (or r h), "?" on an asked edge.

- `geo.cuboid.volume`: (1) a cube building of a full cuboid (`cubes`), "how many cubes?"; (2) cuboid with
  a, b, c from 2 to 12 cm, V in cm³; (3) missing edge: V = 360 cm³, a = 6, b = 5, c = ?; (4) aquarium or
  box in dm, answer in litres; (5) extended: edges in mixed units or with one decimal (2.5 dm), answer in
  the stated unit.
- `geo.cuboid.surface`: (1) a net (`solid` with `net: true`) with labelled edges, S in cm²; (2) cuboid
  drawing, S; (3) cube from its edge, or edge from S = 150 cm²; (4) open box (no lid): five faces;
  (5) extended: paint for a room (four walls and ceiling, one window subtracted).
- `geo.prism.volume`: (1) triangular prism with a right-angled base, legs and length given; (2) any
  triangle base with g and h_g drawn, slanted side also labelled (a distractor); (3) base area G given as
  a number, V or h asked; (4) extended: L-shaped or trapezoid base on a squared `figure` plus length.
- `geo.cylinder`: (1) V from r and h; (2) V from the diameter d; (3) Mantel area; (4) surface; (5)
  capacity in litres of a tank or a can in cm, answer in l or dl; (6) extended: h from V and r.

**π and rounding.** As in `geo.circle`: π = 3.14, always stated in the prompt ("Rechne mit
π = 3.14"); r is a whole number (1–6, 10) and h whole, so every result is exact with at most two
decimals (r = 3, h = 10: V = 282.6 cm³). No tolerance is needed; the answer is a `number` without a
`places` rule, so 282.60 is accepted. A tolerance answer (PLAN.md 7.4) would allow the π key later.

## 4. Models and representations

| Model | Scene | Shows well | Breaks down |
|---|---|---|---|
| Cube building filling a box | `cubes` | Volume as counting cubes in layers | Only small whole numbers |
| Oblique drawing with labelled edges | `solid` (cuboid, prism, cylinder) | Which length is which | Hidden edges and depth are hard to read for some students |
| Net of a cuboid | `solid` with `net: true` | Surface as six rectangles in three pairs | Only cube and cuboid nets exist |
| Base face on squared paper | `figure` | G for prisms with an odd base | The third dimension is only stated |
| 1 dm³ cube and a litre carton | text, `cubes` | 1 dm³ = 1 l | — |

## 5. Strategies and procedures

- **Layers first:** "How many cubes on the floor? How many layers?" Then V = G · h for every prism.
- **Same unit:** convert all edges into one unit before multiplying; convert the result afterwards only
  if asked (1 dm³ = 1 l).
- **Surface:** list the three different faces, compute each, double the sum; for an open box drop one.
- **Missing edge:** V divided by the product of the other two (or by G).
- **Size check:** a shoebox is about 6 l, a classroom about 200 m³.

## 6. Typical mistakes

| Tag | Example | Thinking behind it | What helps |
|---|---|---|---|
| `geo.cuboid.volume.added` | 4, 5, 6 cm → 15 cm³ | Adds the edges like a perimeter | Cube building: count the cubes |
| `geo.cuboid.volume.base-only` | 4, 5, 6 cm → 20 cm³ | Stops after the first layer | "How many layers?" |
| `geo.cuboid.volume.mixed-units` | 2 dm, 5 cm, 4 cm → 40 cm³ | Multiplies numbers without converting | Write every edge in cm first |
| `qty.volume.units.factor-ten` | 3 dm³ = 30 l or 3500 cm³ = 35 dm³ | Uses 10 or 100 as for lengths or areas | A 1 dm³ cube holds 10 · 10 · 10 small cubes |
| `geo.cuboid.surface.no-double` | 2, 3, 4 → 26 cm² | Counts each of the three faces once | The net: six faces |
| `geo.cuboid.surface.volume` | 2, 3, 4 → 24 cm² | Computes the volume | Wrapping paper versus filling |
| `geo.cuboid.surface.lid-counted` | Open box 2, 3, 4 (h) → 52 cm² | Ignores that the lid is missing | Draw the open box's net |
| `geo.prism.volume.no-half` | Legs 3 and 4, length 10 → 120 cm³ | Forgets the half in the triangle area | The prism is half a cuboid |
| `geo.prism.volume.slant-side` | g = 6, h_g = 4, side 5, length 10 → 150 cm³ | Uses the labelled slanted side as the triangle height | Height means at a right angle |
| `geo.cylinder.diameter-as-radius` | d = 4, h = 10 → 502.4 cm³ | Puts d where r belongs | Mark r on the picture first |
| `geo.cylinder.r-doubled` | r = 3, h = 10 → 188.4 cm³ | Writes r² as 2r: π · 2r · h | r² = r · r |
| `geo.cylinder.mantle-radius` | r = 3, h = 10, M → 94.2 cm² | Takes π · r as the circumference | Unroll the label of a can: its width is the circumference |
| `geo.cylinder.one-base` | r = 3, h = 10, S → 216.66 cm² | Counts only one circle | A closed can has a bottom and a lid |

Rules (edges a, b, c; open side c is the height; prism legs or g, h_g, slanted side s, length l;
cylinder r, d = 2r, h, π = 3.14):

- `volume.added`: a + b + c. `volume.base-only`: a · b (the two edges of the drawn base).
- `volume.mixed-units`: product of the numbers as given, only when units differ.
- `qty.volume.units.factor-ten`: the conversion with factor 10 and with 100 (two bug values).
- `surface.no-double`: ab + ac + bc. `surface.volume`: abc. `surface.lid-counted`: 2(ab + ac + bc) for
  an open box (correct ab + 2ac + 2bc).
- `prism.no-half`: 2 · correct. `prism.slant-side`: s · g / 2 · l, only when s ≠ h_g.
- `cylinder.diameter-as-radius`: π d² h (only when d is given). `cylinder.r-doubled`: π · 2r · h, only
  when r ≠ 2. `cylinder.mantle-radius`: π r h. `cylinder.one-base`: πr² + 2πrh.

## 7. Good problems

- **Numbers.** Cuboid edges 2–12 cm, volumes up to 1000; litres from dm edges (aquarium 6 × 3 × 4 dm =
  72 l). Prism lengths 5–20 with an even leg product. Cylinder r 1–6 or 10, h 2–20.
- **Avoid.** A cube when a cuboid is asked (edges all equal hide mistakes); r = 2 in cylinder items
  (r² = 2r); edges that make the volume a round 1000 too often; unrealistic sizes (a 3 cm aquarium).
- **Surface forms.** Picture with labels; net; table (a, b, c, V with one gap); word problem.
- **Contexts.** Milk carton (1 l = 1 dm³), Znüni box, aquarium, sandpit (m³ of sand), snow on a roof,
  Ovo tin and drinking glass (cylinder), Toblerone box (triangular prism), packing a removal box.

## 8. Ways to explain it

**A. Layers.** "Fill the floor of the box with cubes: 4 rows of 5 is 20. Each layer is 20 cubes, and
6 layers fit: 120 cubes. Every prism works like this: floor area times height."

**B. Wrapping.** "The surface is the paper you need to wrap a present. Unfold the box: front and back,
left and right, top and bottom. Three different rectangles, each twice."

**C. Unroll the can.** "Cut the label of a tin can and flatten it: a rectangle. Its height is the can's
height, its width is once round the circle, the circumference 2πr."

## 9. Vocabulary

| EN | DE | FR | IT | RM *(check all)* |
|---|---|---|---|---|
| volume | Volumen, Rauminhalt | volume | volume | volumen |
| surface area | Oberfläche | aire totale (surface) | superficie totale | surfatscha |
| cuboid | Quader | pavé droit (parallélépipède rectangle) | parallelepipedo rettangolo | quader |
| cube | Würfel | cube | cubo | cub |
| prism | Prisma | prisme | prisma | prisma |
| cylinder | Zylinder | cylindre | cilindro | cilinder |
| base (face) | Grundfläche | base (aire de la base) | base (area di base) | surfatscha da basa |
| height | Höhe | hauteur | altezza | autezza |
| lateral surface | Mantel(fläche) | surface latérale | superficie laterale | surfatscha laterala |
| edge | Kante | arête | spigolo | ur |
| net | Netz | patron (développement) | sviluppo | rait |
| litre | Liter | litre | litro | liter |

## 10. Open questions and sources

- Pyramid, cone and sphere are in LP21 cycle 3 (extended, year 9 *(check)*) but have no skill. The
  `solid` scene draws them already; a skill `geo.pyramid-cone` (volume = G · h / 3) could follow.
- Cylinder: basic or extended, year 8 or 9? The skill sits at 8.8 with `geo.circle.area` (8.4) as
  prerequisite, which fits.
- `qty.volume.units` (6.6) depends on `geo.cuboid.volume` (6.0); the litre items of stage 3 therefore
  use only dm³ = l, the full unit ladder stays in `qty.volume.units`.
- LP21 step letters *(check on lehrplan21.ch)*. Not yet reviewed by a teacher.
- Build (2026-12-05): the prism's extended level uses only the L-shaped base (no trapezoid); cylinder
  capacity is asked in litres only (no dl), from a fixed list of pots whose capacity has at most three
  decimals. Tags used beyond their first example: `surface.no-double` also for the room (walls counted
  once: (a + b) · h + ab − window), `cylinder.mantle-radius` also in the surface (2πr² + πrh),
  `cylinder.r-doubled` also in the litre items. The missing edge, the cube edge from S, the base-area
  items and the cylinder height carry no tag (the note names no mistake for them).

## 11. Where it is used

| Years | Who | Situation | Numbers | Source |
|---|---|---|---|---|
| 6–7 | Everyday: a family with an aquarium | How many litres of water for a 60 × 30 × 35 cm tank? | 63 dm³ = 63 l | common knowledge |
| 6–8 | Everyday: a student wrapping a present | How much paper for a box 30 × 20 × 10 cm (without overlap)? | 2 · (600 + 300 + 200) = 2200 cm² | common knowledge |
| 7–9 | Trade: Maurerin EFZ or Maurer EFZ | Orders concrete for a foundation strip 8 m × 0.4 m × 0.6 m | 1.92 m³ | common knowledge *(check)* |
| 7–9 | Trade: Malerin EFZ | Works out the wall area of a room to buy paint | 2 · (5 + 4) · 2.5 m = 45 m², minus the windows | common knowledge |
| 8–9 | Trade: Landwirtin EFZ | Capacity of a round water trough or silo | r = 1 m, h = 1.2 m: about 3.77 m³ = 3770 l | common knowledge |
| 8–9 | Trade: Lebensmitteltechnologin EFZ | Size of a can that holds 0.5 l | r = 4 cm, h = 10 cm: 502.4 cm³ | common knowledge |
