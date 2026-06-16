import { motion } from "framer-motion";

const COLORS = ["#2be3a4", "#4c8dff", "#ffffff", "#7affc9"];

/** A quick one-shot confetti burst from the center-top of its relative parent. */
export function Confetti({ count = 26 }: { count?: number }) {
  const pieces = Array.from({ length: count }, (_, i) => {
    const angle = (Math.PI * (i / count)) - Math.PI / 2 + (i % 3 - 1) * 0.18;
    const dist = 120 + (i % 5) * 26;
    const x = Math.cos(angle) * dist * (i % 2 ? 1 : 1.15);
    const y = Math.sin(angle) * dist - 40;
    return { x, y, c: COLORS[i % COLORS.length], r: (i * 53) % 360, d: (i % 6) * 0.03, s: 5 + (i % 3) * 2 };
  });
  return (
    <div style={{ position: "absolute", inset: 0, overflow: "visible", pointerEvents: "none", zIndex: 30, display: "grid", placeItems: "center" }}>
      {pieces.map((p, i) => (
        <motion.span
          key={i}
          initial={{ x: 0, y: 0, opacity: 1, rotate: 0, scale: 1 }}
          animate={{ x: p.x, y: [0, p.y, p.y + 220], opacity: [1, 1, 0], rotate: p.r + 220, scale: 0.8 }}
          transition={{ duration: 1.5, delay: p.d, ease: [0.16, 1, 0.3, 1] }}
          style={{ position: "absolute", width: p.s, height: p.s * 1.6, borderRadius: 1.5, background: p.c }}
        />
      ))}
    </div>
  );
}
