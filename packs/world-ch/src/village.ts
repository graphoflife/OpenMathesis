/**
 * The village (phase W1): the region map, six places with their inside maps,
 * stations and the people who live there. Maps are written as text and turned
 * into Tiled JSON by `asciiMap` (docs/specs/world-pack.md).
 */
import { localized } from '@openmathesis/pack-sdk'
import {
  asciiMap,
  type AsciiMarker,
  type NpcDef,
  type PlaceDef,
  type RegionDef,
  type StationDef,
} from '@openmathesis/world'
import { TILES } from './tiles.ts'

const door = (place: string): AsciiMarker => ({ type: 'door', ref: place, under: 'door' })
const station = (id: string, under = 'counter'): AsciiMarker => ({
  type: 'station',
  ref: id,
  under,
})
const npc = (id: string, under: string): AsciiMarker => ({ type: 'npc', ref: id, under })
const exit: AsciiMarker = { type: 'exit', under: 'door' }

// The region ---------------------------------------------------------------------------------

export const REGIONS: readonly RegionDef[] = [
  {
    id: 'village.region',
    names: localized('Dorf', 'Village', 'Villaggio', 'Village', 'Vitg'),
    years: [1, 9],
    map: asciiMap(
      [
        'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT',
        'T......f.......f.........f.....T',
        'T.rrrrr....bbbbbb.....gggggg...T',
        'T.rrrrr....bbbbbb.....gggggg..TT',
        'T.WWWWW....WWWWWW.....WWWWWW...T',
        'T.WWHWW....WWLWWW.....WWWKWW...T',
        'T...=........=...........=.....T',
        'T===S=====================.....T',
        'T........=.........=.......~~~.T',
        'T.FFFFFF.=..ssssss.=......~~~~.T',
        'T.F,,,,F.=..s.ss.s.=.......~~..T',
        'T.F,,,,F.=..ssPsss.=...........T',
        'T.FFBFFF.=.........======......T',
        'T....=...=.............=..f....T',
        'T....=====.......gggggggg......T',
        'T........=.......gggggggg...T..T',
        'T..T.....=.......WWWWWWWW......T',
        'T........=.......WWWWCWWW...f..T',
        'T........===========.=.........T',
        'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT',
      ],
      TILES,
      {
        ground: {
          '.': 'grass',
          '=': 'path',
          '~': 'water',
          f: 'flowers',
          ',': 'field',
          s: 'sand',
          r: 'roof-red',
          b: 'roof-blue',
          g: 'roof-green',
          W: 'wall',
        },
        things: {
          T: { tile: 'tree', under: 'grass' },
          F: { tile: 'fence', under: 'grass' },
        },
        markers: {
          S: { type: 'spawn', under: 'path' },
          H: door('village.home'),
          L: door('village.shop'),
          K: door('village.bakery'),
          B: door('village.farm'),
          C: door('village.school'),
          P: door('village.playground'),
        },
      },
    ),
  },
]

// Places ---------------------------------------------------------------------------------------

const indoor = (floor: string) => ({ '.': floor, W: 'wall', c: 'counter', r: 'rug' })

export const PLACES: readonly PlaceDef[] = [
  {
    id: 'village.home',
    region: 'village.region',
    names: localized('Zuhause', 'Maison', 'Casa', 'Home', 'Chasa'),
    icon: 'house',
    home: true,
    lp21: ['NMG.1.1', 'NMG.1.2', 'MA.1.A.2'],
    map: asciiMap(
      [
        'WWWWWWWWWWWWWWWWWW',
        'W.c1c..W.c2.W..c3W',
        'W......W....W....W',
        'W..n...W....W.rr.W',
        'W.......w.....rr.W',
        'W......W....W....W',
        'W......WWWWWW....W',
        'W................W',
        'WWWWWWWWEWWWWWWWWW',
      ],
      TILES,
      {
        ground: { ...indoor('floor-wood'), w: 'floor-tile' },
        markers: {
          '1': station('village.home.kitchen'),
          '2': station('village.home.sink'),
          '3': station('village.home.desk'),
          n: npc('village.npc.grosi', 'floor-wood'),
          E: exit,
        },
      },
    ),
  },
  {
    id: 'village.shop',
    region: 'village.region',
    names: localized('Laden', 'Magasin', 'Negozio', 'Shop', 'Butia'),
    icon: 'shop',
    lp21: ['MA.1.A.2', 'MA.3.A.1'],
    map: asciiMap(
      [
        'WWWWWWWWWWWW',
        'W.c1cc..cccW',
        'W..........W',
        'W..........W',
        'W.....n....W',
        'W....c2c...W',
        'W..........W',
        'W..........W',
        'WWWWWEWWWWWW',
      ],
      TILES,
      {
        ground: indoor('floor-tile'),
        markers: {
          '1': station('village.shop.shelf'),
          '2': station('village.shop.till'),
          n: npc('village.npc.ruedi', 'floor-tile'),
          E: exit,
        },
      },
    ),
  },
  {
    id: 'village.bakery',
    region: 'village.region',
    names: localized('Bäckerei', 'Boulangerie', 'Panetteria', 'Bakery', 'Pasternaria'),
    icon: 'bakery',
    lp21: ['MA.1.A.2', 'MA.3.A.1', 'NMG.1.3'],
    map: asciiMap(
      [
        'WWWWWWWWWWWW',
        'W.cc2cc....W',
        'W..........W',
        'W...n......W',
        'W..........W',
        'W....cc1c..W',
        'W..........W',
        'W..........W',
        'WWWWWWEWWWWW',
      ],
      TILES,
      {
        ground: indoor('floor-tile'),
        markers: {
          '1': station('village.bakery.table'),
          '2': station('village.bakery.oven'),
          n: npc('village.npc.mira', 'floor-tile'),
          E: exit,
        },
      },
    ),
  },
  {
    id: 'village.farm',
    region: 'village.region',
    names: localized('Bauernhof', 'Ferme', 'Fattoria', 'Farm', 'Bain puril'),
    icon: 'farm',
    lp21: ['MA.1.A.2', 'NMG.2.1'],
    map: asciiMap(
      [
        'TTTTTTTTTTTTTT',
        'T............T',
        'T.,,,,,,.FFF.T',
        'T.,,,,,,.F2F.T',
        'T.,,1,,,.....T',
        'T.,,,,,,..n..T',
        'T............T',
        'T............T',
        'T............T',
        'TTTTTTEETTTTTT',
      ],
      TILES,
      {
        ground: { '.': 'grass', ',': 'field' },
        things: { T: { tile: 'tree', under: 'grass' }, F: { tile: 'fence', under: 'grass' } },
        markers: {
          '1': station('village.farm.field', 'field'),
          '2': station('village.farm.coop', 'grass'),
          n: npc('village.npc.anna', 'grass'),
          E: exit,
        },
      },
    ),
  },
  {
    id: 'village.school',
    region: 'village.region',
    names: localized('Schule', 'École', 'Scuola', 'School', 'Scola'),
    icon: 'school',
    lp21: ['MA.1.A.1', 'MA.1.A.2', 'MA.1.A.3', 'MA.1.B.1', 'MA.1.C.1'],
    map: asciiMap(
      [
        'WWWWWWWWWWWW',
        'W...cc1cc..W',
        'W.....n....W',
        'W..........W',
        'W.c..c..c..W',
        'W..........W',
        'W.c..c..c..W',
        'W..........W',
        'WWWWWEWWWWWW',
      ],
      TILES,
      {
        ground: indoor('floor-wood'),
        markers: {
          '1': station('village.school.board'),
          n: npc('village.npc.meier', 'floor-wood'),
          E: exit,
        },
      },
    ),
  },
  {
    id: 'village.playground',
    region: 'village.region',
    names: localized(
      'Spielplatz',
      'Place de jeux',
      'Parco giochi',
      'Playground',
      'Plazza da giugar',
    ),
    icon: 'playground',
    lp21: ['MA.1.A.2', 'MA.2.A.1'],
    map: asciiMap(
      [
        'hhhhhhhhhhhh',
        'h..........h',
        'h.ssss.....h',
        'h.s1ss..F2.h',
        'h.ssss.....h',
        'h...l...m..h',
        'h..........h',
        'h..........h',
        'hhhhhEhhhhhh',
      ],
      TILES,
      {
        ground: { '.': 'grass', s: 'sand' },
        things: { h: { tile: 'hedge', under: 'grass' }, F: { tile: 'fence', under: 'grass' } },
        markers: {
          '1': station('village.playground.sandpit', 'sand'),
          '2': station('village.playground.swing', 'grass'),
          l: npc('village.npc.lina', 'grass'),
          m: npc('village.npc.noah', 'grass'),
          E: exit,
        },
      },
    ),
  },
]

// Stations ---------------------------------------------------------------------------------------

export const STATIONS: readonly StationDef[] = [
  {
    id: 'village.home.kitchen',
    place: 'village.home',
    names: localized(
      'Küchentisch',
      'Table de cuisine',
      'Tavolo di cucina',
      'Kitchen table',
      'Maisa da cuschina',
    ),
    npc: 'village.npc.grosi',
    tags: ['kitchen', 'table'],
  },
  {
    id: 'village.home.sink',
    place: 'village.home',
    names: localized('Lavabo', 'Lavabo', 'Lavandino', 'Bathroom sink', 'Lavabo'),
    tags: ['bathroom', 'sink'],
  },
  {
    id: 'village.home.desk',
    place: 'village.home',
    names: localized('Mein Pult', 'Mon bureau', 'La mia scrivania', 'My desk', 'Mia scrivania'),
    tags: ['room', 'desk'],
  },
  {
    id: 'village.shop.till',
    place: 'village.shop',
    names: localized('Kasse', 'Caisse', 'Cassa', 'Till', 'Cassa'),
    npc: 'village.npc.ruedi',
    tags: ['till', 'money'],
  },
  {
    id: 'village.shop.shelf',
    place: 'village.shop',
    names: localized('Regal', 'Rayon', 'Scaffale', 'Shelf', 'Curuna'),
    npc: 'village.npc.ruedi',
    tags: ['shelf'],
  },
  {
    id: 'village.bakery.table',
    place: 'village.bakery',
    names: localized(
      'Backtisch',
      'Table à pâtisserie',
      'Tavolo da forno',
      'Baking table',
      'Maisa da far paun',
    ),
    npc: 'village.npc.mira',
    tags: ['table', 'recipe', 'scales'],
  },
  {
    id: 'village.bakery.oven',
    place: 'village.bakery',
    names: localized('Ofen', 'Four', 'Forno', 'Oven', 'Pigna'),
    npc: 'village.npc.mira',
    tags: ['oven'],
  },
  {
    id: 'village.farm.field',
    place: 'village.farm',
    names: localized(
      'Rüeblifeld',
      'Champ de carottes',
      'Campo di carote',
      'Carrot field',
      'Funs da carotas',
    ),
    npc: 'village.npc.anna',
    tags: ['field'],
  },
  {
    id: 'village.farm.coop',
    place: 'village.farm',
    names: localized('Hühnerstall', 'Poulailler', 'Pollaio', 'Hen house', 'Stalla da giaglinas'),
    npc: 'village.npc.anna',
    tags: ['coop', 'eggs'],
  },
  {
    id: 'village.school.board',
    place: 'village.school',
    names: localized('Wandtafel', 'Tableau', 'Lavagna', 'Board', 'Tavla'),
    npc: 'village.npc.meier',
    tags: ['board'],
  },
  {
    id: 'village.playground.sandpit',
    place: 'village.playground',
    names: localized('Sandkasten', 'Bac à sable', 'Sabbiera', 'Sandpit', 'Chascha da sablun'),
    npc: 'village.npc.lina',
    tags: ['sand', 'play'],
  },
  {
    id: 'village.playground.swing',
    place: 'village.playground',
    names: localized('Schaukel', 'Balançoire', 'Altalena', 'Swing', 'Gigarella'),
    npc: 'village.npc.noah',
    tags: ['swing', 'play'],
  },
]

// People -----------------------------------------------------------------------------------------

export const NPCS: readonly NpcDef[] = [
  {
    id: 'village.npc.grosi',
    names: localized('Grosi', 'Mamie', 'Nonna', 'Grandma', 'Tatta'),
    greeting: { key: 'village.npc.grosi.hello' },
  },
  {
    id: 'village.npc.ruedi',
    names: localized('Ruedi', 'Ruedi', 'Ruedi', 'Ruedi', 'Ruedi'),
    greeting: { key: 'village.npc.ruedi.hello' },
  },
  {
    id: 'village.npc.mira',
    names: localized('Mira', 'Mira', 'Mira', 'Mira', 'Mira'),
    greeting: { key: 'village.npc.mira.hello' },
  },
  {
    id: 'village.npc.anna',
    names: localized('Anna', 'Anna', 'Anna', 'Anna', 'Anna'),
    greeting: { key: 'village.npc.anna.hello' },
  },
  {
    id: 'village.npc.meier',
    names: localized('Frau Meier', 'Madame Meier', 'Signora Meier', 'Ms Meier', 'Dunna Meier'),
    greeting: { key: 'village.npc.meier.hello' },
  },
  {
    id: 'village.npc.lina',
    names: localized('Lina', 'Lina', 'Lina', 'Lina', 'Lina'),
    greeting: { key: 'village.npc.lina.hello' },
  },
  {
    id: 'village.npc.noah',
    names: localized('Noah', 'Noah', 'Noah', 'Noah', 'Noah'),
    greeting: { key: 'village.npc.noah.hello' },
  },
]
