/* ============================================================
   PACT — domain model + mock data
   ============================================================ */

export type MetricId = "steps" | "sleep" | "zone2" | "hrv" | "activedays";
export type Cadence = "weekly" | "biweekly";

export interface Metric {
  id: MetricId;
  name: string;
  tagline: string;
  blurb: string;
  unit: string; // unit for a single day's value
  /** sensible goal options the user can tune between */
  goalOptions: number[];
  defaultGoal: number;
  /** format a daily value */
  fmt: (v: number) => string;
  /** how a "qualifying day" reads, given the goal */
  dayGoalLabel: (goal: number) => string;
  /** qualifying-days needed in a 7-day week to earn */
  qualifyTarget: number;
}

export const METRICS: Record<MetricId, Metric> = {
  steps: {
    id: "steps",
    name: "Daily steps",
    tagline: "The universal baseline",
    blurb: "The easiest metric to understand — just move more, most days.",
    unit: "steps",
    goalOptions: [6000, 8000, 10000, 12000],
    defaultGoal: 10000,
    fmt: (v) => v.toLocaleString("en-US"),
    dayGoalLabel: (g) => `${g.toLocaleString()} steps`,
    qualifyTarget: 5,
  },
  sleep: {
    id: "sleep",
    name: "Sleep consistency",
    tagline: "The most underrated lever",
    blurb: "Regular sleep & wake times — the single biggest health lever there is.",
    unit: "min off",
    goalOptions: [60, 45, 30, 20],
    defaultGoal: 30,
    fmt: (v) => `±${v}m`,
    dayGoalLabel: (g) => `within ${g} min of schedule`,
    qualifyTarget: 5,
  },
  zone2: {
    id: "zone2",
    name: "Zone 2+ minutes",
    tagline: "The cardio gold standard",
    blurb: "Time spent at moderate-or-higher heart rate. Where the adaptations happen.",
    unit: "min",
    goalOptions: [20, 30, 45, 60],
    defaultGoal: 30,
    fmt: (v) => `${v} min`,
    dayGoalLabel: (g) => `${g}+ min in zone`,
    qualifyTarget: 4,
  },
  hrv: {
    id: "hrv",
    name: "Resting HR / HRV",
    tagline: "Measured against your own baseline",
    blurb: "Improvement vs. your own baseline — fair no matter your fitness level.",
    unit: "ms",
    goalOptions: [2, 4, 6, 8],
    defaultGoal: 4,
    fmt: (v) => `+${v} ms`,
    dayGoalLabel: (g) => `+${g} ms over baseline`,
    qualifyTarget: 4,
  },
  activedays: {
    id: "activedays",
    name: "Active days",
    tagline: "Commit to consistency",
    blurb: "For people who'd rather show up regularly than chase a single number.",
    unit: "active",
    goalOptions: [3, 4, 5, 6],
    defaultGoal: 4,
    fmt: (v) => (v ? "Active" : "Rest"),
    dayGoalLabel: (g) => `${g} active days / week`,
    qualifyTarget: 4,
  },
};

export const METRIC_ORDER: MetricId[] = [
  "steps",
  "sleep",
  "zone2",
  "hrv",
  "activedays",
];

/* ------------------------------ devices ------------------------------ */

export interface Device {
  id: string;
  name: string;
  brand: string;
  hint: string;
  /** how Pact links the data — shown during connect */
  connect: string;
}

export const DEVICES: Device[] = [
  { id: "apple", name: "Apple Watch", brand: "Apple", hint: "Series 6 and later", connect: "HealthKit" },
  { id: "oura", name: "Oura Ring", brand: "Oura", hint: "Gen 3 & 4", connect: "OAuth" },
  { id: "whoop", name: "WHOOP", brand: "WHOOP", hint: "4.0 / MG", connect: "OAuth" },
  { id: "garmin", name: "Garmin", brand: "Garmin", hint: "Forerunner · Venu · Fenix", connect: "OAuth" },
  { id: "fitbit", name: "Fitbit", brand: "Fitbit", hint: "Charge · Sense · Versa", connect: "OAuth" },
];

/* ------------------------------ user / cycle ------------------------------ */

export const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

/** This week's step values. Today = Friday (index 4). Sat/Sun = future (null). */
export const WEEK_STEPS: (number | null)[] = [
  11240, 9620, 12880, 7410, 8420, null, null,
];

export interface User {
  name: string;
  first: string;
  initials: string;
  company: string;
  joined: string;
  rewardPerCycle: number; // $ per cycle when goal met
}

export const USER: User = {
  name: "Maya Chen",
  first: "Maya",
  initials: "MC",
  company: "Helix Longevity",
  joined: "March 2026",
  rewardPerCycle: 25,
};

/* ------------------------------ earnings ------------------------------ */

export interface Payout {
  id: string;
  date: string;
  metric: MetricId;
  cycle: string;
  amount: number;
  detail: string;
}

export const PAYOUTS: Payout[] = [
  { id: "p9", date: "Jun 6", metric: "steps", cycle: "Jun 2 – Jun 6", amount: 25, detail: "6 / 5 qualifying days" },
  { id: "p8", date: "May 30", metric: "steps", cycle: "May 26 – May 30", amount: 25, detail: "5 / 5 qualifying days" },
  { id: "p7", date: "May 23", metric: "steps", cycle: "May 19 – May 23", amount: 25, detail: "5 / 5 qualifying days" },
  { id: "p6", date: "May 16", metric: "zone2", cycle: "May 12 – May 16", amount: 25, detail: "4 / 4 qualifying days" },
  { id: "p5", date: "May 9", metric: "zone2", cycle: "May 5 – May 9", amount: 25, detail: "5 / 4 qualifying days" },
  { id: "p4", date: "May 2", metric: "steps", cycle: "Apr 28 – May 2", amount: 25, detail: "5 / 5 qualifying days" },
  { id: "p3", date: "Apr 25", metric: "steps", cycle: "Apr 21 – Apr 25", amount: 25, detail: "6 / 5 qualifying days" },
  { id: "p2", date: "Apr 18", metric: "sleep", cycle: "Apr 14 – Apr 18", amount: 25, detail: "5 / 5 qualifying days" },
  { id: "p1", date: "Apr 11", metric: "sleep", cycle: "Apr 7 – Apr 11", amount: 25, detail: "5 / 5 qualifying days" },
];

/** monthly earnings for the sparkline-bar chart */
export const EARN_BY_MONTH = [
  { m: "Feb", v: 50 },
  { m: "Mar", v: 100 },
  { m: "Apr", v: 100 },
  { m: "May", v: 125 },
  { m: "Jun", v: 50 },
];

export const LIFETIME = {
  earned: 525,
  pending: 25,
  available: 200, // ready to cash out
  goalsHit: 21,
  longestStreak: 9, // weeks
  weeksActive: 13,
};

/* ------------------------------ leaderboard ------------------------------ */

export interface Standing {
  rank: number;
  name: string;
  initials: string;
  metric: MetricId;
  streak: number; // weeks
  points: number;
  delta: number; // rank change this week
  you?: boolean;
}

export const STANDINGS: Standing[] = [
  { rank: 1, name: "Devin Park", initials: "DP", metric: "zone2", streak: 14, points: 2480, delta: 0 },
  { rank: 2, name: "Aisha Rahman", initials: "AR", metric: "steps", streak: 12, points: 2310, delta: 1 },
  { rank: 3, name: "Marco Silva", initials: "MS", metric: "activedays", streak: 11, points: 2255, delta: -1 },
  { rank: 4, name: "Maya Chen", initials: "MC", metric: "steps", streak: 9, points: 2090, delta: 2, you: true },
  { rank: 5, name: "Tomás Vidal", initials: "TV", metric: "sleep", streak: 8, points: 1980, delta: 0 },
  { rank: 6, name: "Priya Nair", initials: "PN", metric: "zone2", streak: 7, points: 1875, delta: 3 },
  { rank: 7, name: "Jordan Lee", initials: "JL", metric: "steps", streak: 7, points: 1790, delta: -2 },
  { rank: 8, name: "Sofia Greco", initials: "SG", metric: "hrv", streak: 6, points: 1640, delta: 0 },
  { rank: 9, name: "Ben Carter", initials: "BC", metric: "activedays", streak: 5, points: 1520, delta: 1 },
  { rank: 10, name: "Lena Hoff", initials: "LH", metric: "sleep", streak: 4, points: 1390, delta: -1 },
];

export const TEAM = { name: "Helix Longevity", members: 28, totalPaid: 18450 };

/* ------------------------------ avatar colors ------------------------------ */

export const AVATAR_COLORS: Record<string, [string, string]> = {
  MC: ["#2be3a4", "#1f7d8c"],
  DP: ["#6ee7ff", "#1f7a8c"],
  AR: ["#ff9eb5", "#c04668"],
  MS: ["#ffd166", "#c98a1a"],
  TV: ["#b69cff", "#6948c4"],
  PN: ["#7affc0", "#1f9e6a"],
  JL: ["#ffb37a", "#c46a2a"],
  SG: ["#9ad0ff", "#3a72b0"],
  BC: ["#ff8f8f", "#b53f3f"],
  LH: ["#d4b8ff", "#8762c4"],
};
