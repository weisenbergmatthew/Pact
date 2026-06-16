import type { MetricId } from "./data";

type P = { size?: number; className?: string; stroke?: number };

function Svg({
  size = 24,
  className,
  children,
  fill = "none",
  sw = 1.85,
}: P & { children: React.ReactNode; fill?: string; sw?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={fill}
      stroke="currentColor"
      strokeWidth={sw}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

/* ---------- tab bar ---------- */

export const IcToday = (p: P) => (
  <Svg {...p}>
    <path d="M3 13.2l2.8-.0c.5 0 .9.3 1.1.8l1.7 4.6c.2.6 1.1.6 1.3-.1L13 5.7c.2-.7 1.2-.7 1.4 0l1.9 6.6c.1.5.6.9 1.1.9H21" />
  </Svg>
);

export const IcEarnings = (p: P) => (
  <Svg {...p}>
    <rect x="2.6" y="6" width="18.8" height="13" rx="3.2" />
    <path d="M2.6 10h18.8" />
    <circle cx="17" cy="14.5" r="1.4" fill="currentColor" stroke="none" />
  </Svg>
);

export const IcStandings = (p: P) => (
  <Svg {...p}>
    <path d="M6 9a6 6 0 0 0 12 0V4H6z" />
    <path d="M6 5H3.5v2A3.5 3.5 0 0 0 6 10M18 5h2.5v2A3.5 3.5 0 0 1 18 10" />
    <path d="M12 15v3M8.5 21h7M9.5 21l.7-3h3.6l.7 3" />
  </Svg>
);

export const IcProfile = (p: P) => (
  <Svg {...p}>
    <circle cx="12" cy="8.2" r="3.6" />
    <path d="M5 20c.6-3.7 3.4-5.6 7-5.6s6.4 1.9 7 5.6" />
  </Svg>
);

/* ---------- metrics ---------- */

export const IcSteps = (p: P) => (
  <Svg {...p}>
    <path d="M8.5 14.5c-1.6-.6-2.4-2.7-2-5C7 6.4 8.4 4.5 9.9 5c1.4.5 1.8 2.7 1.2 5.2-.5 2.3-1.4 4.8-2.6 4.3z" />
    <path d="M7 17.5c0 1.4.7 2.4 2 2.4s2-1 1.8-2.6c-.1-1-.6-1.6-1.8-2" />
    <path d="M15.5 11.5c1.6-.6 2.4-2.7 2-5C17 3.4 15.6 1.5 14.1 2c-1.4.5-1.8 2.7-1.2 5.2.2.9.5 1.8.9 2.5" transform="translate(0 3)" />
  </Svg>
);

export const IcSleep = (p: P) => (
  <Svg {...p}>
    <path d="M20 14.5A8 8 0 1 1 9.5 4 6.3 6.3 0 0 0 20 14.5z" />
    <path d="M15 4.5h3l-3 3.2h3" strokeWidth="1.5" />
  </Svg>
);

export const IcZone2 = (p: P) => (
  <Svg {...p}>
    <path d="M3 12.5h3.2l1.6-3.4 2.8 7 2.3-5 1.5 2.4H21" />
  </Svg>
);

export const IcHrv = (p: P) => (
  <Svg {...p}>
    <path d="M12 20.5C7 17 3.5 13.8 3.5 9.6 3.5 6.9 5.6 5 8 5c1.7 0 3.2 1 4 2.4C12.8 6 14.3 5 16 5c2.4 0 4.5 1.9 4.5 4.6 0 1.6-.5 3-1.4 4.3" />
    <path d="M13 13h2l1.3-2 1.4 4 1.1-2H21" strokeWidth="1.6" />
  </Svg>
);

export const IcActiveDays = (p: P) => (
  <Svg {...p}>
    <rect x="3.5" y="5" width="17" height="15.5" rx="3" />
    <path d="M3.5 9.5h17M8 3v3.5M16 3v3.5" />
    <path d="M9 14.2l2 2 3.6-3.8" strokeWidth="1.7" />
  </Svg>
);

export const METRIC_ICON: Record<MetricId, (p: P) => React.ReactNode> = {
  steps: IcSteps,
  sleep: IcSleep,
  zone2: IcZone2,
  hrv: IcHrv,
  activedays: IcActiveDays,
};

/* ---------- utility ---------- */

export const IcChevron = (p: P) => (
  <Svg {...p}>
    <path d="M9 5l7 7-7 7" />
  </Svg>
);

export const IcCheck = (p: P) => (
  <Svg {...p} sw={2.4}>
    <path d="M5 12.5l4.2 4.3L19 6.5" />
  </Svg>
);

export const IcShield = (p: P) => (
  <Svg {...p}>
    <path d="M12 3l7 2.6v5.2c0 4.4-2.9 8-7 9.4-4.1-1.4-7-5-7-9.4V5.6L12 3z" />
    <path d="M9 12l2 2 4-4.3" strokeWidth="1.7" />
  </Svg>
);

export const IcLock = (p: P) => (
  <Svg {...p}>
    <rect x="5" y="11" width="14" height="9.5" rx="2.4" />
    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
  </Svg>
);

export const IcBell = (p: P) => (
  <Svg {...p}>
    <path d="M6 10a6 6 0 0 1 12 0c0 5 2 6 2 6H4s2-1 2-6z" />
    <path d="M10 20a2 2 0 0 0 4 0" />
  </Svg>
);

export const IcSync = (p: P) => (
  <Svg {...p}>
    <path d="M20 12a8 8 0 1 1-2.3-5.6" />
    <path d="M20 4v4h-4" />
  </Svg>
);

export const IcFlame = (p: P) => (
  <Svg {...p} fill="currentColor" sw={0}>
    <path d="M13 2.5c.6 3-1.2 4.6-2.6 6.2C9 10.3 8 11.7 8 13.8a4 4 0 0 0 8 .2c0-1-.3-2-.8-2.7.3 0 .9.3 1.4.9C17.4 13.4 18 15 18 16.4A6 6 0 0 1 6 16c0-3.4 1.8-5.4 3.4-7.2C11 6.9 12.8 5.2 13 2.5z" />
  </Svg>
);

export const IcArrowUp = (p: P) => (
  <Svg {...p} sw={2.2}>
    <path d="M12 19V6M6 11l6-6 6 6" />
  </Svg>
);

export const IcArrowDown = (p: P) => (
  <Svg {...p} sw={2.2}>
    <path d="M12 5v13M6 13l6 6 6-6" />
  </Svg>
);

export const IcPlus = (p: P) => (
  <Svg {...p} sw={2.2}>
    <path d="M12 5v14M5 12h14" />
  </Svg>
);

export const IcBank = (p: P) => (
  <Svg {...p}>
    <path d="M4 9.5L12 4l8 5.5M5 9.5h14M6 19.5V10M18 19.5V10M10 19.5V10M14 19.5V10M3.5 19.5h17" />
  </Svg>
);

export const IcArrowRight = (p: P) => (
  <Svg {...p} sw={2.1}>
    <path d="M5 12h13M12 5l7 7-7 7" />
  </Svg>
);

export const IcChart = (p: P) => (
  <Svg {...p}>
    <path d="M4 4v16h16" />
    <path d="M8 15v2M12 11v6M16 7v10" />
  </Svg>
);

export const IcHelp = (p: P) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M9.5 9.5a2.5 2.5 0 1 1 3.2 2.4c-.5.2-.7.6-.7 1.1v.5" />
    <circle cx="12" cy="16.3" r="0.4" fill="currentColor" />
  </Svg>
);

export const IcLogout = (p: P) => (
  <Svg {...p}>
    <path d="M14 7V5a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-2" />
    <path d="M10 12h10m0 0l-3-3m3 3l-3 3" />
  </Svg>
);

/* ---------- status bar ---------- */

export const IcSignal = () => (
  <svg width="17" height="11" viewBox="0 0 17 11" fill="currentColor" aria-hidden="true">
    <rect x="0" y="7" width="3" height="4" rx="1" />
    <rect x="4.6" y="5" width="3" height="6" rx="1" />
    <rect x="9.2" y="2.6" width="3" height="8.4" rx="1" />
    <rect x="13.8" y="0" width="3" height="11" rx="1" />
  </svg>
);

export const IcWifi = () => (
  <svg width="16" height="12" viewBox="0 0 16 12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
    <path d="M1.2 3.6a10 10 0 0 1 13.6 0" />
    <path d="M3.6 6.2a6.4 6.4 0 0 1 8.8 0" />
    <path d="M6 8.8a2.8 2.8 0 0 1 4 0" />
    <circle cx="8" cy="11" r="0.5" fill="currentColor" stroke="none" />
  </svg>
);

export const IcBattery = () => (
  <svg width="26" height="13" viewBox="0 0 26 13" fill="none" aria-hidden="true">
    <rect x="0.5" y="0.5" width="21" height="12" rx="3.2" stroke="currentColor" strokeOpacity="0.5" />
    <rect x="2.2" y="2.2" width="15" height="8.6" rx="1.8" fill="currentColor" />
    <path d="M23.5 4.2v4.6c1.1-.3 1.6-1 1.6-2.3s-.5-2-1.6-2.3z" fill="currentColor" />
  </svg>
);
