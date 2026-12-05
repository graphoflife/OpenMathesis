---
topic: geo.solids
title: Solids
title_de: Körper
area: MA.2
years: [2, 5]
lp21: [MA.2.A.1, MA.2.C.1]
skills: [geo.solids.name, geo.cubes.count, geo.solids.count, geo.nets]
status: draft
---

## 1. The mathematics

A solid (Körper) takes up space. It is bounded by faces (Flächen). Two faces meet in an edge (Kante),
edges meet in a vertex (Ecke). Swiss schools say "Ecke" for corners of figures and of solids and
"Seite" only for figures; "Kante" is only for solids.

- **The solids of this topic.** Würfel (cube: 6 equal squares), Quader (cuboid: 6 rectangles, opposite
  ones equal), Dreiecksprisma (triangular prism), quadratische Pyramide, Zylinder, Kegel, Kugel.
- **Counts for polyhedra** (faces F, edges E, vertices V): cube and cuboid 6, 12, 8; triangular prism 5,
  9, 6; square pyramid 5, 8, 5. Euler's rule F + V − E = 2 holds for all of them and is a check, not a
  topic for year 3.
- **Round solids.** Zylinder: 2 flat faces and 1 curved face, 2 curved edges, no vertex. Kegel: 1 flat
  and 1 curved face, 1 edge, 1 tip (Spitze). Kugel: 1 curved face, no edge, no vertex. Whether the tip
  of a cone is an "Ecke" differs between books *(check)*; items avoid that question.
- **Cube buildings (Würfelgebäude).** Unit cubes stacked on a grid, no cube floating. The building is
  fully described by its Bauplan: the top view with the number of cubes in each column. Number of
  cubes = sum of the heights. A drawing from one side can hide cubes; the Bauplan never does.
- **Nets (Netze).** A net is a flat figure that folds into the solid without overlaps. A cube has 11
  different nets (of 35 hexominoes). In every cube net, two squares that are separated by exactly one
  square in a straight row are opposite faces. Faces that share an edge in the net are neighbours on
  the cube. On a die, opposite faces add up to 7.

## 2. Place in the curriculum

- **Before:** naming flat shapes (`geo.shapes.name`), counting corners (`geo.shapes.count`), adding to
  20 with crossing (`num.add20.cross` for `geo.cubes.count`).
- **After:** volume of the cuboid (`geo.cuboid.volume` needs `geo.cubes.count`), surface of the cuboid
  (`geo.cuboid.surface` needs `geo.nets`), prisms and cylinders (`geo.prism.volume`, `geo.cylinder`).
- **School year:** naming solids in year 2 (2.3); cube buildings and Baupläne in year 3 (3.2); faces,
  edges, vertices in year 3 (3.5); cube nets in year 4–5 (4.6).
- **LP21:** MA.2.A.1 (names of solids), MA.2.C.1 (views, Baupläne, nets). *(check the steps)*
- **Tier:** basic. Nets of cuboids and "which face is opposite" puzzles are the top levels of
  `geo.nets`.

## 3. How understanding develops

1. Names solids from real objects (ball, can, box, die) and from drawings; tells a solid from its face
   (Würfel against Quadrat).
2. Counts cubes in a one-layer, then a two-layer building where every cube shows.
3. Reads and sums a Bauplan; infers hidden cubes that hold up visible ones.
4. Counts faces, then edges and vertices, including the hidden ones of the drawing.
5. Decides which hexominoes are cube nets; finds opposite faces in a net.
6. Nets of cuboids; dice nets with the 7 rule.

**Item families (plan for the generators).** Answers are a name (choice), a letter or a number.

- `geo.solids.name` (2.3): (1) one `solid` scene, "Wie heisst der Körper?", choices Würfel, Quader,
  Kugel, Zylinder; (2) all seven solids, distractors include the face name (Quadrat, Kreis); (3) words:
  "Eine Konservendose hat die Form eines …", "Welcher Körper kann rollen?", "Welcher Körper hat nur
  ebene Flächen?"
- `geo.cubes.count` (3.2): (1) `cubes` iso, one layer, 3–8 cubes, all visible; (2) two or three layers,
  every cube has a visible face, up to 15; (3) Bauplan (`cubes`, view `top`) with heights 1–4, sum up
  to 30; (4) iso with hidden supporting cubes, "Kein Würfel schwebt."; (5) "Wie viele Würfel fehlen
  bis zum Quader 3 × 3 × 2?" (difference).
- `geo.solids.count` (3.5): (1) faces of cube and cuboid; (2) edges or vertices of cube and cuboid;
  (3) prism and pyramid, any of the three counts; (4) "Wie viele Flächen sind Quadrate?" for a pyramid
  (1), a cube (6); "Wie viele Kanten sind 5 cm lang?" on a labelled cuboid (4); (5) round solids:
  "Wie viele ebene Flächen?" only.
- `geo.nets` (4.6): (1) one hexomino in a `figure` on squared paper: "Ist das ein Würfelnetz?"
  Ja / Nein; (2) four hexominoes A–D, exactly one a net (or exactly one not); (3) a net with faces
  lettered: "Welche Fläche liegt gegenüber von A?" (letter); (4) dice net with numbers, "Welche Zahl
  gehört auf das Feld ?" (number, opposite faces 7); (5) extended level: cuboid net with edge labels
  (`solid`, `net: true`), "Wie lang ist die Kante ?" (number, cm).

## 4. Models and representations

| Model | Scene | Shows well | Breaks down |
|---|---|---|---|
| Oblique drawing, hidden edges dashed | `solid` | Names; counting edges and vertices, including hidden ones | Small children read dashed lines poorly; give the real object in the lesson |
| Labelled cuboid | `solid`, `labels` a, b, c | Which edges are equal (4 of each length) | Only a cuboid's three directions |
| Cube building, isometric | `cubes`, view `iso` | Counting in layers; hidden cubes | A drawing never proves what is hidden: state "kein Würfel schwebt", keep levels 1–2 fully visible |
| Bauplan (top view with heights) | `cubes`, view `top` | Exact count as a sum; link to volume | Not a picture of the building; pair it with the iso view in lessons |
| Hexomino on squared paper | `figure`, grid `squares`, filled polygons, `point` labels at face centres | Nets, opposite faces, dice | Folding happens only in the head; the lesson needs a folding animation *(scene request)* |
| Standard net of cube or cuboid | `solid`, `net: true` | The cross-shaped net and edge lengths | Only one net layout |

## 5. Strategies and procedures

- **Naming:** first "kann rollen / kann nicht rollen", then the shape of the faces, then the count.
- **Counting cubes:** layer by layer (bottom first), or column by column (Bauplan sum). For iso pictures:
  count the top faces, then the cubes under each.
- **Counting edges systematically:** top face 4, bottom face 4, upright 4 for a cuboid; for a prism:
  two triangles 3 + 3, plus 3 connecting edges.
- **Testing a net:** never 4 squares round one corner point (a 2 × 2 block); at most 4 in a row; fold in
  the head: pick a base, fold up the neighbours, check that no two land on the same place.
- **Opposite faces:** in a row of three, the outer two are opposite; follow a row, skip one.

## 6. Typical mistakes

| Tag | Example | Thinking behind it | What helps |
|---|---|---|---|
| `geo.solids.name.flat-name` | Cube: "Quadrat"; ball: "Kreis" | Names the face seen in front | "Kann man es in die Hand nehmen?" Solid or flat |
| `geo.solids.name.cube-cuboid` | Long box: "Würfel" | Every box is a cube | Are all faces squares? |
| `geo.solids.name.cone-pyramid` | Cone: "Pyramide" | Both have a tip | Pyramid: flat faces and edges only |
| `geo.cubes.count.visible-only` | Building of 10 with 2 hidden: 8 | Counts only cubes he can see | "Worauf steht dieser Würfel?" |
| `geo.cubes.count.columns-only` | Bauplan 2, 3, 1, 1: 4 | Counts the fields, not the heights | Each number is a tower |
| `geo.solids.count.visible-only` | Cube: 3 faces, 9 edges, 7 vertices | Counts only what is drawn solid | Dashed lines are edges at the back |
| `geo.solids.count.edge-per-face` | Cube: 24 edges | Counts 4 edges for every face; each edge belongs to two faces | Count on a model, mark each edge once |
| `geo.solids.count.mixed-up` | Cube edges: 8 | Gives the vertices for edges (or faces) | Kante = line, Ecke = point, Fläche = area |
| `geo.nets.six-squares-enough` | 2 × 3 rectangle: "Ja" | Six squares must make a cube | Fold in the head: the 2 × 2 block folds onto itself |
| `geo.nets.neighbour-as-opposite` | Opposite of A: picks the square next to A | Opposite means "next to" in the picture | Neighbours share an edge; opposite ones never touch |
| `geo.nets.dice-neighbour` | Opposite of 2 is ?: writes 7 − 5 = 2 using the neighbour 5 | Applies the 7 rule to the wrong pair | Find the opposite field first |

Rules:

- `geo.solids.name.flat-name`: choice of the front-face shape (cube → Quadrat, sphere/cylinder/cone →
  Kreis, cuboid → Rechteck, pyramid and prism → Dreieck).
- `geo.solids.name.cube-cuboid`, `geo.solids.name.cone-pyramid`: the swapped name in choice items.
- `geo.cubes.count.visible-only`: the number of cubes with a visible face in the iso view, computed
  with the renderer's view direction (computed in `helpers.ts` by ray tests along the isometric view
  direction). Only level 4.
- `geo.cubes.count.columns-only`: the number of non-zero cells of the Bauplan (only if it differs).
- `geo.solids.count.visible-only`: cube and cuboid 3 faces, 9 edges, 7 vertices; prism (checked
  against the drawing: triangle in front) 6 edges and 5 vertices, faces not used; pyramid not used.
  Also 3 for "Wie viele Flächen des Würfels sind Quadrate?" and "Wie viele Kanten sind 5 cm lang?".
- `geo.solids.count.edge-per-face`: the sum of the sides of all faces (cube 24, prism 18, pyramid 16).
- `geo.solids.count.mixed-up`: one of the other two counts, when it differs from the correct one.
- `geo.nets.six-squares-enough`: "Ja" on a non-net; in A–D items, the non-net distractor.
- `geo.nets.neighbour-as-opposite`: the first face (reading order) that shares an edge with A.
- `geo.nets.dice-neighbour`: 7 minus the number on the first neighbour of the asked field.

## 7. Good problems

- **Cube buildings.** Up to 4 × 4 cells, heights 0–4, totals 3–30. Iso levels 1–2: heights do not
  grow towards the front, so nothing is hidden behind. Level 4: at most 3 hidden cubes, each under a
  visible one.
- **Nets.** All 11 cube nets and these non-nets: 2 × 3 block, 5 or 6 in a row, a row of 4 with both
  extra squares on the same side of it, shapes with a 2 × 2 block. Turn and reflect them on
  the grid so the cross is not always upright.
- **Counting.** Ask one count per item. Keep the drawing at a standard oblique view.
- **Year 2 texts** (`geo.solids.name`, 2.3) follow docs/authoring/young-learners.md: "Kann er rollen?"
  "Schau die Flächen an."
- **Contexts.** Building with Holzklötze; a die for Leiterlispiel; Toblerone-like packs (no brand
  names), cans, the Znüni-Box, a stack of firewood (Scheiterbeige), a Glacecornet.
- **Avoid.** Asking for edges or vertices of round solids; buildings where the answer depends on
  guessing hidden cubes without the "kein Würfel schwebt" rule.

## 8. Ways to explain it

**A. Touch and count.** "Fahre mit dem Finger einer Kante entlang. Eine Kante ist dort, wo zwei Flächen
zusammenstossen. Oben 4, unten 4, an der Seite 4: 12 Kanten."

**B. Layers.** "Zähle zuerst die unterste Schicht, dann die zweite. Unter jedem Würfel oben steht ein
Würfel, auch wenn du ihn nicht siehst."

**C. Folding in the head.** "Nimm ein Quadrat als Boden. Klapp die Nachbarn hoch. Das Quadrat nach dem
nächsten in einer Reihe wird der Deckel: es liegt dem Boden gegenüber."

## 9. Vocabulary

| EN | DE | FR | IT | RM *(check all)* |
|---|---|---|---|---|
| solid | Körper | solide | solido | corp |
| face | Fläche | face | faccia | fatscha |
| edge | Kante | arête | spigolo | ur |
| vertex | Ecke | sommet | vertice | cantun |
| cube | Würfel | cube | cubo | cub |
| cuboid | Quader | pavé (droit) | parallelepipedo | quader |
| triangular prism | Dreiecksprisma | prisme à base triangulaire | prisma triangolare | prisma triangular |
| square pyramid | quadratische Pyramide | pyramide à base carrée | piramide a base quadrata | piramida quadratica |
| cylinder | Zylinder | cylindre | cilindro | cilinder |
| cone | Kegel | cône | cono | cun *(check)* |
| sphere, ball | Kugel | boule, sphère | sfera | culla *(check)* |
| net | Netz | patron, développement | sviluppo | rait |
| cube building | Würfelgebäude | construction de cubes | costruzione di cubi | edifizi da cubs |
| building plan (top view) | Bauplan | plan de construction | pianta *(check)* | plan da construcziun |

## 10. Open questions and sources

- Is the tip of a cone an "Ecke" in Swiss textbooks, and the circle of a cylinder an "Kante"? *(check)*
  Items avoid both until settled.
- Skill order: `geo.cubes.count` (3.2) comes before `geo.solids.count` (3.5) although its id is
  higher; this is intended (cube buildings are hands-on and early).
- Cuboid nets: as an extended level of `geo.nets` or a skill of `geo.volume` with
  `geo.cuboid.surface`? *(check)*
- The `solid` scene draws only the standard net; other cube nets are drawn as `figure` polygons. A
  folding animation would help the lesson.
- LP21 codes MA.2.A.1 and MA.2.C.1. *(check on lehrplan21.ch)*
- Written from general knowledge of mathematics teaching; not reviewed by a teacher.

## 11. Where it is used

| Years | Who | Situation | Numbers | Source |
|---|---|---|---|---|
| 2–4 | Everyday: children playing a board game | Check that a home-made die is fair: opposite faces add up to 7 | 1–6, 2–5, 3–4 | common knowledge |
| 3–5 | Trade: Logistikerin EFZ or Logistiker EFZ | Stacks equal boxes on a Europalette and counts them by layers | 4 × 3 boxes per layer, 5 layers: 60 boxes | Europalette 120 × 80 cm (EPAL) |
| 4–6 | Trade: Verpackungstechnologe EFZ or Verpackungstechnologin EFZ | Designs the flat cardboard net of a box so that it folds without overlap and has glue flaps | box 30 × 20 × 10 cm, net about 60 × 50 cm *(check)* | common knowledge |
| 4–6 | Trade: Maurerin EFZ or Maurer EFZ | Counts bricks in a wall built in layers, as in a cube building | 12 bricks per layer, 8 layers: 96 bricks | common knowledge |

Later mathematics: volume and surface (`geo.volume`), Schrägbilder and views in year 7–9.
