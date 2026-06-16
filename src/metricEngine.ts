import { METRICS, type Cadence, type MetricId } from "./data";

/** Per-metric demo series for "this cycle". Today is Friday (index 4). */
/* Each metric is deliberately one qualifying day short of the goal so the
   "keep your pact this week" encouragement shows; a sync completes it. */
const SERIES: Record<MetricId, (number | null)[]> = {
  steps: [11240, 10350, 12880, 9120, 10460, null, null],
  sleep: [18, 28, 26, 40, 22, null, null], // minutes off schedule (lower better)
  zone2: [38, 22, 46, 24, 34, null, null], // minutes in zone (higher better)
  hrv: [5, 2, 6, 3, 5, null, null], // ms over baseline (higher better)
  activedays: [1, 0, 1, 0, 1, null, null], // 1 = active
};

const LOWER_BETTER: MetricId[] = ["sleep"];
const BINARY: MetricId[] = ["activedays"];

export interface DayCell {
  label: string; // Mon, Tue...
  value: number | null;
  perf: number; // 0..n, >=1 qualifies
  qualifies: boolean;
  future: boolean;
  today: boolean;
}

export interface MetricView {
  metric: (typeof METRICS)[MetricId];
  goal: number;
  cadence: Cadence;
  days: DayCell[];
  todayIndex: number;
  todayValue: number;
  /** ring fill 0..1 for the hero */
  ringPct: number;
  /** big center number string */
  heroValue: string;
  /** unit under the big number */
  heroUnit: string;
  /** small line under the ring, e.g. "of 10,000 today" */
  heroSub: string;
  isBinary: boolean;
  /** qualifying days achieved so far this cycle */
  achieved: number;
  /** days needed to trigger the payout */
  earnTarget: number;
  /** whether the payout has been earned already this cycle */
  earned: boolean;
  daysLeft: number;
  /** goal-line height fraction for the bars (null = hide, binary) */
  goalLineFrac: number | null;
  /** compact goal label for the cycle-card chip */
  chipGoal: string;
  reward: number;
}

function compactGoal(metricId: MetricId, goal: number): string {
  switch (metricId) {
    case "steps": return `goal ${goal.toLocaleString()}`;
    case "sleep": return `goal ±${goal}m`;
    case "zone2": return `goal ${goal}m`;
    case "hrv": return `goal +${goal}ms`;
    case "activedays": return `${goal} days`;
  }
}

const clamp = (x: number, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, x));
const BAR_CEIL = 1.18;

export function buildMetricView(
  metricId: MetricId,
  goal: number,
  cadence: Cadence,
  reward: number,
): MetricView {
  const metric = METRICS[metricId];
  const series = SERIES[metricId];
  const lower = LOWER_BETTER.includes(metricId);
  const binary = BINARY.includes(metricId);
  const todayIndex = 4;

  const perfOf = (v: number) => {
    if (binary) return v; // 0 or 1
    if (lower) return v <= 0 ? 2 : goal / v;
    return goal === 0 ? 0 : v / goal;
  };

  const days: DayCell[] = series.map((value, i) => {
    const future = value === null;
    const perf = future ? 0 : perfOf(value as number);
    return {
      label: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][i],
      value,
      perf,
      qualifies: !future && perf >= 1,
      future,
      today: i === todayIndex,
    };
  });

  const achieved = days.filter((d) => d.qualifies).length;
  const daysLeft = days.filter((d) => d.future).length;
  const earnTarget = binary ? goal : metric.qualifyTarget;
  const earned = achieved >= earnTarget;

  const todayValue = (series[todayIndex] as number) ?? 0;

  let ringPct: number;
  let heroValue: string;
  let heroUnit: string;
  let heroSub: string;

  if (binary) {
    ringPct = clamp(achieved / goal);
    heroValue = String(achieved);
    heroUnit = `of ${goal} active days`;
    heroSub = earned ? "Goal reached for the week" : `${goal - achieved} more to earn`;
  } else {
    ringPct = clamp(perfOf(todayValue));
    heroValue = metric.fmt(todayValue);
    heroUnit = metric.unit;
    heroSub = lower
      ? `target ${metric.dayGoalLabel(goal)}`
      : `of ${metric.dayGoalLabel(goal)} today`;
  }

  return {
    metric,
    goal,
    cadence,
    days,
    todayIndex,
    todayValue,
    ringPct,
    heroValue,
    heroUnit,
    heroSub,
    isBinary: binary,
    achieved,
    earnTarget,
    earned,
    daysLeft,
    goalLineFrac: binary ? null : 1 / BAR_CEIL,
    chipGoal: compactGoal(metricId, goal),
    reward,
  };
}

export const barHeight = (perf: number) => clamp(perf / BAR_CEIL) * 100;
