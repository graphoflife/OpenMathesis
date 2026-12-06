/**
 * The picture set (docs/architecture/pictures.md): pictures are referenced by
 * name ("cow", "carrot"), never by file, so content stays the same when the
 * set is replaced. Each name has one SVG file, `svg/<name>.svg`, and its
 * source and licence here. Plain data: the app resolves names to URLs
 * (widgets, `pictureUrl`), the validator checks names with `isPicture`.
 *
 * The first set is a placeholder: a subset of Noto Emoji (Apache 2.0), chosen
 * for NMG years 1–2. Own drawings replace it later name by name.
 */

/** Where a picture comes from. */
export interface PictureSource {
  readonly name: string
  readonly url: string
  /** Commit or version the files were taken from. */
  readonly revision: string
  readonly author: string
  /** SPDX licence id; must be permissive (tools/check-licenses.mjs). */
  readonly license: string
}

export const PICTURE_SOURCES = {
  noto: {
    name: 'Noto Emoji (2D/svg)',
    url: 'https://github.com/googlefonts/noto-emoji',
    revision: '9411589157168199e31fab898cb64ea633b6b81a',
    author: 'Google',
    license: 'Apache-2.0',
  },
} as const satisfies Record<string, PictureSource>

export type PictureSourceId = keyof typeof PICTURE_SOURCES

export interface PictureInfo {
  /** Lowercase words joined by hyphens; the file is `svg/<name>.svg`. */
  readonly name: string
  readonly source: PictureSourceId
  /** The Unicode code point the source drew it for, e.g. "U+1F404", or "U+1F9D1 200D 1F3EB" for a sequence (emoji sources only). */
  readonly codepoint?: string
  /** What the source calls it (the Unicode name for emoji). */
  readonly original: string
  /** SPDX licence id of this file. */
  readonly license: string
}

const noto = (name: string, codepoint: string, original: string): PictureInfo => ({
  name,
  source: 'noto',
  codepoint: `U+${codepoint}`,
  original,
  license: PICTURE_SOURCES.noto.license,
})

export const PICTURES: readonly PictureInfo[] = [
  // Farm animals
  noto('cow', '1F404', 'cow'),
  noto('pig', '1F416', 'pig'),
  noto('sheep', '1F411', 'ewe'),
  noto('goat', '1F410', 'goat'),
  noto('horse', '1F40E', 'horse'),
  noto('hen', '1F414', 'chicken'),
  noto('chick', '1F424', 'baby chick'),
  noto('rooster', '1F413', 'rooster'),
  noto('duck', '1F986', 'duck'),
  noto('rabbit', '1F407', 'rabbit'),
  noto('dog', '1F415', 'dog'),
  noto('cat', '1F408', 'cat'),
  noto('bee', '1F41D', 'honeybee'),
  noto('mouse', '1F401', 'mouse'),
  // Forest, meadow and pond animals
  noto('fox', '1F98A', 'fox'),
  noto('hedgehog', '1F994', 'hedgehog'),
  noto('squirrel', '1F43F', 'chipmunk'),
  noto('deer', '1F98C', 'deer'),
  noto('owl', '1F989', 'owl'),
  noto('frog', '1F438', 'frog'),
  noto('fish', '1F41F', 'fish'),
  noto('snail', '1F40C', 'snail'),
  noto('butterfly', '1F98B', 'butterfly'),
  noto('ladybug', '1F41E', 'lady beetle'),
  noto('worm', '1FAB1', 'worm'),
  noto('caterpillar', '1F41B', 'bug'),
  noto('bird', '1F426', 'bird'),
  noto('beaver', '1F9AB', 'beaver'),
  // Vegetables and fruit
  noto('carrot', '1F955', 'carrot'),
  noto('potato', '1F954', 'potato'),
  noto('tomato', '1F345', 'tomato'),
  noto('cucumber', '1F952', 'cucumber'),
  noto('lettuce', '1F96C', 'leafy green'),
  noto('onion', '1F9C5', 'onion'),
  noto('garlic', '1F9C4', 'garlic'),
  noto('corn', '1F33D', 'ear of corn'),
  noto('broccoli', '1F966', 'broccoli'),
  noto('pepper', '1FAD1', 'bell pepper'),
  noto('peas', '1FADB', 'pea pod'),
  noto('apple', '1F34E', 'red apple'),
  noto('pear', '1F350', 'pear'),
  noto('cherries', '1F352', 'cherries'),
  noto('strawberry', '1F353', 'strawberry'),
  noto('grapes', '1F347', 'grapes'),
  noto('banana', '1F34C', 'banana'),
  noto('lemon', '1F34B', 'lemon'),
  noto('orange', '1F34A', 'tangerine'),
  noto('peach', '1F351', 'peach'),
  noto('chestnut', '1F330', 'chestnut'),
  // Food and where it comes from
  noto('wheat', '1F33E', 'sheaf of rice'),
  noto('bread', '1F35E', 'bread'),
  noto('cheese', '1F9C0', 'cheese wedge'),
  noto('milk', '1F95B', 'glass of milk'),
  noto('egg', '1F95A', 'egg'),
  noto('butter', '1F9C8', 'butter'),
  noto('honey', '1F36F', 'honey pot'),
  // Plants
  noto('seedling', '1F331', 'seedling'),
  noto('flower', '1F337', 'tulip'),
  noto('sunflower', '1F33B', 'sunflower'),
  noto('tree', '1F333', 'deciduous tree'),
  noto('evergreen', '1F332', 'evergreen tree'),
  noto('leaf', '1F343', 'leaf fluttering in wind'),
  noto('fallen-leaf', '1F342', 'fallen leaf'),
  noto('maple-leaf', '1F341', 'maple leaf'),
  noto('mushroom', '1F344', 'mushroom'),
  // Weather and seasons
  noto('sun', '2600', 'sun'),
  noto('cloud', '2601', 'cloud'),
  noto('rain', '1F327', 'cloud with rain'),
  noto('snow', '1F328', 'cloud with snow'),
  noto('snowflake', '2744', 'snowflake'),
  noto('snowman', '26C4', 'snowman without snow'),
  noto('wind', '1F32C', 'wind face'),
  noto('rainbow', '1F308', 'rainbow'),
  noto('thunder', '1F329', 'cloud with lightning'),
  noto('umbrella', '2614', 'umbrella with rain drops'),
  // Body and senses
  noto('eye', '1F441', 'eye'),
  noto('ear', '1F442', 'ear'),
  noto('nose', '1F443', 'nose'),
  noto('tongue', '1F445', 'tongue'),
  noto('mouth', '1F444', 'mouth'),
  noto('hand', '270B', 'raised hand'),
  noto('foot', '1F9B6', 'foot'),
  noto('tooth', '1F9B7', 'tooth'),
  // Health and hygiene
  noto('toothbrush', '1FAA5', 'toothbrush'),
  noto('soap', '1F9FC', 'soap'),
  noto('water', '1F4A7', 'droplet'),
  noto('cup', '1F964', 'cup with straw'),
  noto('bed', '1F6CF', 'bed'),
  noto('shower', '1F6BF', 'shower'),
  // Traffic and the way to school
  noto('traffic-light', '1F6A6', 'vertical traffic light'),
  noto('stop-sign', '1F6D1', 'stop sign'),
  noto('pedestrian', '1F6B6', 'person walking'),
  noto('children-crossing', '1F6B8', 'children crossing'),
  noto('car', '1F697', 'automobile'),
  noto('bicycle', '1F6B2', 'bicycle'),
  noto('bus', '1F68C', 'bus'),
  noto('train', '1F686', 'train'),
  noto('school', '1F3EB', 'school'),
  noto('backpack', '1F392', 'backpack'),
  noto('house', '1F3E0', 'house'),
  // Feelings
  noto('happy', '1F600', 'grinning face'),
  noto('sad', '1F622', 'crying face'),
  noto('angry', '1F620', 'angry face'),
  noto('scared', '1F628', 'fearful face'),
  // Time
  noto('clock', '23F0', 'alarm clock'),
  // People and family
  noto('mother', '1F469', 'woman'),
  noto('father', '1F468', 'man'),
  noto('child', '1F9D2', 'child'),
  noto('boy', '1F466', 'boy'),
  noto('girl', '1F467', 'girl'),
  noto('baby', '1F476', 'baby'),
  noto('grandfather', '1F474', 'old man'),
  noto('grandmother', '1F475', 'old woman'),
  noto('family', '1F46A', 'family'),
  noto('teacher', '1F9D1 200D 1F3EB', 'teacher'),
  noto('doctor', '1F9D1 200D 2695', 'health worker'),
  noto('person', '1F9D1', 'person'),
  // Food and drink (more)
  noto('coffee', '2615', 'hot beverage'),
  noto('tea', '1F375', 'teacup without handle'),
  noto('soup', '1F372', 'pot of food'),
  noto('rice', '1F35A', 'cooked rice'),
  noto('ice-cream', '1F368', 'ice cream'),
  noto('cookie', '1F36A', 'cookie'),
  noto('cake', '1F382', 'birthday cake'),
  noto('chocolate', '1F36B', 'chocolate bar'),
  noto('pasta', '1F35D', 'spaghetti'),
  noto('sausage', '1F32D', 'hot dog'),
  noto('juice', '1F9C3', 'beverage box'),
  noto('wine', '1F377', 'wine glass'),
  noto('beer', '1F37A', 'beer mug'),
  noto('pancakes', '1F95E', 'pancakes'),
  noto('fries', '1F35F', 'french fries'),
  noto('sandwich', '1F96A', 'sandwich'),
  noto('baguette', '1F956', 'baguette bread'),
  noto('chicken-leg', '1F357', 'poultry leg'),
  // Home (more)
  noto('kitchen', '1F373', 'cooking'),
  noto('couch', '1F6CB', 'couch and lamp'),
  noto('bathtub', '1F6C1', 'bathtub'),
  noto('toilet', '1F6BD', 'toilet'),
  noto('garden', '1F3E1', 'house with garden'),
  noto('door', '1F6AA', 'door'),
  noto('window', '1FA9F', 'window'),
  noto('chair', '1FA91', 'chair'),
  noto('lamp', '1F4A1', 'light bulb'),
  noto('key', '1F511', 'key'),
  noto('mantel-clock', '1F570', 'mantelpiece clock'),
  noto('apartment', '1F3E2', 'office building'),
  noto('mirror', '1FA9E', 'mirror'),
  noto('television', '1F4FA', 'television'),
  noto('mailbox', '1F4EB', 'closed mailbox with raised flag'),
  noto('bell', '1F514', 'bell'),
  noto('potted-plant', '1FAB4', 'potted plant'),
  // Body (more)
  noto('arm', '1F4AA', 'flexed biceps'),
  noto('leg', '1F9B5', 'leg'),
  noto('haircut', '1F487', 'haircut'),
  noto('heart', '2764', 'red heart'),
  noto('finger', '261D', 'index pointing up'),
  // Clothes
  noto('trousers', '1F456', 'jeans'),
  noto('coat', '1F9E5', 'coat'),
  noto('shirt', '1F454', 'necktie'),
  noto('t-shirt', '1F455', 't-shirt'),
  noto('dress', '1F457', 'dress'),
  noto('shoe', '1F45E', "man's shoe"),
  noto('socks', '1F9E6', 'socks'),
  noto('cap', '1F9E2', 'billed cap'),
  noto('top-hat', '1F3A9', 'top hat'),
  noto('gloves', '1F9E4', 'gloves'),
  noto('scarf', '1F9E3', 'scarf'),
  noto('glasses', '1F453', 'glasses'),
  noto('handbag', '1F45C', 'handbag'),
  noto('blouse', '1F45A', "woman's clothes"),
  noto('boot', '1F97E', 'hiking boot'),
  // Colours
  noto('red', '1F534', 'red circle'),
  noto('blue', '1F535', 'blue circle'),
  noto('yellow', '1F7E1', 'yellow circle'),
  noto('green', '1F7E2', 'green circle'),
  noto('black', '26AB', 'black circle'),
  noto('white', '26AA', 'white circle'),
  noto('brown', '1F7E4', 'brown circle'),
  noto('orange-circle', '1F7E0', 'orange circle'),
  noto('purple', '1F7E3', 'purple circle'),
  noto('grey-heart', '1FA76', 'grey heart'),
  noto('pink-heart', '1FA77', 'pink heart'),
  // Things and places
  noto('book', '1F4D6', 'open book'),
  noto('pencil', '270F', 'pencil'),
  noto('pen', '1F58A', 'pen'),
  noto('phone', '1F4F1', 'mobile phone'),
  noto('telephone', '1F4DE', 'telephone receiver'),
  noto('radio', '1F4FB', 'radio'),
  noto('computer', '1F4BB', 'laptop'),
  noto('money', '1F4B6', 'euro banknote'),
  noto('money-bag', '1F4B0', 'money bag'),
  noto('shopping-cart', '1F6D2', 'shopping cart'),
  noto('map', '1F5FA', 'world map'),
  noto('airplane', '2708', 'airplane'),
  noto('ship', '1F6A2', 'ship'),
  noto('taxi', '1F695', 'taxi'),
  noto('hospital', '1F3E5', 'hospital'),
  noto('shop', '1F3EA', 'convenience store'),
  noto('hotel', '1F3E8', 'hotel'),
  noto('city', '1F3D9', 'cityscape'),
  noto('church', '26EA', 'church'),
  noto('football', '26BD', 'soccer ball'),
  noto('ball', '26BD', 'soccer ball'),
  noto('music', '1F3B5', 'musical note'),
  noto('camera', '1F4F7', 'camera'),
  noto('gift', '1F381', 'wrapped gift'),
  noto('calendar', '1F4C5', 'calendar'),
  noto('newspaper', '1F4F0', 'newspaper'),
  noto('envelope', '2709', 'envelope'),
  // Places, travel, nature, jobs and leisure (third batch)
  noto('village', '1F3D8', 'houses'),
  noto('department-store', '1F3EC', 'department store'),
  noto('station', '1F689', 'station'),
  noto('tram', '1F68B', 'tram car'),
  noto('bridge', '1F309', 'bridge at night'),
  noto('post-office', '1F3E4', 'post office'),
  noto('pill', '1F48A', 'pill'),
  noto('books', '1F4DA', 'books'),
  noto('clapper', '1F3AC', 'clapper board'),
  noto('label', '1F3F7', 'label'),
  noto('bus-stop', '1F68F', 'bus stop'),
  noto('museum', '1F3DB', 'classical building'),
  noto('bank', '1F3E6', 'bank'),
  noto('purse', '1F45B', 'purse'),
  noto('credit-card', '1F4B3', 'credit card'),
  noto('receipt', '1F9FE', 'receipt'),
  noto('departure', '1F6EB', 'airplane departure'),
  noto('speedboat', '1F6A4', 'speedboat'),
  noto('ticket', '1F3AB', 'ticket'),
  noto('railway-track', '1F6E4', 'railway track'),
  noto('luggage', '1F9F3', 'luggage'),
  noto('passport-control', '1F6C2', 'passport control'),
  noto('beach', '1F3D6', 'beach with umbrella'),
  noto('wave', '1F30A', 'water wave'),
  noto('mountain', '26F0', 'mountain'),
  noto('national-park', '1F3DE', 'national park'),
  noto('island', '1F3DD', 'desert island'),
  noto('fog', '1F32B', 'fog'),
  noto('thermometer', '1F321', 'thermometer'),
  noto('tent', '26FA', 'tent'),
  noto('camping', '1F3D5', 'camping'),
  noto('factory', '1F3ED', 'factory'),
  noto('email', '1F4E7', 'e-mail'),
  noto('cook', '1F9D1 200D 1F373', 'cook'),
  noto('mechanic', '1F9D1 200D 1F527', 'mechanic'),
  noto('farmer', '1F9D1 200D 1F33E', 'farmer'),
  noto('police-officer', '1F46E', 'police officer'),
  noto('firefighter', '1F9D1 200D 1F692', 'firefighter'),
  noto('party', '1F389', 'party popper'),
  noto('swimmer', '1F3CA', 'person swimming'),
  noto('guitar', '1F3B8', 'guitar'),
  noto('palette', '1F3A8', 'artist palette'),
  noto('theatre', '1F3AD', 'performing arts'),
  noto('wrench', '1F527', 'wrench'),
  noto('game-die', '1F3B2', 'game die'),
  noto('trophy', '1F3C6', 'trophy'),
  // Media, nature, feelings and health (fourth batch, Dutch B1)
  noto('keyboard', '2328', 'keyboard'),
  noto('computer-mouse', '1F5B1', 'computer mouse'),
  noto('printer', '1F5A8', 'printer'),
  noto('plug', '1F50C', 'electric plug'),
  noto('battery', '1F50B', 'battery'),
  noto('headphones', '1F3A7', 'headphone'),
  noto('microphone', '1F3A4', 'microphone'),
  noto('globe', '1F310', 'globe with meridians'),
  noto('lock', '1F512', 'locked'),
  noto('folder', '1F4C1', 'file folder'),
  noto('link', '1F517', 'link'),
  noto('magnifier', '1F50D', 'magnifying glass tilted left'),
  noto('wolf', '1F43A', 'wolf'),
  noto('bear', '1F43B', 'bear'),
  noto('snake', '1F40D', 'snake'),
  noto('spider', '1F577', 'spider'),
  noto('ant', '1F41C', 'ant'),
  noto('fly', '1FAB0', 'fly'),
  noto('mosquito', '1F99F', 'mosquito'),
  noto('turtle', '1F422', 'turtle'),
  noto('whale', '1F433', 'spouting whale'),
  noto('dolphin', '1F42C', 'dolphin'),
  noto('eagle', '1F985', 'eagle'),
  noto('desert', '1F3DC', 'desert'),
  noto('volcano', '1F30B', 'volcano'),
  noto('moon', '1F319', 'crescent moon'),
  noto('star', '2B50', 'star'),
  noto('earth', '1F30D', 'globe showing Europe-Africa'),
  noto('fire', '1F525', 'fire'),
  noto('wastebasket', '1F5D1', 'wastebasket'),
  noto('cactus', '1F335', 'cactus'),
  noto('palm', '1F334', 'palm tree'),
  noto('rock', '1FAA8', 'rock'),
  noto('wood', '1FAB5', 'wood'),
  noto('lightning', '26A1', 'high voltage'),
  noto('recycling', '267B', 'recycling symbol'),
  noto('sleepy', '1F634', 'sleeping face'),
  noto('surprised', '1F62E', 'face with open mouth'),
  noto('in-love', '1F60D', 'smiling face with heart-eyes'),
  noto('nervous', '1F62C', 'grimacing face'),
  noto('bored', '1F971', 'yawning face'),
  noto('shy', '1F633', 'flushed face'),
  noto('disappointed', '1F61E', 'disappointed face'),
  noto('relieved', '1F62E 200D 1F4A8', 'face exhaling'),
  noto('relaxed', '1F60C', 'relieved face'),
  noto('curious', '1F914', 'thinking face'),
  noto('laughing', '1F602', 'face with tears of joy'),
  noto('crying', '1F622', 'crying face'),
  noto('tear', '1F4A7', 'droplet'),
  noto('ambulance', '1F691', 'ambulance'),
  noto('hurt', '1F915', 'face with head-bandage'),
  noto('lotion', '1F9F4', 'lotion bottle'),
  noto('bandage', '1FA79', 'adhesive bandage'),
  noto('syringe', '1F489', 'syringe'),
  noto('blood', '1FA78', 'drop of blood'),
  noto('sneezing', '1F927', 'sneezing face'),
  noto('lungs', '1FAC1', 'lungs'),
  noto('bone', '1F9B4', 'bone'),
  noto('brain', '1F9E0', 'brain'),
  noto('x-ray', '1FA7B', 'x-ray'),
  noto('crutch', '1FA7C', 'crutch'),
]

/** Pattern of a picture name. */
export const PICTURE_NAME = /^[a-z][a-z0-9]*(-[a-z0-9]+)*$/

const NAMES: ReadonlySet<string> = new Set(PICTURES.map((p) => p.name))

/** The names of all pictures, in the order of the set. */
export const PICTURE_NAMES: readonly string[] = PICTURES.map((p) => p.name)

/** True when the set has a picture of this name. */
export function isPicture(name: unknown): boolean {
  return typeof name === 'string' && NAMES.has(name)
}

/** The entry of a picture, or undefined. */
export function pictureInfo(name: string): PictureInfo | undefined {
  return PICTURES.find((p) => p.name === name)
}
