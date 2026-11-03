/**
 * Space and size. The scale is the design system's 8-point grid. The app
 * still writes values inline (`spacing: 10`, `.padding(.horizontal, 24)`);
 * `uses` counts how often each appears as a `spacing:` or `padding` today,
 * so it's visible which steps the app already lives on and which it still
 * has to move to.
 */

export const spaceScale = [
  { token: "space-1", value: 8, uses: 29, role: "Between chips in a row; title to its metadata." },
  { token: "space-2", value: 16, uses: 19, role: "Card padding; space under the footer (Theme.footerBottom)." },
  { token: "space-3", value: 24, uses: 15, role: "Screen gutters; a dialog's padding." },
  { token: "space-4", value: 32, uses: 5, role: "Between Kipli and what he is introducing." },
  { token: "space-5", value: 40, uses: 11, role: "Between sections of a screen." },
  { token: "space-6", value: 48, uses: 0, role: "Above a screen's first section." },
  { token: "space-7", value: 56, uses: 0, role: "Large breaks." },
  { token: "space-8", value: 64, uses: 0, role: "The largest break; hero spacing." },
];

/** The half step, for the tightest pairs only (an icon and its label). */
export const halfStep = { value: 4, uses: 26 };

/** Values in use that sit off the grid, most used first. Move them to the nearest step when you next touch them. */
export const offScale = [
  { value: 10, uses: 49, to: 8 },
  { value: 14, uses: 44, to: 16 },
  { value: 12, uses: 35, to: "8 or 16" },
  { value: 6, uses: 28, to: "4 or 8" },
  { value: 18, uses: 9, to: 16 },
  { value: 22, uses: 8, to: 24 },
  { value: 28, uses: 8, to: "24 or 32" },
  { value: 20, uses: 5, to: 24 },
];

/** AppButtonSize: one size per bar, so no call site picks a height of its own. */
export const buttonSizes = [
  { name: "Compact", swift: ".compact", height: 36, depth: 2, padding: 16, label: 14, role: "Top-bar chips, dialog buttons, tools, utilities inside a card. Drawn at 36, targeted at 44." },
  { name: "Regular", swift: ".regular", height: 44, depth: 3, padding: 22, label: 16, role: "Everything in a normal bar, and every standard icon circle." },
  { name: "Large", swift: ".large", height: 52, depth: 4, padding: 28, label: 19, role: "A lone hero button: the screen's way on. Never in a bar with other controls." },
];

export const metrics = [
  { name: "Card radius", value: "20", swift: "pickerCard(radius:)", role: "Picker cards and the dashed Add card." },
  { name: "Dialog radius", value: "22", swift: "ConfirmDialog · BusyOverlay", role: "Floating panels over a scrim." },
  { name: "Field radius", value: "14", swift: "Theme.radius", role: "Text fields, Kipli's bubble, wells." },
  { name: "Bilah tile radius", value: "10", swift: "NoteKeyBarsView", role: "The numbered bilah tiles." },
  { name: "Primary height", value: "52", swift: "Theme.buttonHeight", role: "A large button, so Sign in with Apple sits level beside it." },
  { name: "Card depth", value: "5", swift: "pickerCard", role: "How far a selected card stands off its gold edge." },
  { name: "Touch target", value: "44 × 44", swift: "AppControlSurface", role: "The HIG minimum, for every control, whatever is drawn." },
  { name: "Screen gutter", value: "24", swift: "TopBar(edgeInset:)", role: "Horizontal padding at the screen edge. The pickers pass 0." },
];
