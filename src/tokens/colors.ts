import catalog from "./catalog.json";

/**
 * Every color the app paints with, grouped by job.
 *
 * `asset` colors come from the iOS asset catalog via `npm run sync-tokens`,
 * so they can't drift from the app. `literal` colors are hex values written
 * in Theme.swift itself; they're copied here by hand and say so. `mixed`
 * colors are two tokens blended in code (`Color.mix(with:by:)`, in a
 * perceptual space); the hex shown is a close web approximation.
 */

type Catalog = keyof typeof catalog.colors;

export type ColorToken = {
  name: string;
  hex: string;
  /** How Swift code reaches it. */
  swift: string;
  /** Where the value lives in the app. */
  source: "asset" | "literal" | "mixed" | "artwork";
  /** The short job, under the name: "Primary action · polos". */
  job: string;
  role: string;
  /** In the asset catalog, but no code reads it yet. */
  unused?: boolean;
};

const asset = (name: Catalog) => catalog.colors[name];

/**
 * Nawa Sanga: the Balinese directions of the gods, and the colours students
 * already know from canang sari offerings. The four directions come first,
 * then the colours that work alongside them.
 */
export const nawaSanga: (ColorToken & { direction: string })[] = [
  { name: "Merah", hex: asset("Merah"), swift: "Theme.merah · Theme.primary", source: "asset", job: "Primary action · polos", direction: "Brahma, south", role: "Courage: the one thing to tap next. Also polos, the steady half on the beat." },
  { name: "Kuning", hex: asset("Kuning"), swift: "Theme.kuning · Theme.gold", source: "asset", job: "Reward · focus · hit", direction: "Mahadewa, west", role: "Success: a hit, the beam, the selected card. A fill, a ring or a beam, never words." },
  { name: "Ireng", hex: asset("Ireng"), swift: "Theme.ireng · Theme.cream", source: "asset", job: "Text · damp", direction: "Wisnu, north", role: "Calm, steady focus: every heading and all body text, the selected chip, and damp." },
  { name: "Putih", hex: asset("Putih"), swift: "Theme.putih · Theme.ground", source: "asset", job: "Canvas", direction: "Iswara, east", role: "A fresh start every session: the ground every screen sits on." },
];

export const colorGroups: { title: string; intro: string; tokens: ColorToken[] }[] = [
  {
    title: "Alongside",
    intro:
      "Six more colors, each with one job. The two voices never swap, the green only ever says all good, and the two darker edges are what the tactile controls stand on.",
    tokens: [
      { name: "Sangsih blue", hex: asset("SangsihBlue"), swift: "Theme.sangsihBlue", source: "asset", job: "Sangsih notes", role: "The partner part, never confused with polos." },
      { name: "Pandan", hex: asset("Pandan"), swift: "Theme.pandan · Theme.ok", source: "asset", job: "Sensor on · switches", role: "Leaf green for all good: a switch that's on, a bilah that has been heard, a connected sensor." },
      { name: "Kayu", hex: asset("Kayu"), swift: "Theme.kayu", source: "asset", job: "Bilah", role: "Warm wood, so the screen feels like the real gangsa: the bilah tile as it listens, and an almost-on-time strike." },
      { name: "Merah tua", hex: asset("MerahTua"), swift: "Theme.merahTua · Theme.buttonBase", source: "asset", job: "Button base", role: "The tactile edge under the primary button. Also a miss, a wrong key and the plain-text Skip." },
      { name: "Krem", hex: asset("Krem"), swift: "Theme.krem · Theme.deep", source: "asset", job: "Secondary surfaces", role: "Quiet buttons, a switcher's track, the stepper's circles, a bilah not heard yet." },
      { name: "Garis", hex: asset("Garis"), swift: "Theme.garis · Theme.hairline", source: "asset", job: "Outlines", role: "The outline on secondary buttons and the edge under them; a switch that is off." },
    ],
  },
  {
    title: "Neutrals",
    intro:
      "What isn't Nawa Sanga: white for what is raised off the ground, the beige the gate silhouettes are drawn in, and a cool grey for supporting text.",
    tokens: [
      { name: "Surface", hex: asset("Surface"), swift: "Theme.surface", source: "asset", job: "Raised", role: "White: a card, an outlined button, a field, Kipli's bubble, a dialog. Also the type on any filled button." },
      { name: "PatternBackground", hex: asset("PatternBackground"), swift: "Theme.pattern", source: "asset", job: "Gate silhouettes", role: "The split gate at each side of the screen, flat, a step off the ground." },
      { name: "DescriptionText", hex: asset("DescriptionText"), swift: "Theme.description · Theme.stone", source: "asset", job: "Supporting text", role: "Descriptions, metadata, captions, eyebrows and the step counter." },
      { name: "Gold text", hex: "#8D7044", swift: "Theme.goldText", source: "mixed", job: "Gold as type", role: "Kuning deepened 45% toward Ireng until it reads. Kuning itself is about 1.8:1 on Putih." },
      { name: "BrandRed", hex: asset("BrandRed"), swift: "Theme.brandRed", source: "asset", job: "Wordmark", role: "The logo's own red, kept apart from Merah: the wordmark is artwork.", unused: true },
    ],
  },
  {
    title: "The two halves",
    intro:
      "Polos and sangsih keep their own color wherever they appear: the score, the picker cards, the Polos / Sangsih switch, the voice mixer. Polos is Merah, sangsih is Sangsih blue, both as solid tiles.",
    tokens: [
      { name: "Polos", hex: asset("Merah"), swift: "Theme.polosVoice", source: "asset", job: "Merah", role: "The steady half, on the beat." },
      { name: "Sangsih", hex: asset("SangsihBlue"), swift: "Theme.sangsihVoice", source: "asset", job: "Sangsih blue", role: "The half that answers between the beats." },
    ],
  },
  {
    title: "Judgement",
    intro:
      "How a strike landed, in the palette's own meanings: gold is reward, so a hit is gold; a miss and a wrong key are the deep red. Not Merah: with polos Merah, a red miss on a polos note would read as the note itself.",
    tokens: [
      { name: "Hit", hex: asset("Kuning"), swift: "Theme.hit", source: "asset", job: "Kuning", role: "Perfect. Good is the same gold at 80%." },
      { name: "Almost", hex: asset("Kayu"), swift: "Theme.upcoming", source: "asset", job: "Kayu", role: "Early or late enough to say so: gold with the light gone out of it." },
      { name: "Miss", hex: asset("MerahTua"), swift: "Theme.miss · Theme.wrong", source: "asset", job: "Merah tua", role: "A note not struck, or the wrong bilah. Also a locked kotekan's “Needs 10 keys”." },
    ],
  },
  {
    title: "Status",
    intro: "Whether the strike controller is with us, on the sensor chip and the status dots.",
    tokens: [
      { name: "OK", hex: asset("Pandan"), swift: "Theme.ok", source: "asset", job: "Pandan", role: "Connected, checked, all good." },
      { name: "Pending", hex: asset("Kuning"), swift: "Theme.pending", source: "asset", job: "Kuning", role: "Still on its way: looking for sensors, connecting." },
      { name: "Destructive", hex: asset("MerahTua"), swift: "Theme.destructive", source: "asset", job: "Merah tua", role: "Something the player has to do something about: sensors changed, check them." },
    ],
  },
  {
    title: "Instrument",
    intro:
      "The gangsa the app draws. Its bilah are gold, as the designer's gangsa draws them; a struck key lights, and the one the free hand stops goes dull.",
    tokens: [
      { name: "Bilah", hex: asset("Kuning"), swift: "Theme.bilah", source: "asset", job: "Kuning", role: "The bilah on the drawn gangsa, and the key-count preview." },
      { name: "KeyHighlight", hex: asset("KeyHighlight"), swift: "Theme.keyHighlight", source: "asset", job: "Struck", role: "A bilah as it is struck, on the landing screen's gangsa." },
      { name: "KeyDampened", hex: asset("KeyDampened"), swift: "Theme.keyDampened", source: "asset", job: "Damped", role: "A bilah the free hand has just stopped ringing." },
      { name: "Bronze", hex: "#C9A876", swift: "Theme.bronze", source: "literal", job: "Wells", role: "The faint wells behind a sensor row, at 8–20%." },
    ],
  },
  {
    title: "Colotomic",
    intro: "Gong, kempur and kajar frame the cycle rather than carry a part, so they belong to the ground: one warm family, quiet underneath the voices. Dark bronze, because on paper a cream gong vanished.",
    tokens: [
      { name: "Gong", hex: "#7B5F39", swift: "Theme.gong", source: "literal", job: "End of cycle", role: "The gong at the end of each cycle." },
      { name: "Kempur", hex: "#D9A441", swift: "Theme.kempur", source: "literal", job: "Mid-cycle", role: "The kempur's mid-cycle stroke." },
      { name: "Kajar", hex: "#A89478", swift: "Theme.kajar", source: "literal", job: "Pulse", role: "The kajar's steady pulse." },
    ],
  },
];

/** Blends the app makes in code, shown on the component pages. */
export const mixed = {
  goldText: "#8D7044",
  /** A selected gangsa card's photo band: Kuning 72% toward white. */
  goldWash: "#FDEBCE",
  /** The edge under a selected card: Kuning 12% toward Merah tua. */
  goldBase: "#ECA430",
  /** The edge under a heard bilah: Pandan 55% toward Ireng. */
  doneBase: "#2A574D",
  /** A disabled primary: Merah and Merah tua washed 60% into Putih. */
  disabledFill: "#F8B6A3",
  disabledBase: "#E0AA9B",
};

/** The tokens the site itself is painted with. */
export const palette = {
  ground: asset("Putih"),
  pattern: asset("PatternBackground"),
  surface: asset("Surface"),
  deep: asset("Krem"),
  ink: asset("Ireng"),
  description: asset("DescriptionText"),
  merah: asset("Merah"),
  merahTua: asset("MerahTua"),
  kuning: asset("Kuning"),
  goldText: mixed.goldText,
  garis: asset("Garis"),
  pandan: asset("Pandan"),
  sangsih: asset("SangsihBlue"),
  kayu: asset("Kayu"),
};
