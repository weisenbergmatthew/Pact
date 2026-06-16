import { useEffect, useRef, useState } from "react";
import { AVATAR_COLORS } from "./data";
import { IcBattery, IcSignal, IcWifi } from "./icons";

/* ----------------------------- CountUp ----------------------------- */

const easeOutExpo = (t: number) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));

export function CountUp({
  to,
  dur = 1100,
  decimals = 0,
  prefix = "",
  suffix = "",
  delay = 0,
}: {
  to: number;
  dur?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  delay?: number;
}) {
  const [val, setVal] = useState(0);
  const raf = useRef<number>(0);
  useEffect(() => {
    let start = 0;
    let timer: ReturnType<typeof setTimeout>;
    const step = (t: number) => {
      if (!start) start = t;
      const p = Math.min((t - start) / dur, 1);
      setVal(to * easeOutExpo(p));
      if (p < 1) raf.current = requestAnimationFrame(step);
    };
    timer = setTimeout(() => {
      raf.current = requestAnimationFrame(step);
    }, delay);
    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(raf.current);
    };
  }, [to, dur, delay]);
  const shown = val.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
  return (
    <span className="tnum">
      {prefix}
      {shown}
      {suffix}
    </span>
  );
}

/* --------------------------- ProgressRing --------------------------- */

export function ProgressRing({
  pct,
  size = 232,
  stroke = 16,
  track = "var(--track)",
  color,
  glow = true,
  delay = 200,
  children,
}: {
  pct: number; // 0..1
  size?: number;
  stroke?: number;
  track?: string;
  color?: string; // solid override; defaults to the blue→green brand gradient
  glow?: boolean;
  delay?: number;
  children?: React.ReactNode;
}) {
  const [p, setP] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setP(Math.max(0, Math.min(1, pct))), delay);
    return () => clearTimeout(t);
  }, [pct, delay]);
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const dash = c;
  const gid = `ring-${size}-${stroke}`;
  const stroke2 = color ?? `url(#${gid})`;
  return (
    <div style={{ position: "relative", width: size, height: size }}>
      <svg
        width={size}
        height={size}
        style={{ transform: "rotate(-90deg)" }}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#4c8dff" />
            <stop offset="1" stopColor="#2be3a4" />
          </linearGradient>
        </defs>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={track}
          strokeWidth={stroke}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={stroke2}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={`${dash} ${c}`}
          strokeDashoffset={dash * (1 - p)}
          style={{
            transition: "stroke-dashoffset 1.4s cubic-bezier(0.16,1,0.3,1)",
            filter: glow
              ? "drop-shadow(0 0 10px rgba(43,227,164,0.3))"
              : undefined,
          }}
        />
      </svg>
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {children}
      </div>
    </div>
  );
}

/* ----------------------------- Avatar ----------------------------- */

export function Avatar({
  initials,
  size = 40,
  ring,
}: {
  initials: string;
  size?: number;
  ring?: boolean;
}) {
  const [a, b] = AVATAR_COLORS[initials] ?? ["#3a3f3a", "#222"];
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        flexShrink: 0,
        display: "grid",
        placeItems: "center",
        background: `linear-gradient(140deg, ${a}, ${b})`,
        color: "#0b0d0a",
        fontWeight: 800,
        fontSize: size * 0.36,
        letterSpacing: "-0.03em",
        boxShadow: ring ? "0 0 0 2px var(--bg), 0 0 0 3.5px var(--acc)" : undefined,
      }}
    >
      {initials}
    </div>
  );
}

/* --------------------------- MetricGlyph --------------------------- */

export function Glyph({
  children,
  size = 46,
  active,
  radius = 14,
}: {
  children: React.ReactNode;
  size?: number;
  active?: boolean;
  radius?: number;
}) {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: radius,
        flexShrink: 0,
        display: "grid",
        placeItems: "center",
        background: active ? "var(--acc)" : "rgba(255,255,255,0.05)",
        color: active ? "var(--acc-ink)" : "var(--text)",
        border: active ? "none" : "1px solid var(--line-2)",
        transition: "all 0.2s",
      }}
    >
      {children}
    </div>
  );
}

/* ---------------------------- StatusBar ---------------------------- */

export function StatusBar() {
  return (
    <div className="statusbar">
      <span>9:41</span>
      <div className="sb-right">
        <IcSignal />
        <IcWifi />
        <IcBattery />
      </div>
    </div>
  );
}

/* ---------------------------- press wrap ---------------------------- */

export function Pressable({
  children,
  onClick,
  className,
  style,
  scale = 0.975,
}: {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  style?: React.CSSProperties;
  scale?: number;
}) {
  const [down, setDown] = useState(false);
  return (
    <div
      role="button"
      tabIndex={0}
      className={className}
      onClick={onClick}
      onPointerDown={() => setDown(true)}
      onPointerUp={() => setDown(false)}
      onPointerLeave={() => setDown(false)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") onClick?.();
      }}
      style={{
        transform: down ? `scale(${scale})` : "scale(1)",
        transition: "transform 0.16s cubic-bezier(0.32,0.72,0,1)",
        cursor: onClick ? "pointer" : "default",
        ...style,
      }}
    >
      {children}
    </div>
  );
}
