/**
 * The type scale. The app sets sizes directly (`.serif(26)`, `.sans(13)`), so
 * these names are Laras's, given to the sizes the app actually uses, and
 * matched to the design system's Hi-fi styles where there is one. `uses`
 * counts call sites in the app at the time of writing, to show which sizes
 * carry the interface and which are one-offs.
 */

export type TypeStyle = {
  name: string;
  /** The design system's text style this size plays, where it names one. */
  hifi?: string;
  face: "display" | "text";
  size: number;
  /** Line height, where Apple's type ramp sets one. */
  lineHeight?: number;
  weight: number;
  tracking?: number;
  uppercase?: boolean;
  swift: string;
  role: string;
  uses?: number;
  sample: string;
};

export const typeScale: TypeStyle[] = [
  { name: "Countdown", face: "display", size: 96, weight: 400, swift: ".serif(96)", role: "The resume count over a paused waterfall.", uses: 2, sample: "3" },
  { name: "Numeral", face: "display", size: 64, weight: 400, swift: ".serif(64) · AppStepper", role: "Big numbers: the start countdown, the stepper's default.", uses: 1, sample: "10" },
  { name: "Hero", face: "display", size: 44, weight: 400, swift: ".serif(44)", role: "The key-count stepper's number; a setup step's big status.", uses: 1, sample: "10" },
  { name: "Title L", hifi: "Hi-fi/Title L", face: "display", size: 40, weight: 400, swift: ".serif(40)", role: "The Results headline.", uses: 1, sample: "Your hands are learning." },
  { name: "Title", hifi: "Hi-fi/Title", face: "display", size: 34, weight: 400, swift: ".serif(34)", role: "A setup step's heading.", uses: 4, sample: "Choose your kotekan" },
  { name: "Screen title", face: "display", size: 28, weight: 400, swift: "TopBar · .serif(28)", role: "The top bar's title, leading and in sentence case (22 when compact).", sample: "Choose your gangsa" },
  { name: "Headline", hifi: "Hi-fi/Headline", face: "display", size: 26, weight: 400, swift: ".serif(26)", role: "A kotekan card's name; empty states.", uses: 7, sample: "Ubitan Nyendok" },
  { name: "Dialog title", face: "display", size: 24, weight: 400, tracking: 1.5, uppercase: true, swift: "ConfirmDialog · .serif(24)", role: "The one display style still uppercase and tracked.", uses: 7, sample: "Delete this gangsa?" },
  { name: "Card name", face: "display", size: 22, weight: 400, swift: ".serif(22)", role: "A gangsa card's name; compact titles.", uses: 5, sample: "Pemade 1" },
  { name: "Primary label", face: "text", size: 19, weight: 700, swift: "appLabel(.large, .primary)", role: "The large primary button: bold, sentence case. 16 regular, 14 compact.", sample: "Next" },
  { name: "Body", hifi: "Hi-fi/Body", face: "text", size: 17, lineHeight: 22, weight: 400, swift: ".sans(17)", role: "Fields, popover titles (semibold), the plain Skip (semibold).", uses: 7, sample: "One slower cycle and you will lock it in." },
  { name: "Body emph", hifi: "Hi-fi/Body Emph", face: "text", size: 16, lineHeight: 21, weight: 600, swift: "appLabel(.regular)", role: "Secondary, quiet and selected button labels; Kipli's intro bubble.", uses: 7, sample: "Play again" },
  { name: "Callout", hifi: "Hi-fi/Callout", face: "text", size: 15, lineHeight: 20, weight: 400, swift: ".sans(15)", role: "Kipli's bubble; descriptions under a headline.", uses: 11, sample: "Om Swastiastu! I will guide you." },
  { name: "Small", face: "text", size: 14, weight: 400, swift: ".sans(14)", role: "Dialog and popover messages; compact button labels.", uses: 23, sample: "You can still play along, but your hits won't be scored." },
  { name: "Footnote", hifi: "Hi-fi/Footnote", face: "text", size: 13, lineHeight: 18, weight: 500, swift: ".sans(13, weight: .medium)", role: "Metadata and status. The most used size in the app.", uses: 35, sample: "0:02 · 60 BPM" },
  { name: "Subhead emph", hifi: "Hi-fi/Subhead Emph", face: "text", size: 12, weight: 600, swift: ".sans(12, weight: .semibold)", role: "Chips and setup marks: Sensor on, Sound clips.", uses: 21, sample: "Sensor on" },
  { name: "Caption", hifi: "Hi-fi/Caption", face: "text", size: 12, weight: 700, tracking: 1, uppercase: true, swift: "SetupHeader", role: "The step counter.", sample: "Step 1 of 3" },
  { name: "Eyebrow", face: "text", size: 12, weight: 600, tracking: 2.5, uppercase: true, swift: "SectionLabel · .eyebrow()", role: "Section labels above a group.", uses: 12, sample: "Name" },
  { name: "Caption 2", face: "text", size: 11, lineHeight: 13, weight: 400, swift: ".sans(11)", role: "The floor. Nothing is set smaller.", uses: 15, sample: "Caption 2 is the smallest size iOS allows." },
];

export const faces = [
  {
    name: "Katibeh",
    css: "var(--font-display)",
    swift: "Font.serif(_:)",
    role: "The display face: titles, headings and big numerals. It carries the app's voice, always in Ireng.",
    notes: [
      "The design system names Fraunces Black. The app keeps Katibeh for now, so Laras does too.",
      "One weight only. A weight passed to .serif() is honoured only by the system fallback.",
      "Sentence case: “Choose your gangsa”. Only the confirm dialog's title is still uppercase and tracked.",
      "Bundled (UIAppFonts) and resolved once by PostScript name. It sits high in its line box, so the top bar nudges it down to the buttons' middle.",
      "Licensed under the SIL Open Font License.",
    ],
  },
  {
    name: "SF Pro Rounded",
    css: "var(--font-text)",
    swift: "Font.sans(_:weight:)",
    role: "The interface face: body, labels, buttons, everything you read and tap that isn't a heading.",
    notes: [
      "San Francisco's own rounded cut, as the design system asks, so every weight and the automatic Text and Display optical sizes come with it.",
      "Its Text optical size opens the spacing below 20pt, which is where this app mostly lives: read at arm's length by someone holding a mallet.",
      "Never below 11pt. .sans() clamps anything smaller.",
      "On the web it's ui-rounded, which Safari maps to SF Pro Rounded; other browsers fall back to the system face.",
    ],
  },
];
