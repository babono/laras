"use client";
/* eslint-disable @next/next/no-img-element -- static export, plain SVGs */

/**
 * Web replicas of the app's components, built from the same numbers as the
 * SwiftUI originals (sizes in pt are px here). They are for looking at, not
 * for shipping: the app's components live in Core/UI.
 */

import { useState, type CSSProperties, type ReactNode } from "react";
import { mixed } from "@/tokens/colors";
import {
  AppleLogo,
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronUpDown,
  CircleCheck,
  CircleEmpty,
  Ellipsis,
  Eraser,
  Help,
  Mic,
  Minus,
  PianoKeys,
  Plus,
  Rerecord,
  Sensor,
  SensorOff,
  Speaker,
  Waveform,
} from "./icons";

// MARK: - The control surface

type Size = "compact" | "regular" | "large";
type Look = "primary" | "secondary" | "quiet" | "selected";

/** AppButtonSize. */
const sizes: Record<Size, { height: number; depth: number; padding: number; label: number; symbol: number }> = {
  compact: { height: 36, depth: 2, padding: 16, label: 14, symbol: 14 },
  regular: { height: 44, depth: 3, padding: 22, label: 16, symbol: 16 },
  large: { height: 52, depth: 4, padding: 28, label: 19, symbol: 18 },
};

/** AppControlSurface: fill, outline, base and sink for each look. */
function surface(look: Look, disabled: boolean, tint?: string) {
  switch (look) {
    case "primary":
      return {
        className: "text-white font-bold",
        fill: disabled ? mixed.disabledFill : "var(--merah)",
        base: disabled ? mixed.disabledBase : "var(--merah-tua)",
        text: disabled ? "rgb(255 255 255 / 0.75)" : undefined,
      };
    case "secondary":
      return {
        className: "border border-garis font-semibold",
        fill: "var(--surface)",
        base: "var(--garis)",
        text: disabled ? "color-mix(in srgb, var(--ink) 40%, transparent)" : (tint ?? "var(--ink)"),
      };
    case "quiet":
      return {
        className: "font-semibold",
        fill: "var(--deep)",
        text: disabled ? "color-mix(in srgb, var(--ink) 40%, transparent)" : "var(--ink)",
      };
    case "selected":
      return { className: "sunk text-white font-semibold", fill: tint ?? "var(--ink)" };
  }
}

/** One control: a capsule or a circle on its base, inside a target of at least 44. */
function Control({
  look = "secondary",
  size = "regular",
  circle = false,
  disabled = false,
  tint,
  label,
  pressed,
  onClick,
  children,
}: {
  look?: Look;
  size?: Size;
  circle?: boolean;
  disabled?: boolean;
  /** Secondary: the label's color. Selected: the fill. */
  tint?: string;
  label?: string;
  /** For a control that is one of a set: aria-pressed. */
  pressed?: boolean;
  onClick?: () => void;
  children: ReactNode;
}) {
  const s = sizes[size];
  const v = surface(look, disabled, tint);
  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={pressed}
      disabled={disabled}
      onClick={onClick}
      className={`inline-flex min-h-11 min-w-11 items-center justify-center ${disabled ? "cursor-not-allowed" : "tactile-press"}`}
    >
      <span
        className={`tactile flex items-center justify-center rounded-full whitespace-nowrap ${v.className}`}
        style={
          {
            height: s.height,
            width: circle ? s.height : undefined,
            paddingInline: circle ? 0 : s.padding,
            gap: size === "compact" ? 8 : 10,
            fontSize: s.label,
            background: v.fill,
            color: v.text,
            "--base": "base" in v ? v.base : "transparent",
            "--depth": `${s.depth}px`,
          } as CSSProperties
        }
      >
        {children}
      </span>
    </button>
  );
}

const icon = (size: Size) => ({ width: sizes[size].symbol + 2, height: sizes[size].symbol + 2 });

function TextButton({ children }: { children: ReactNode }) {
  return (
    <button type="button" className="grid min-h-11 min-w-11 place-items-center px-1 text-[17px] font-semibold text-merah-tua">
      {children}
    </button>
  );
}

function AppleButton() {
  return (
    <button
      type="button"
      className="flex h-[52px] w-[281px] items-center justify-center gap-1.5 rounded-full bg-black text-[19px] font-semibold text-white"
    >
      <AppleLogo className="size-5" />
      Continue with Apple
    </button>
  );
}

// MARK: - Switcher, menu, stepper, toggle

function SwitcherToggle({ options, tints }: { options: string[]; tints?: Record<string, string> }) {
  const [chosen, setChosen] = useState(options[0]);
  const s = sizes.compact;
  return (
    <div className="flex rounded-full bg-deep" role="group">
      {options.map((o) => {
        const selected = o === chosen;
        const tint = tints?.[o];
        return (
          <button
            key={o}
            type="button"
            aria-pressed={selected}
            onClick={() => setChosen(o)}
            className="relative flex items-center font-semibold whitespace-nowrap"
            style={{ height: s.height, paddingInline: s.padding - 3, fontSize: s.label }}
          >
            {selected && (
              <span
                aria-hidden
                className="absolute inset-[3px] rounded-full shadow-[0_1px_2px_rgb(30_36_53/0.12)]"
                style={{ background: tint ?? "var(--surface)" }}
              />
            )}
            <span
              className="relative"
              style={{ color: selected && tint ? "white" : `color-mix(in srgb, var(--ink) ${selected ? 100 : 65}%, transparent)` }}
            >
              {o}
            </span>
          </button>
        );
      })}
    </div>
  );
}

function SwitcherPills({ options, size = "compact", tints }: { options: string[]; size?: Size; tints?: Record<string, string> }) {
  const [chosen, setChosen] = useState(options[0]);
  return (
    <div className="flex gap-2" role="group">
      {options.map((o) => {
        const selected = o === chosen;
        const tint = tints?.[o];
        return (
          <Control
            key={o}
            look={selected ? "selected" : "secondary"}
            size={size}
            tint={selected ? tint : undefined}
            pressed={selected}
            onClick={() => setChosen(o)}
          >
            {tint && <span aria-hidden className="h-2 w-3.5 rounded-[2.5px]" style={{ background: selected ? "white" : tint }} />}
            {o}
          </Control>
        );
      })}
    </div>
  );
}

function MenuPicker({ value, lead }: { value: string; lead?: ReactNode }) {
  return (
    <Control size="compact">
      {lead}
      {value}
      <ChevronUpDown className="size-3" />
    </Control>
  );
}

function Stepper() {
  const [value, setValue] = useState(10);
  const [min, max] = [4, 14];
  return (
    <div className="flex items-center gap-[22px]">
      <Control look="quiet" size="large" circle label="Fewer" disabled={value <= min} onClick={() => setValue(value - 1)}>
        <Minus style={icon("large")} />
      </Control>
      <output aria-live="polite" className="min-w-[70px] text-center font-display text-[64px] leading-none text-ink">
        {value}
      </output>
      <Control look="quiet" size="large" circle label="More" disabled={value >= max} onClick={() => setValue(value + 1)}>
        <Plus style={icon("large")} />
      </Control>
    </div>
  );
}

function Switch({ on, onChange, label }: { on: boolean; onChange?: () => void; label: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={onChange}
      className="grid min-h-11 shrink-0 place-items-center"
    >
      <span className={`relative block h-[31px] w-[51px] rounded-full transition-colors ${on ? "bg-pandan" : "bg-garis"}`}>
        <span
          className={`absolute top-[3px] left-[3px] size-[25px] rounded-full bg-surface shadow-[0_1px_1.5px_rgb(30_36_53/0.18)] transition-transform ${
            on ? "translate-x-5" : ""
          }`}
        />
      </span>
    </button>
  );
}

function ToggleRow() {
  const [on, setOn] = useState(true);
  return (
    <div className="flex w-[min(420px,80vw)] items-center justify-between gap-6 rounded-card border border-garis/60 bg-surface px-5 py-3">
      <div>
        <p className="text-[17px] font-semibold text-ink">Partner&apos;s voice</p>
        <p className="mt-0.5 text-[13px] text-description">Plays the other half, as a partner would.</p>
      </div>
      <Switch on={on} onChange={() => setOn(!on)} label="Partner's voice" />
    </div>
  );
}

// MARK: - Headers

function StepCounter({ step, total = 3 }: { step: number; total?: number }) {
  return (
    <div className="grid justify-items-center gap-1.5" aria-label={`Step ${step} of ${total}`}>
      <span className="text-[12px] font-bold tracking-[1px] text-description uppercase">
        Step {step} of {total}
      </span>
      <span className="flex gap-1">
        {Array.from({ length: total }, (_, i) => (
          <span key={i} className={`h-1 w-8 rounded-full ${i < step ? "bg-merah" : "bg-deep"}`} />
        ))}
      </span>
    </div>
  );
}

function SetupHeader() {
  return (
    <div className="relative flex w-[min(640px,80vw)] items-center">
      <Control circle label="Back">
        <ChevronLeft style={icon("regular")} />
      </Control>
      <div className="ml-auto flex items-center gap-2">
        <Control circle label="How Kotek works">
          <Help style={icon("regular")} />
        </Control>
        <TextButton>Skip</TextButton>
      </div>
      <div className="absolute left-1/2 -translate-x-1/2">
        <StepCounter step={2} />
      </div>
    </div>
  );
}

function SensorChip({ state }: { state: "on" | "none" | "looking" | "check" }) {
  const title = { on: "Sensor on", none: "No sensor", looking: "Looking for sensor…", check: "Check sensors" }[state];
  return (
    <span
      className={`flex h-8 items-center gap-1.5 rounded-full border border-ink/25 px-3 text-[13px] font-medium whitespace-nowrap ${
        state === "check" ? "text-merah-tua" : "text-ink/85"
      }`}
    >
      {state === "none" ? <SensorOff className="size-3.5" /> : <Sensor className="size-3.5" />}
      {title}
    </span>
  );
}

function StatusChip({ color, text }: { color: string; text: string }) {
  return (
    <span className="flex h-[30px] items-center gap-2 rounded-full border border-garis/60 bg-surface px-3 text-[12px] font-semibold whitespace-nowrap text-ink">
      <span aria-hidden className="size-2 rounded-full" style={{ background: color }} />
      {text}
    </span>
  );
}

function TopBar() {
  return (
    <div className="flex w-full min-w-[720px] items-center gap-3.5 px-6 pt-[18px] pb-7">
      <Control circle label="Back">
        <ChevronLeft style={icon("regular")} />
      </Control>
      <div className="relative min-w-0">
        <h3 className="translate-y-[4px] truncate font-display text-[28px] leading-none text-ink">Choose your kotekan</h3>
        <p className="absolute top-[38px] left-0 text-[13px] whitespace-nowrap text-description">On Pemade 1</p>
      </div>
      <div className="ml-auto flex items-center gap-3.5">
        <SensorChip state="on" />
        <MenuPicker value="Solo" />
        <Control circle label="More">
          <Ellipsis style={icon("regular")} />
        </Control>
      </div>
    </div>
  );
}

// MARK: - Kipli

const kipliAspect = 389 / 341;

function KipliFace({ mood = "happy", height }: { mood?: "happy" | "sad" | "angry"; height: number }) {
  return <img src={`/art/kipli-${mood}.svg`} alt="" width={height * kipliAspect} height={height} style={{ height, width: height * kipliAspect }} />;
}

function Bubble({ children, size = 15 }: { children: ReactNode; size?: number }) {
  return (
    <span
      className="tactile block rounded-[14px] border-[1.5px] border-ink bg-surface px-4 py-2.5 text-ink"
      style={{ fontSize: size, "--base": "var(--garis)", "--depth": "3px" } as CSSProperties}
    >
      <span className="typewriter inline-block">{children}</span>
    </span>
  );
}

function Kipli({ line, detail, intro = false }: { line: string; detail?: string; intro?: boolean }) {
  const face = intro ? 66 : 52;
  return (
    <div role="note" aria-label={`Kipli says: ${line}`} className="max-w-[460px]">
      <div className="flex items-center gap-3.5">
        <KipliFace height={face} />
        <Bubble size={intro ? 16 : 15}>{line}</Bubble>
      </div>
      {detail && (
        <p className="mt-3.5 text-[15px] text-description" style={{ paddingLeft: face * kipliAspect + 14 }}>
          {detail}
        </p>
      )}
    </div>
  );
}

// MARK: - Picker cards

/** Gold teeth with a Merah tooth inside, edge to edge: the tumpal. */
function Tumpal({ width, large }: { width: number; large?: boolean }) {
  const height = large ? 11 : 8;
  const inner = large ? 0.5 : 0.3;
  const count = Math.max(1, Math.round(width / 12));
  const w = width / count;
  const tri = (i: number, scale: number) => {
    const mid = (i + 0.5) * w;
    const tw = w * scale;
    return `M${mid - tw / 2} 0H${mid + tw / 2}L${mid} ${height * scale}Z`;
  };
  return (
    <svg aria-hidden width={width} height={height} className="block">
      <path d={Array.from({ length: count }, (_, i) => tri(i, 1)).join("")} fill="var(--kuning)" />
      <path d={Array.from({ length: count }, (_, i) => tri(i, inner)).join("")} fill="var(--merah)" />
    </svg>
  );
}

const cardWidth = 272;

function PickerCard({ selected, large, faded = 1, children }: { selected: boolean; large?: boolean; faded?: number; children: ReactNode }) {
  return (
    <div
      className={`relative shrink-0 overflow-hidden rounded-card bg-surface ${selected ? "tactile border-[3px] border-kuning" : "border-[1.5px] border-garis/60"}`}
      style={{ width: cardWidth, height: 210, "--base": mixed.goldBase, "--depth": "5px" } as CSSProperties}
    >
      <div className="size-full" style={{ opacity: faded }}>
        {children}
      </div>
      {selected && (
        <div className="absolute inset-x-0 top-0">
          <Tumpal width={cardWidth - 6} large={large} />
        </div>
      )}
    </div>
  );
}

function SetupMark({ title, done }: { title: string; done: boolean }) {
  return (
    <span className={`flex items-center gap-1 text-[12px] font-medium ${done ? "text-ink" : "text-description/70"}`}>
      {done ? <CircleCheck className="size-3" /> : <CircleEmpty className="size-3" />}
      {title}
    </span>
  );
}

function GangsaCard({ selected }: { selected: boolean }) {
  return (
    <PickerCard selected={selected} large faded={selected ? 1 : 0.55}>
      <div className="grid h-[120px] place-items-center" style={{ background: selected ? mixed.goldWash : "var(--deep)" }}>
        <img src="/art/gangsa-full.svg" alt="" width={182} height={94} className="h-[94px] w-auto" />
      </div>
      <div className="grid gap-1 px-[18px] py-2.5">
        <h4 className="font-display text-[22px] leading-tight text-ink">Pemade 1</h4>
        <p className="text-[13px] font-medium text-description">10 bilah · 2 days ago</p>
        <div className="mt-0.5 flex gap-3.5">
          <SetupMark title="Sound clips" done />
          <SetupMark title="Sensors" done={false} />
        </div>
      </div>
    </PickerCard>
  );
}

/** A figure across one page: polos low, sangsih high, interlocking. */
const figure = {
  polos: [1, null, 0, 1, null, 0, 1, null, 1, null, 0, 1, null, 0, 1, null],
  sangsih: [null, 3, 2, null, 3, 2, null, 3, null, 2, 3, null, 2, 3, null, 2],
};

function MiniScore({ playhead }: { playhead?: number }) {
  const width = cardWidth - 32 - 6;
  const height = 92;
  const rows = 4;
  const lane = height / rows;
  const slotW = width / figure.polos.length;
  const blockW = slotW * 0.82;
  const blockH = Math.max(3, Math.min(lane - 2, Math.max(7, blockW * 0.65)));
  const y = (key: number) => height - (key + 1) * lane + (lane - blockH) / 2;
  const radius = Math.min(blockW, blockH) * 0.22;
  return (
    <svg aria-hidden width={width} height={height} className="block">
      {figure.polos.map((k, i) =>
        k === null ? null : <rect key={`p${i}`} x={i * slotW} y={y(k)} width={blockW} height={blockH} rx={radius} fill="var(--merah)" />,
      )}
      {figure.sangsih.map((k, i) =>
        k === null ? null : <rect key={`s${i}`} x={i * slotW} y={y(k)} width={blockW} height={blockH} rx={radius} fill="var(--sangsih)" />,
      )}
      {playhead !== undefined && <rect x={width * playhead - 1} y={0} width={2} height={height} fill="var(--kuning)" />}
    </svg>
  );
}

function KotekanCard({ selected }: { selected: boolean }) {
  return (
    <PickerCard selected={selected} faded={selected ? 1 : 0.55}>
      <div className="flex h-full flex-col gap-2.5 p-4">
        <h4 className="pt-1.5 font-display text-[26px] leading-none text-ink">Ubitan Nyendok</h4>
        <div className="min-h-0 flex-1">
          <MiniScore playhead={selected ? 0.34 : undefined} />
        </div>
        <div className="flex h-9 items-center gap-1.5">
          <span className="text-[13px] font-medium text-description tabular-nums">60 BPM · best 77%</span>
          {selected && (
            <span className="ml-auto">
              <Control look="quiet" size="compact" circle label="Mute the preview">
                <Speaker style={icon("compact")} />
              </Control>
            </span>
          )}
        </div>
      </div>
    </PickerCard>
  );
}

function AddCard() {
  return (
    <button
      type="button"
      className="grid h-[200px] w-[220px] place-items-center content-center gap-4 rounded-card border-[1.5px] border-dashed border-garis"
    >
      <span className="grid size-12 place-items-center rounded-full bg-deep text-ink">
        <Plus className="size-6" />
      </span>
      <span className="text-[15px] font-semibold text-ink">Add your first gangsa</span>
    </button>
  );
}

// MARK: - Bilah tiles

type TileLook = "idle" | "ready" | "rerecord" | "listening" | "done";

function BilahTile({ look, number }: { look: TileLook; number: number }) {
  const t = {
    idle: { fill: "var(--deep)", base: undefined, ink: "var(--description)", glyph: null },
    ready: { fill: "var(--deep)", base: "var(--garis)", ink: "var(--ink)", glyph: <Mic className="size-5" /> },
    rerecord: { fill: "var(--deep)", base: "var(--garis)", ink: "var(--ink)", glyph: <Rerecord className="size-5" /> },
    listening: { fill: "var(--kayu)", base: undefined, ink: "var(--ink)", glyph: <Waveform className="size-5" /> },
    done: { fill: "var(--pandan)", base: mixed.doneBase, ink: "white", glyph: <Check className="size-5" /> },
  }[look];
  const label = { idle: "not heard yet", ready: "ready", rerecord: "ready to record again", listening: "listening", done: "heard" }[look];
  return (
    <div className="grid justify-items-center gap-3">
      <div
        aria-label={`Key ${number}, ${label}`}
        className={`grid h-[160px] w-[60px] grid-rows-[auto_1fr_auto] justify-items-center rounded-[10px] py-2.5 ${t.base ? "tactile" : ""} ${
          look === "idle" ? "border-[1.5px] border-dashed border-garis" : ""
        } ${look === "listening" ? "border-[2.5px] border-kuning shadow-[0_0_8px_rgb(245_179_49/0.6)]" : ""}`}
        style={{ background: t.fill, color: t.ink, "--base": t.base, "--depth": "4px" } as CSSProperties}
      >
        <span className="size-[7px] rounded-full" style={{ background: look === "done" ? "white" : "var(--garis)" }} />
        <span className="self-center">{t.glyph}</span>
        <span className="text-[16px] font-semibold">{number}</span>
      </div>
      <span className="text-xs text-description">{label}</span>
    </div>
  );
}

// MARK: - Dialog

function ConfirmDialog() {
  return (
    <div className="w-full overflow-hidden rounded-card bg-black/72 px-7 py-10">
      <div className="mx-auto max-w-[520px] rounded-[22px] border border-ink/12 bg-surface p-6 shadow-[0_8px_24px_rgb(0_0_0/0.5)]">
        <div className="flex items-center gap-3">
          <KipliFace mood="sad" height={44} />
          <h3 className="font-display text-[24px] tracking-[1.5px] text-ink uppercase">Delete this gangsa?</h3>
        </div>
        <p className="mt-2.5 text-[14px] text-ink/75">
          Its bilah, sound clips and progress go with it. Your other gangsa are not touched.
        </p>
        <div className="mt-3.5 flex justify-end gap-3">
          <Control size="compact">Cancel</Control>
          <Control size="compact" tint="var(--merah-tua)">
            Delete
          </Control>
        </div>
      </div>
    </div>
  );
}

/** Labels a preview's parts. */
function Labelled({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid justify-items-center gap-3">
      {children}
      <span className="text-xs text-description">{label}</span>
    </div>
  );
}

const voices = { Polos: "var(--merah)", Sangsih: "var(--sangsih)" };

/** One preview per component variant, by `${slug}/${variant}`. */
export function Preview({ id }: { id: string }) {
  switch (id) {
    case "button/primary":
      return (
        <div className="flex flex-wrap items-center gap-4">
          <Control look="primary" size="large">Next</Control>
          <Control look="primary">
            Continue <ArrowRight style={icon("regular")} />
          </Control>
        </div>
      );
    case "button/secondary":
      return (
        <div className="flex flex-wrap items-center gap-4">
          <Control>Retry</Control>
          <Control size="compact">Cancel</Control>
          <Control size="compact" tint="var(--merah-tua)">Delete</Control>
        </div>
      );
    case "button/text":
      return (
        <div className="flex items-center gap-6">
          <TextButton>Skip</TextButton>
          <TextButton>Cancel</TextButton>
        </div>
      );
    case "button/quiet-selected":
      return (
        <div className="flex flex-wrap items-center gap-6">
          <Labelled label="Quiet">
            <Control look="quiet">Not now</Control>
          </Labelled>
          <Labelled label="Selected">
            <Control look="selected">All</Control>
          </Labelled>
        </div>
      );
    case "button/sizes":
      return (
        <div className="flex flex-wrap items-end gap-6">
          <Labelled label="Compact 36">
            <Control look="primary" size="compact">Next</Control>
          </Labelled>
          <Labelled label="Regular 44">
            <Control look="primary">Next</Control>
          </Labelled>
          <Labelled label="Large 52">
            <Control look="primary" size="large">Next</Control>
          </Labelled>
        </div>
      );
    case "button/disabled":
      return (
        <div className="flex flex-wrap items-center gap-4">
          <Control look="primary" size="large" disabled>Next</Control>
          <Control disabled>Retry</Control>
        </div>
      );
    case "button/apple":
      return (
        <div className="flex flex-wrap items-center gap-4">
          <AppleButton />
          <Control look="primary" size="large">Continue as guest</Control>
        </div>
      );
    case "icon-button/secondary":
      return (
        <div className="flex items-center gap-3.5">
          <Control circle label="Back"><ChevronLeft style={icon("regular")} /></Control>
          <Control circle label="How Kotek works"><Help style={icon("regular")} /></Control>
          <Control circle label="More"><Ellipsis style={icon("regular")} /></Control>
          <Control circle label="Create kotek"><Plus style={icon("regular")} /></Control>
        </div>
      );
    case "icon-button/tools":
      return (
        <div className="flex flex-wrap items-center gap-6">
          <Labelled label="Off">
            <div className="flex gap-2.5">
              <Control look="quiet" size="compact" circle label="Delete"><Eraser style={icon("compact")} /></Control>
              <Control look="quiet" size="compact" circle label="Show gangsa"><PianoKeys style={icon("compact")} /></Control>
            </div>
          </Labelled>
          <Labelled label="On">
            <div className="flex gap-2.5">
              <Control look="selected" size="compact" circle label="Delete"><Eraser style={icon("compact")} /></Control>
              <Control look="selected" size="compact" circle label="Hide gangsa"><PianoKeys style={icon("compact")} /></Control>
            </div>
          </Labelled>
        </div>
      );
    case "switcher/toggle":
      return <SwitcherToggle options={["Pemade", "Kantilan"]} />;
    case "switcher/toggle-voices":
      return <SwitcherToggle options={["Polos", "Sangsih"]} tints={voices} />;
    case "switcher/pills":
      return <SwitcherPills options={["All", "New", "Learned", "My kotek"]} size="regular" />;
    case "switcher/pills-voices":
      return <SwitcherPills options={["Polos", "Sangsih"]} tints={voices} />;
    case "menu-picker/default":
      return (
        <div className="flex items-center gap-3.5">
          <MenuPicker value="Solo" />
          <MenuPicker value="1×" />
        </div>
      );
    case "stepper/default":
      return <Stepper />;
    case "toggle/default":
      return (
        <div className="grid justify-items-center gap-6">
          <ToggleRow />
          <div className="flex gap-6">
            <Labelled label="On"><Switch on label="On" /></Labelled>
            <Labelled label="Off"><Switch on={false} label="Off" /></Labelled>
          </div>
        </div>
      );
    case "top-bar/default":
      return <TopBar />;
    case "setup-header/default":
      return <SetupHeader />;
    case "setup-header/steps":
      return (
        <div className="flex gap-10">
          <StepCounter step={1} />
          <StepCounter step={2} />
          <StepCounter step={3} />
        </div>
      );
    case "kipli/hint":
      return <Kipli line="Tap your gangsa to begin." />;
    case "kipli/intro":
      return (
        <Kipli
          intro
          line="Let's set up your gangsa together. It only takes a minute."
          detail="You'll name it, let me hear each bilah once, and attach sensors if you have them."
        />
      );
    case "kipli/moods":
      return (
        <div className="flex gap-8">
          {(["happy", "sad", "angry"] as const).map((m) => (
            <Labelled key={m} label={m[0].toUpperCase() + m.slice(1)}>
              <KipliFace mood={m} height={66} />
            </Labelled>
          ))}
        </div>
      );
    case "picker-card/gangsa":
      return (
        <div className="flex gap-6 pb-1">
          <GangsaCard selected />
          <GangsaCard selected={false} />
        </div>
      );
    case "picker-card/kotekan":
      return (
        <div className="flex gap-6 pb-1">
          <KotekanCard selected />
          <KotekanCard selected={false} />
        </div>
      );
    case "picker-card/add":
      return <AddCard />;
    case "bilah-tile/states":
      return (
        <div className="flex gap-2.5">
          <BilahTile look="idle" number={1} />
          <BilahTile look="ready" number={2} />
          <BilahTile look="listening" number={3} />
          <BilahTile look="done" number={4} />
          <BilahTile look="rerecord" number={5} />
        </div>
      );
    case "sensor-chip/states":
      return (
        <div className="flex flex-wrap justify-center gap-3">
          <SensorChip state="on" />
          <SensorChip state="none" />
          <SensorChip state="looking" />
          <SensorChip state="check" />
        </div>
      );
    case "sensor-chip/status":
      return (
        <div className="grid justify-items-start gap-3">
          <StatusChip color="var(--pandan)" text="Pemade 1 · Kotek-01 connected" />
          <StatusChip color="var(--kuning)" text="Pemade 1 · Looking for Kotek-01… not scoring yet" />
          <StatusChip color="var(--merah-tua)" text="Sensors changed on Pemade 1 · Check them" />
        </div>
      );
    case "text-field/default":
      return (
        <div className="flex flex-wrap gap-8">
          {[false, true].map((focused) => (
            <label key={String(focused)} className="grid gap-[7px]">
              <span className="text-[12px] font-semibold tracking-[2.5px] text-description uppercase">Name</span>
              <input
                defaultValue={focused ? "Pemade 1" : ""}
                placeholder="e.g. My Pemade"
                className={`w-[260px] rounded-kotek bg-surface px-3.5 py-[11px] text-[17px] text-ink outline-none placeholder:text-description ${
                  focused ? "border-2 border-kuning" : "border border-garis focus:border-2 focus:border-kuning"
                }`}
              />
            </label>
          ))}
        </div>
      );
    case "section-label/default":
      return (
        <div className="grid gap-2.5">
          <p className="text-[12px] font-semibold tracking-[2.5px] text-description uppercase">Practice</p>
          <p className="max-w-[520px] text-[14px] text-ink">How the play screen sounds while you practise.</p>
        </div>
      );
    case "confirm-dialog/default":
      return <ConfirmDialog />;
    default:
      return null;
  }
}
