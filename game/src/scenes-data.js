// The six postcards and every registered difference between their twins.
// One painter draws both panels; the right panel passes these ids as the
// "altered" set, so nothing can differ that is not listed here.

function diff(id, x, y, radius, kind, label) {
  return { id, x, y, radius, kind, label };
}

export const SCENES = [
  {
    id: "harbor-dawn",
    title: "Harbor Dawn",
    subtitle: "Fishing boats wake under a peach sky",
    difficulty: "Gentle",
    timeLimit: 150,
    hints: 3,
    differences: [
      diff("sun-colour", 505, 92, 46, "colour", "the sun changed colour"),
      diff("lighthouse-bands", 84, 212, 44, "pattern", "the lighthouse bands"),
      diff("sail-stripe", 298, 352, 48, "colour", "the big sail stripe"),
      diff("extra-gull", 196, 118, 40, "count", "one more gull"),
      diff("pier-lantern", 452, 302, 40, "lit", "the pier lantern"),
      diff("pennant-way", 398, 292, 40, "flipped", "the pennant direction"),
      diff("crate-stack", 148, 468, 48, "count", "the crate stack"),
    ],
  },
  {
    id: "greenhouse",
    title: "Greenhouse Morning",
    subtitle: "Glass, leaves and one very proud cactus",
    difficulty: "Easy",
    timeLimit: 165,
    hints: 3,
    differences: [
      diff("hero-flower", 118, 196, 46, "colour", "the great flower"),
      diff("hanging-pot", 302, 118, 44, "missing", "a hanging pot vanished"),
      diff("butterfly", 456, 198, 40, "count", "an extra butterfly"),
      diff("watering-can", 518, 458, 44, "colour", "the watering can"),
      diff("cactus-bloom", 212, 408, 42, "shape", "the cactus bloom"),
      diff("rose-window", 402, 238, 44, "pattern", "the round window"),
      diff("striped-pot", 92, 472, 44, "pattern", "the striped pot"),
      diff("festoon-bulb", 352, 66, 38, "lit", "one festoon bulb"),
    ],
  },
  {
    id: "night-market",
    title: "Lantern Night Market",
    subtitle: "Steam, bunting and a cat on the crates",
    difficulty: "Medium",
    timeLimit: 180,
    hints: 3,
    differences: [
      diff("big-lantern", 108, 128, 48, "colour", "the great lantern"),
      diff("awning-stripes", 182, 296, 50, "pattern", "the awning stripes"),
      diff("sign-symbol", 332, 182, 42, "symbol", "the sign symbol"),
      diff("crate-cat", 498, 448, 46, "missing", "the crate cat"),
      diff("steamer-stack", 258, 468, 50, "count", "the steamer stack"),
      diff("balloon", 542, 112, 42, "count", "an extra balloon"),
      diff("festoon-glow", 424, 84, 38, "lit", "one festoon bulb"),
      diff("vendor-hat", 384, 362, 42, "colour", "the vendor's hat"),
      diff("bunting-shape", 62, 232, 40, "shape", "the bunting shape"),
    ],
  },
  {
    id: "snowy-station",
    title: "Snowy Station",
    subtitle: "The evening train, five minutes late",
    difficulty: "Medium",
    timeLimit: 190,
    hints: 3,
    differences: [
      diff("station-clock", 304, 118, 44, "symbol", "the station clock"),
      diff("train-window", 168, 338, 42, "lit", "a train window"),
      diff("snowman-scarf", 502, 428, 44, "colour", "the snowman's scarf"),
      diff("lost-suitcase", 108, 472, 44, "missing", "a suitcase vanished"),
      diff("platform-sign", 434, 192, 42, "symbol", "the platform sign"),
      diff("pine-star", 72, 242, 40, "count", "a star on the pine"),
      diff("platform-lamp", 542, 282, 40, "lit", "the platform lamp"),
      diff("train-stripe", 362, 392, 48, "colour", "the train stripe"),
      diff("icicle-row", 252, 502, 44, "count", "the icicles"),
    ],
  },
  {
    id: "aquarium",
    title: "Aquarium Hall",
    subtitle: "Slow water, bright fish, buried treasure",
    difficulty: "Tricky",
    timeLimit: 200,
    hints: 3,
    differences: [
      diff("hero-fish", 182, 202, 50, "colour", "the great fish"),
      diff("sea-turtle", 462, 142, 48, "missing", "the sea turtle"),
      diff("bubble-trail", 322, 302, 42, "count", "the bubble trail"),
      diff("coral-fan", 102, 468, 46, "shape", "the coral fan"),
      diff("fish-school", 502, 332, 46, "count", "the fish school"),
      diff("porthole-light", 262, 112, 42, "lit", "the porthole light"),
      diff("treasure-lid", 424, 478, 48, "shape", "the treasure lid"),
      diff("jellyfish", 92, 122, 44, "colour", "the jellyfish"),
      diff("starfish", 302, 502, 40, "count", "an extra starfish"),
    ],
  },
  {
    id: "rooftop-festival",
    title: "Rooftop Festival",
    subtitle: "Every roof in town is celebrating",
    difficulty: "Fiendish",
    timeLimit: 215,
    hints: 3,
    differences: [
      diff("moon-phase", 520, 82, 44, "shape", "the moon"),
      diff("roof-lantern", 122, 302, 42, "lit", "a rooftop lantern"),
      diff("roof-cat", 302, 226, 46, "moved", "the roof cat moved"),
      diff("curtain-pattern", 202, 402, 44, "pattern", "the curtains"),
      diff("chimney-smoke", 452, 214, 44, "count", "the chimney smoke"),
      diff("festival-kite", 182, 112, 42, "count", "an extra kite"),
      diff("banner-symbol", 362, 362, 42, "symbol", "the banner symbol"),
      diff("balcony-flowers", 540, 468, 42, "count", "the balcony flowers"),
      diff("tile-patch", 92, 392, 46, "colour", "a patch of roof tiles"),
      diff("string-lantern", 422, 142, 40, "colour", "one string lantern"),
    ],
  },
];

export const TOTAL_DIFFERENCES = SCENES.reduce((sum, scene) => sum + scene.differences.length, 0);

export function sceneByIndex(index) {
  return SCENES[Math.max(0, Math.min(SCENES.length - 1, index))];
}

export function differenceKindsUsed() {
  const kinds = new Map();
  for (const scene of SCENES) {
    for (const entry of scene.differences) kinds.set(entry.kind, (kinds.get(entry.kind) || 0) + 1);
  }
  return kinds;
}
