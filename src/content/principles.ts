export type Principle = {
  slug: string;
  title: string;
  /** One line, for the overview cards. */
  summary: string;
  intro: string;
  guidelines: { title: string; body: string }[];
  do: string[];
  dont: string[];
};

export const principles: Principle[] = [
  {
    slug: "consistency",
    title: "Consistency",
    summary: "One ground, one set of tokens, one meaning per color.",
    intro:
      "A kotekan only works when both players are tuned to the same scale. The app is the same: every screen draws from the same ground, the same tokens and the same components, so moving between them never feels like moving between apps.",
    guidelines: [
      {
        title: "One ground",
        body: "Every screen sits on Putih, with the split gate's silhouette reaching in from each side: in the story, every screen after launch is inside the gate. It has been one surface since October 2026; the November redesign turned that surface from warm brown to paper.",
      },
      {
        title: "Tokens, not values",
        body: "Every color is in the asset catalog under its Balinese name and read through Theme, so a designer can change a color without a code edit. A view never writes a hex value of its own.",
      },
      {
        title: "Name the job, not the paint",
        body: "onButtonFill is only correct on top of buttonFill, and the pair moves together. The old names (cream, ink, gold) are kept because some 250 call sites use them; what changed is what they point at, so read Theme.swift before trusting a name.",
      },
      {
        title: "Same color, same meaning, everywhere",
        body: "Polos is Merah and sangsih is Sangsih blue on the score, the picker cards and the Polos / Sangsih switch alike. A miss is Merah tua, never Merah, or a missed polos note would read as the note itself.",
      },
      {
        title: "One size per bar",
        body: "AppButtonSize holds the height, padding, depth and label size of every control. Every control in a bar takes the same size, labelled or icon-only, primary or not; no call site picks a height of its own.",
      },
    ],
    do: ["Reach for Theme tokens and the shared controls in Core/UI/Buttons first.", "Add a new color to the asset catalog, with a name for its job."],
    dont: ["Write a hex value or a font size into a feature view.", "Reuse a voice color (polos, sangsih) to mean a state."],
  },
  {
    slug: "usability",
    title: "Usability",
    summary: "Built for someone standing at an instrument with a mallet in each hand.",
    intro:
      "Kotek is used at arm's length, in landscape, by someone standing over a gangsa holding a mallet. Every decision starts there: the target has to be easy to hit, the way on has to be obvious, and the feedback has to be immediate.",
    guidelines: [
      {
        title: "One red button per screen",
        body: "Merah is the one thing to tap next. Every other control is white and outlined, Krem and quiet, or plain words like Skip, so the way on is the only filled red on the screen. Even Delete is a secondary with red type: it is precisely not the thing being recommended.",
      },
      {
        title: "44 points, whatever is drawn",
        body: "Every control has at least a 44 × 44 point target, the Human Interface Guidelines minimum. A compact control is drawn 36 points tall and a sensor chip 32, but each is targeted at 44 without changing what is drawn.",
      },
      {
        title: "It looks pressable before you press it",
        body: "Controls stand on a darker edge a few points below them and sink onto it while held. A quiet control stands on nothing, so it never looks more pressable than the way on.",
      },
      {
        title: "Every control answers",
        body: "Buttons and switches strike a kajar tick when they act, so a press is confirmed by ear while the eyes are on the bilah. A disabled control never ticks, because nothing happened. Sliders don't tick at all: a tick per step is a machine gun.",
      },
      {
        title: "Labels never wrap",
        body: "Button labels are short. A label that would wrap is clipped instead, which reads as “shorten this” rather than as a broken control.",
      },
    ],
    do: ["Give every tappable thing a 44-point target.", "Make the screen's way on the only Merah button on it."],
    dont: ["Put two primary buttons on one screen.", "Shrink a target to fit a layout."],
  },
  {
    slug: "accessibility",
    title: "Accessibility",
    summary: "Readable, operable and calm for everyone who picks up a mallet.",
    intro:
      "Accessibility is not a separate mode. The same choices that make Kotek usable over an instrument (big targets, clear type, feedback that isn't only visual) make it usable for people who see, hear or move differently.",
    guidelines: [
      {
        title: "Gold is never words",
        body: "Kuning is about 1.8:1 on Putih: a fill, a ring, a beam, never type. A gold label uses Theme.goldText, Kuning deepened toward Ireng until it reads. Headings and body text are Ireng.",
      },
      {
        title: "Never below 11 points",
        body: "11 points is Caption 2, the smallest size iOS allows. The body face clamps anything smaller, so a label can't be set at 9 or 10 by accident.",
      },
      {
        title: "Respect Reduce Motion",
        body: "With Reduce Motion on, the gate silhouettes are simply there instead of sliding in, Kipli's words appear whole instead of typing out, and his mouth stays still.",
      },
      {
        title: "Name what has no words",
        body: "Icon-only buttons carry an accessibility label (“Back”, “Delete Pemade 1”, not “trash”). Kipli is read as one element: “Kipli says: …”. A switch drawn by hand is still read as a system switch.",
      },
      {
        title: "Don't rely on color alone",
        body: "A gangsa card marks Sound clips and Sensors with a tick or an empty circle as well as the color. A bilah tile that has been heard is ticked, not only green. The Results verdict says the words.",
      },
    ],
    do: ["Test with Reduce Motion, VoiceOver and the largest text size.", "Check a new color pair on the Colors page before shipping it."],
    dont: ["Set text in Kuning.", "Set text below 11 points."],
  },
  {
    slug: "aesthetics",
    title: "Aesthetics",
    summary: "Nawa Sanga colors on paper, tactile controls, and a guide with a face.",
    intro:
      "Kotek should feel like the place it comes from: the colors of canang sari offerings, cloth hems and carved gates, and controls you can almost feel under a finger.",
    guidelines: [
      {
        title: "Nawa Sanga",
        body: "Red is courage, gold is reward, the deep blue-black is calm focus, and white is a fresh start: the Balinese directions of the gods, the same colors students see in canang sari. Color beyond them is reserved for a job.",
      },
      {
        title: "Gold means you did well, or this is yours",
        body: "A hit, a done step, the selected card, the playhead's beam. Gold is never decoration, so when it appears it means something.",
      },
      {
        title: "Tumpal only on the selected card",
        body: "The row of gold triangles, each with a red tooth inside, is the hem of a Balinese cloth. It hangs from the top of the selected card and nowhere else: it is how the rail says which one is yours.",
      },
      {
        title: "Solid and tactile, not glass",
        body: "Every control is a solid fill on a darker edge. It was Liquid Glass until November 2026; glass is iOS-only and the app is going to Android, and a fill and an edge are the same on both.",
      },
      {
        title: "Kipli speaks in the outlined bubble",
        body: "Anything a screen needs to explain is said by Kipli, the mascot, in first person and in the white bubble ringed in Ireng. His words type out as he says them, and his face is happy, sad or angry to match.",
      },
      {
        title: "A voice and an interface",
        body: "Katibeh carries the voice in titles and headings, in sentence case; SF Pro Rounded carries everything you read and tap.",
      },
    ],
    do: ["Keep new chrome inside Nawa Sanga.", "Let Kipli say what a screen is for.", "Keep the tumpal for the one selected card."],
    dont: ["Add a new accent color for decoration.", "Use gold for anything that isn't a reward or a selection.", "Bring back glass, or any material Android can't draw."],
  },
];
