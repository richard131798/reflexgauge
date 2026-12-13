export type RankTier = 'S+' | 'S' | 'A' | 'B' | 'C';

export interface EvalResult {
  percentile: number;
  rank: RankTier;
  label: string;
  cohortCompare: string;
  earAge?: string;
  earAgeYears?: number;
}

export interface PassportData {
  reactionMs?: number;
  cps?: number;
  aimMs?: number;
  colorLevel?: number;
  hearingHz?: number;
  memoryDigits?: number;
  typingWpm?: number;
  updatedAt?: string;
}

export type PassportMetricKey = Exclude<keyof PassportData, 'updatedAt'>;

export interface OverallPassportSummary {
  rank: RankTier;
  averagePercentile: number;
  completedCount: number;
  title: string;
  radarScores: {
    reaction: number;
    cps: number;
    aim: number;
    color: number;
    hearing: number;
    cognition: number;
  };
}

export const PASSPORT_STORAGE_KEY = 'rg_passport_v1';

/**
 * Standard normal cumulative distribution function using Abramowitz & Stegun 7.1.26.
 */
export function normalCdf(z: number): number {
  if (!Number.isFinite(z)) return 0.5;
  const sign = z < 0 ? -1 : 1;
  const x = Math.abs(z) / Math.SQRT2;
  const t = 1 / (1 + 0.3275911 * x);
  const a1 = 0.254829592;
  const a2 = -0.284496736;
  const a3 = 1.421413741;
  const a4 = -1.453152027;
  const a5 = 1.061405429;
  const erf = 1 - (((((a5 * t + a4) * t + a3) * t + a2) * t + a1) * t) * Math.exp(-x * x);
  return 0.5 * (1 + sign * erf);
}

function clampPct(raw: number): number {
  return Math.max(1, Math.min(99, Math.round(raw * 100)));
}

export function evalReactionTime(ms: number): EvalResult {
  const safeMs = Math.max(80, Math.min(1500, ms));
  const z = (255 - safeMs) / 42;
  const percentile = clampPct(normalCdf(z));

  if (safeMs < 165) {
    return {
      percentile: Math.max(97, percentile),
      rank: 'S+',
      label: 'Esports Pro Reflex',
      cohortCompare: `Faster than Valorant/CS Pros (165ms) & F1 Start Lights (180ms)`,
    };
  }
  if (safeMs < 195) {
    const diffF1 = Math.round(safeMs - 180);
    const f1Note =
      diffF1 <= 0
        ? `${Math.abs(diffF1)}ms faster than F1 Start Lights (180ms)`
        : `${diffF1}ms behind F1 Start Lights (180ms)`;
    return {
      percentile,
      rank: 'S',
      label: 'F1 & Radiant Tier',
      cohortCompare: `${f1Note} · ${Math.round(255 - safeMs)}ms faster than Adult Avg (255ms)`,
    };
  }
  if (safeMs < 235) {
    return {
      percentile,
      rank: 'A',
      label: 'Sharp Competitive',
      cohortCompare: `${Math.round(255 - safeMs)}ms faster than Adult Avg (255ms) · Target F1 (180ms)`,
    };
  }
  if (safeMs < 280) {
    const delta = Math.round(safeMs - 255);
    const dir = delta <= 0 ? `${Math.abs(delta)}ms ahead of` : `${delta}ms behind`;
    return {
      percentile,
      rank: 'B',
      label: 'Baseline Human',
      cohortCompare: `${dir} Adult Avg (255ms) · Pro benchmark is 165ms`,
    };
  }
  return {
    percentile,
    rank: 'C',
    label: 'Warm-Up Pace',
    cohortCompare: `${Math.round(safeMs - 255)}ms behind Adult Avg (255ms) · Try wired mouse or 144Hz`,
  };
}

export function evalCps(cps: number): EvalResult {
  const safe = Math.max(0, Math.min(50, cps));
  const z = (safe - 6.8) / 2.1;
  const percentile = clampPct(normalCdf(z));

  if (safe >= 12) {
    return {
      percentile: Math.max(97, percentile),
      rank: 'S+',
      label: 'Cheetah · Butterfly / Drag Pro',
      cohortCompare: `Esports PvP elite (12+ CPS) · Nearly 2× Human Avg (6.8 CPS)`,
    };
  }
  if (safe >= 9.5) {
    return {
      percentile,
      rank: 'S',
      label: 'Esports Jitter Tier',
      cohortCompare: `Competitive jitter speed · ${(safe - 6.8).toFixed(1)} CPS above Human Avg (6.8)`,
    };
  }
  if (safe >= 7.5) {
    return {
      percentile,
      rank: 'A',
      label: 'Fast Finger Burst',
      cohortCompare: `Solidly above Human Avg (6.8 CPS) · Push for 9.5+ Jitter Tier`,
    };
  }
  if (safe >= 5.5) {
    return {
      percentile,
      rank: 'B',
      label: 'Standard Human',
      cohortCompare: `Matches Global Avg (6.8 CPS) · Try palm-anchored tapping`,
    };
  }
  return {
    percentile,
    rank: 'C',
    label: 'Relaxed Pace',
    cohortCompare: `Below Global Avg (6.8 CPS) · Great room to level up`,
  };
}

export function evalAim(msPerTarget: number): EvalResult {
  const safe = Math.max(150, Math.min(2500, msPerTarget));
  const z = (520 - safe) / 120;
  const percentile = clampPct(normalCdf(z));

  if (safe < 320) {
    return {
      percentile: Math.max(96, percentile),
      rank: 'S+',
      label: 'Aimbot Flick',
      cohortCompare: `Pro FPS flick precision (<320ms) · 200ms+ faster than Avg (520ms)`,
    };
  }
  if (safe < 410) {
    return {
      percentile,
      rank: 'S',
      label: 'Radiant Tracker',
      cohortCompare: `${Math.round(520 - safe)}ms faster per target than Adult Avg (520ms)`,
    };
  }
  if (safe < 500) {
    return {
      percentile,
      rank: 'A',
      label: 'Tactical Marksman',
      cohortCompare: `Ahead of Global Avg (520ms/target) · Sub-400ms unlocks S-Rank`,
    };
  }
  if (safe < 610) {
    return {
      percentile,
      rank: 'B',
      label: 'Standard Pointer',
      cohortCompare: `Near Global Avg (520ms/target) · Lower mouse DPI for micro-flicks`,
    };
  }
  return {
    percentile,
    rank: 'C',
    label: 'Calibrating Aim',
    cohortCompare: `Above Avg (520ms/target) · Practice steady crosshair transitions`,
  };
}

export function evalColorVision(level: number): EvalResult {
  const safe = Math.max(0, Math.min(60, level));
  const z = (safe - 15) / 5;
  const percentile = clampPct(normalCdf(z));

  if (safe >= 25) {
    return {
      percentile: Math.max(97, percentile),
      rank: 'S+',
      label: 'Tetrachromat Hawk',
      cohortCompare: `Cinema color-grader acuity (Lv.${safe} vs Avg Lv.15)`,
    };
  }
  if (safe >= 20) {
    return {
      percentile,
      rank: 'S',
      label: 'Studio Colorist',
      cohortCompare: `Spots sub-3% luminance shifts · Well above Human Avg (Lv.15)`,
    };
  }
  if (safe >= 15) {
    return {
      percentile,
      rank: 'A',
      label: 'Sharp Hue Eye',
      cohortCompare: `At or above Human Avg (Lv.15) · Strong contrast discrimination`,
    };
  }
  if (safe >= 10) {
    return {
      percentile,
      rank: 'B',
      label: 'Standard Trichromat',
      cohortCompare: `Healthy everyday color vision · Try raising screen brightness`,
    };
  }
  return {
    percentile,
    rank: 'C',
    label: 'Baseline Vision',
    cohortCompare: `Disable Night Shift / blue-light filters and re-test`,
  };
}

export function evalHearingAge(maxHz: number): EvalResult {
  const hz = Math.max(4000, Math.min(22000, Math.round(maxHz)));

  if (hz >= 18000) {
    return {
      percentile: 96,
      rank: 'S+',
      label: 'Youth Ultrasonic (~18 yrs)',
      cohortCompare: `ISO 7029 Ear Age: ~18 yrs · Full upper harmonic ceiling (${hz.toLocaleString()} Hz)`,
      earAge: '~18 yrs',
      earAgeYears: 18,
    };
  }
  if (hz >= 17000) {
    return {
      percentile: 87,
      rank: 'S',
      label: 'Studio Ear (~22 yrs)',
      cohortCompare: `ISO 7029 Ear Age: ~22 yrs · Crisp high-frequency air (${hz.toLocaleString()} Hz)`,
      earAge: '~22 yrs',
      earAgeYears: 22,
    };
  }
  if (hz >= 16000) {
    return {
      percentile: 76,
      rank: 'A',
      label: 'Sharp Twenties (~27 yrs)',
      cohortCompare: `ISO 7029 Ear Age: ~27 yrs · Strong upper treble response (${hz.toLocaleString()} Hz)`,
      earAge: '~27 yrs',
      earAgeYears: 27,
    };
  }
  if (hz >= 15000) {
    return {
      percentile: 64,
      rank: 'A',
      label: 'Healthy Prime (~34 yrs)',
      cohortCompare: `ISO 7029 Ear Age: ~34 yrs · Typical healthy adult band (${hz.toLocaleString()} Hz)`,
      earAge: '~34 yrs',
      earAgeYears: 34,
    };
  }
  if (hz >= 14000) {
    return {
      percentile: 50,
      rank: 'B',
      label: 'Mid-Life Band (~41 yrs)',
      cohortCompare: `ISO 7029 Ear Age: ~41 yrs · Normal gradual presbycusis (${hz.toLocaleString()} Hz)`,
      earAge: '~41 yrs',
      earAgeYears: 41,
    };
  }
  if (hz >= 12000) {
    return {
      percentile: 35,
      rank: 'B',
      label: 'Mature Band (~50 yrs)',
      cohortCompare: `ISO 7029 Ear Age: ~50 yrs · Clear speech & music mids (${hz.toLocaleString()} Hz)`,
      earAge: '~50 yrs',
      earAgeYears: 50,
    };
  }
  if (hz >= 10000) {
    return {
      percentile: 20,
      rank: 'C',
      label: 'Veteran Band (~58 yrs)',
      cohortCompare: `ISO 7029 Ear Age: ~58 yrs · Note: some laptop speakers roll off >12 kHz`,
      earAge: '~58 yrs',
      earAgeYears: 58,
    };
  }
  return {
    percentile: 10,
    rank: 'C',
    label: 'Senior Band (65+ yrs)',
    cohortCompare: `ISO 7029 Ear Age: 65+ yrs · Re-test with wired headphones for true ceiling`,
    earAge: '65+ yrs',
    earAgeYears: 65,
  };
}

export function evalMemory(digits: number): EvalResult {
  const safe = Math.max(0, Math.min(30, digits));
  const z = (safe - 7) / 2;
  const percentile = clampPct(normalCdf(z));

  if (safe >= 12) {
    return {
      percentile: Math.max(98, percentile),
      rank: 'S+',
      label: 'Eidetic Recall',
      cohortCompare: `Far beyond Miller's 7±2 law (${safe} digits vs Human Avg 7)`,
    };
  }
  if (safe >= 10) {
    return {
      percentile,
      rank: 'S',
      label: 'Grandmaster Chunking',
      cohortCompare: `Top memory span (${safe} digits vs Human Avg 7)`,
    };
  }
  if (safe >= 8) {
    return {
      percentile,
      rank: 'A',
      label: 'Above-Average Recall',
      cohortCompare: `Beats Miller's 7-digit baseline · Group into 3-digit blocks for 10+`,
    };
  }
  if (safe >= 6) {
    return {
      percentile,
      rank: 'B',
      label: 'Standard Working Memory',
      cohortCompare: `Classic human 7±2 span (${safe} digits)`,
    };
  }
  return {
    percentile,
    rank: 'C',
    label: 'Warm-Up Recall',
    cohortCompare: `Try whispering 3-digit rhythm chunks to double your span`,
  };
}

export function evalTyping(wpm: number): EvalResult {
  const safe = Math.max(0, Math.min(260, wpm));
  const z = (safe - 48) / 22;
  const percentile = clampPct(normalCdf(z));

  if (safe >= 100) {
    return {
      percentile: Math.max(97, percentile),
      rank: 'S+',
      label: 'Mechanical Virtuoso',
      cohortCompare: `Top 2% speed (${safe} WPM · More than 2× Global Avg 48 WPM)`,
    };
  }
  if (safe >= 78) {
    return {
      percentile,
      rank: 'S',
      label: 'Pro Coder Pace',
      cohortCompare: `${safe - 48} WPM faster than Global Avg (48 WPM)`,
    };
  }
  if (safe >= 58) {
    return {
      percentile,
      rank: 'A',
      label: 'Touch Typist',
      cohortCompare: `Comfortably beats Global Avg (48 WPM) · Aim for 80+ WPM`,
    };
  }
  if (safe >= 38) {
    return {
      percentile,
      rank: 'B',
      label: 'Everyday Typist',
      cohortCompare: `Right around Global Avg (48 WPM) · Home-row rhythm unlocks 65+`,
    };
  }
  return {
    percentile,
    rank: 'C',
    label: 'Steady Pace',
    cohortCompare: `Focus on zero-look accuracy first; speed follows naturally`,
  };
}

export function readPassport(): PassportData {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(PASSPORT_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return {};
    return parsed as PassportData;
  } catch {
    return {};
  }
}

export function savePassportMetric(
  key: PassportMetricKey,
  val: number,
  lowerIsBetter = false
): PassportData {
  const current = readPassport();
  if (!Number.isFinite(val) || val <= 0) return current;

  const existing = current[key];
  const shouldUpdate =
    typeof existing !== 'number' ||
    !Number.isFinite(existing) ||
    (lowerIsBetter ? val < existing : val > existing);

  const next: PassportData = {
    ...current,
    ...(shouldUpdate ? { [key]: val } : {}),
    updatedAt: new Date().toISOString(),
  };

  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(PASSPORT_STORAGE_KEY, JSON.stringify(next));
      window.dispatchEvent(new CustomEvent('rg:passport-updated', { detail: next }));
    } catch {
      // Ignore storage quota / privacy mode errors cleanly
    }
  }
  return next;
}

export function rankFromPercentile(pct: number): RankTier {
  if (pct >= 93) return 'S+';
  if (pct >= 80) return 'S';
  if (pct >= 62) return 'A';
  if (pct >= 40) return 'B';
  return 'C';
}

export function computeOverallPassportRank(passport: PassportData): OverallPassportSummary {
  const pcts: number[] = [];

  const reaction =
    typeof passport.reactionMs === 'number' ? evalReactionTime(passport.reactionMs).percentile : 0;
  if (reaction > 0) pcts.push(reaction);

  const cps = typeof passport.cps === 'number' ? evalCps(passport.cps).percentile : 0;
  if (cps > 0) pcts.push(cps);

  const aim = typeof passport.aimMs === 'number' ? evalAim(passport.aimMs).percentile : 0;
  if (aim > 0) pcts.push(aim);

  const color =
    typeof passport.colorLevel === 'number' ? evalColorVision(passport.colorLevel).percentile : 0;
  if (color > 0) pcts.push(color);

  const hearing =
    typeof passport.hearingHz === 'number' ? evalHearingAge(passport.hearingHz).percentile : 0;
  if (hearing > 0) pcts.push(hearing);

  const typingPct =
    typeof passport.typingWpm === 'number' ? evalTyping(passport.typingWpm).percentile : 0;
  const memPct =
    typeof passport.memoryDigits === 'number' ? evalMemory(passport.memoryDigits).percentile : 0;
  if (typingPct > 0) pcts.push(typingPct);
  if (memPct > 0) pcts.push(memPct);

  const cognition =
    typingPct > 0 && memPct > 0
      ? Math.round((typingPct + memPct) / 2)
      : Math.max(typingPct, memPct);

  const completedCount = pcts.length;
  const averagePercentile =
    completedCount > 0 ? Math.round(pcts.reduce((a, b) => a + b, 0) / completedCount) : 50;
  const rank: RankTier = completedCount > 0 ? rankFromPercentile(averagePercentile) : 'B';

  const titleMap: Record<RankTier, string> = {
    'S+': 'APEX TELEMETRY PRO',
    S: 'RADIANT OPERATOR',
    A: 'SHARP COMPETITOR',
    B: 'CALIBRATED HUMAN',
    C: 'RECRUIT IN TRAINING',
  };

  return {
    rank,
    averagePercentile,
    completedCount,
    title: completedCount > 0 ? titleMap[rank] : 'UNRANKED · PLAY TO CALIBRATE',
    radarScores: {
      reaction,
      cps,
      aim,
      color,
      hearing,
      cognition,
    },
  };
}
