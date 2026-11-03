/** Stand-ins for the SF Symbols the app uses; SF Symbols can't ship on the web. */
type P = { className?: string; style?: React.CSSProperties };
const base = { fill: "none", stroke: "currentColor", strokeWidth: 2.4, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const thin = { ...base, strokeWidth: 2 } as const;

export const ChevronLeft = ({ className, style }: P) => (
  <svg viewBox="0 0 24 24" className={className} style={style} aria-hidden {...base}><path d="M15 5l-7 7 7 7" /></svg>
);
export const ChevronUpDown = ({ className, style }: P) => (
  <svg viewBox="0 0 24 24" className={className} style={style} aria-hidden {...base}><path d="M7 9l5-5 5 5M7 15l5 5 5-5" /></svg>
);
export const ArrowRight = ({ className, style }: P) => (
  <svg viewBox="0 0 24 24" className={className} style={style} aria-hidden {...base}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);
export const Plus = ({ className, style }: P) => (
  <svg viewBox="0 0 24 24" className={className} style={style} aria-hidden {...base}><path d="M12 5v14M5 12h14" /></svg>
);
export const Minus = ({ className, style }: P) => (
  <svg viewBox="0 0 24 24" className={className} style={style} aria-hidden {...base}><path d="M5 12h14" /></svg>
);
export const Check = ({ className, style }: P) => (
  <svg viewBox="0 0 24 24" className={className} style={style} aria-hidden {...base}><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
);
export const Help = ({ className, style }: P) => (
  <svg viewBox="0 0 24 24" className={className} style={style} aria-hidden {...base}>
    <path d="M8.5 8.5a3.5 3.5 0 1 1 5 3.2c-.9.4-1.5 1.2-1.5 2.2v.6M12 19h.01" />
  </svg>
);
export const Ellipsis = ({ className, style }: P) => (
  <svg viewBox="0 0 24 24" className={className} style={style} aria-hidden fill="currentColor">
    <circle cx="5" cy="12" r="2" /><circle cx="12" cy="12" r="2" /><circle cx="19" cy="12" r="2" />
  </svg>
);
export const Mic = ({ className, style }: P) => (
  <svg viewBox="0 0 24 24" className={className} style={style} aria-hidden {...thin}>
    <rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21" />
  </svg>
);
export const Waveform = ({ className, style }: P) => (
  <svg viewBox="0 0 24 24" className={className} style={style} aria-hidden {...thin}><path d="M3 12h1M7 8v8M10.5 4v16M14 7v10M17.5 10v4M21 12h0" /></svg>
);
export const Rerecord = ({ className, style }: P) => (
  <svg viewBox="0 0 24 24" className={className} style={style} aria-hidden {...thin}><path d="M19.5 12a7.5 7.5 0 1 1-2.2-5.3M19.5 4.5v4h-4" /></svg>
);
export const Eraser = ({ className, style }: P) => (
  <svg viewBox="0 0 24 24" className={className} style={style} aria-hidden {...thin}>
    <path d="M8.5 20H20M4.6 14.6l9.2-9.2a2 2 0 0 1 2.8 0l2.5 2.5a2 2 0 0 1 0 2.8L11 19.3a2.4 2.4 0 0 1-1.7.7H8.2a2.4 2.4 0 0 1-1.7-.7l-1.9-1.9a2 2 0 0 1 0-2.8zM9 10.2l4.8 4.8" />
  </svg>
);
export const PianoKeys = ({ className, style }: P) => (
  <svg viewBox="0 0 24 24" className={className} style={style} aria-hidden {...thin}>
    <rect x="3.5" y="4" width="17" height="16" rx="2.5" /><path d="M9.2 4v16M14.8 4v16" />
  </svg>
);
export const Sensor = ({ className, style }: P) => (
  <svg viewBox="0 0 24 24" className={className} style={style} aria-hidden {...thin}>
    <circle cx="12" cy="12" r="2" /><path d="M8.5 8.5a5 5 0 0 0 0 7M15.5 8.5a5 5 0 0 1 0 7M5.6 5.6a9 9 0 0 0 0 12.8M18.4 5.6a9 9 0 0 1 0 12.8" />
  </svg>
);
export const SensorOff = ({ className, style }: P) => (
  <svg viewBox="0 0 24 24" className={className} style={style} aria-hidden {...thin}>
    <circle cx="12" cy="12" r="2" /><path d="M8.5 8.5a5 5 0 0 0 0 7M15.5 8.5a5 5 0 0 1 0 7M4 4l16 16" />
  </svg>
);
export const Speaker = ({ className, style }: P) => (
  <svg viewBox="0 0 24 24" className={className} style={style} aria-hidden {...thin}>
    <path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor" /><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11" />
  </svg>
);
export const Lock = ({ className, style }: P) => (
  <svg viewBox="0 0 24 24" className={className} style={style} aria-hidden {...thin}>
    <rect x="5" y="10.5" width="14" height="10" rx="2.5" /><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" />
  </svg>
);
export const CircleCheck = ({ className, style }: P) => (
  <svg viewBox="0 0 24 24" className={className} style={style} aria-hidden>
    <circle cx="12" cy="12" r="10" fill="currentColor" />
    <path d="M7.5 12.5l3 3 6-6.5" fill="none" stroke="white" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
export const CircleEmpty = ({ className, style }: P) => (
  <svg viewBox="0 0 24 24" className={className} style={style} aria-hidden {...thin}><circle cx="12" cy="12" r="9" /></svg>
);
export const AppleLogo = ({ className, style }: P) => (
  <svg viewBox="0 0 24 24" className={className} style={style} aria-hidden fill="currentColor">
    <path d="M16.4 12.6c0-2.4 2-3.6 2.1-3.6-1.1-1.7-2.9-1.9-3.5-1.9-1.5-.2-2.9.9-3.7.9-.8 0-1.9-.9-3.2-.8-1.6 0-3.2 1-4 2.4-1.7 3-.4 7.4 1.2 9.8.8 1.2 1.8 2.5 3 2.4 1.2 0 1.7-.8 3.2-.8s1.9.8 3.2.8c1.3 0 2.2-1.2 3-2.4.9-1.4 1.3-2.7 1.3-2.8 0 0-2.6-1-2.6-4zM14 5.4c.7-.8 1.1-1.9 1-3-1 0-2.1.6-2.8 1.4-.6.7-1.2 1.8-1 2.9 1 .1 2.1-.5 2.8-1.3z" />
  </svg>
);
