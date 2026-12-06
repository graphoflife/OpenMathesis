/**
 * The deck of nmg.farm-animals (theory.md sections 4 and 7): eight farm
 * animals with one fact each, short enough for first-year readers.
 * Romansh texts are AI-written and unreviewed (gate G4).
 */
import { defineDeck, localized } from '@openmathesis/pack-sdk'

export const DECK = defineDeck({
  id: 'nmg.farm-animals.deck',
  topic: 'nmg.farm-animals',
  skill: 'nmg.farm-animals.names',
  cards: [
    {
      id: 'nmg.card.cow',
      picture: 'cow',
      names: localized('Kuh', 'vache', 'mucca', 'cow', 'vatga'),
      fact: localized(
        'Die Kuh gibt Milch.',
        'La vache donne du lait.',
        'La mucca dà il latte.',
        'The cow gives milk.',
        'La vatga dat latg.',
      ),
      village: { item: 'village.item.milk', place: 'farm.barn' },
      tags: ['gives-food'],
    },
    {
      id: 'nmg.card.hen',
      picture: 'hen',
      names: localized('Huhn', 'poule', 'gallina', 'hen', 'giaglina'),
      fact: localized(
        'Das Huhn legt Eier.',
        'La poule pond des œufs.',
        'La gallina fa le uova.',
        'The hen lays eggs.',
        'La giaglina fa ovs.',
      ),
      village: { item: 'village.item.egg', place: 'farm.hen-house' },
      tags: ['gives-food', 'bird'],
    },
    {
      id: 'nmg.card.sheep',
      picture: 'sheep',
      names: localized('Schaf', 'mouton', 'pecora', 'sheep', 'nursa'),
      fact: localized(
        'Das Schaf gibt Wolle.',
        'Le mouton donne de la laine.',
        'La pecora dà la lana.',
        'The sheep gives wool.',
        'La nursa dat launa.',
      ),
      village: { item: 'village.item.wool', place: 'farm.meadow' },
    },
    {
      id: 'nmg.card.pig',
      picture: 'pig',
      names: localized('Schwein', 'cochon', 'maiale', 'pig', 'portg'),
      fact: localized(
        'Das Schwein wälzt sich gern im Schlamm.',
        'Le cochon aime se rouler dans la boue.',
        'Il maiale ama rotolarsi nel fango.',
        'The pig likes to roll in the mud.',
        'Il portg sa rudla gugent en la bulatsch.',
      ),
      village: { place: 'farm.sty' },
    },
    {
      id: 'nmg.card.goat',
      picture: 'goat',
      names: localized('Ziege', 'chèvre', 'capra', 'goat', 'chaura'),
      fact: localized(
        'Die Ziege klettert gern auf Felsen.',
        'La chèvre aime grimper sur les rochers.',
        'La capra ama arrampicarsi sulle rocce.',
        'The goat likes to climb on rocks.',
        'La chaura rampigna gugent sin crappa.',
      ),
      village: { place: 'farm.barn' },
    },
    {
      id: 'nmg.card.horse',
      picture: 'horse',
      names: localized('Pferd', 'cheval', 'cavallo', 'horse', 'chaval'),
      fact: localized(
        'Das Pferd frisst Heu und Hafer.',
        'Le cheval mange du foin et de l’avoine.',
        'Il cavallo mangia fieno e avena.',
        'The horse eats hay and oats.',
        'Il chaval maglia fain ed avaina.',
      ),
      village: { place: 'farm.stable' },
    },
    {
      id: 'nmg.card.bee',
      picture: 'bee',
      names: localized('Biene', 'abeille', 'ape', 'bee', 'avieul'),
      fact: localized(
        'Die Biene macht Honig.',
        'L’abeille fait du miel.',
        'L’ape fa il miele.',
        'The bee makes honey.',
        'L’avieul fa mel.',
      ),
      village: { item: 'village.item.honey', place: 'farm.beehive' },
      tags: ['gives-food', 'insect'],
    },
    {
      id: 'nmg.card.duck',
      picture: 'duck',
      names: localized('Ente', 'canard', 'anatra', 'duck', 'anda'),
      fact: localized(
        'Die Ente schwimmt gern im Teich.',
        'Le canard aime nager dans l’étang.',
        'L’anatra ama nuotare nello stagno.',
        'The duck likes to swim in the pond.',
        'L’anda nuota gugent en il lai.',
      ),
      village: { place: 'farm.pond' },
      tags: ['bird'],
    },
  ],
})
