import type { McpToolDef } from '../../functions/api/_mcp';
import { SITE } from '../config/site';
import { evalReactionTime, evalCps, evalHearingAge } from './benchmark-math';

/**
 * ReflexGauge read-only MCP tools exposed via:
 *   - POST /mcp (Streamable HTTP JSON-RPC 2.0)
 *   - GET  /mcp/server-card (SEP-2127 Server Card)
 *   - GET  /.well-known/ai-catalog.json (ARD 1.0)
 *   - Browser WebMCP (document.modelContext / navigator.modelContext)
 */

const SCORE_BUCKETS_MS = [
  130, 140, 150, 160, 170, 180, 190, 200, 210, 220, 230, 240, 250, 260,
  270, 280, 290, 300, 310, 320, 330, 340, 350, 360, 370, 380,
];

function nearestScoreBucket(ms: number): number {
  let best = SCORE_BUCKETS_MS[0];
  let bestDiff = Math.abs(ms - best);
  for (const b of SCORE_BUCKETS_MS) {
    const diff = Math.abs(ms - b);
    if (diff < bestDiff) {
      best = b;
      bestDiff = diff;
    }
  }
  return best;
}

export const SITE_MCP_QUERIES: string[] = [
  'Is a 185 ms visual reaction time fast, what percentile is it, and how does it compare to F1 drivers and esports pros?',
  'Evaluate a 9.4 CPS click speed score and classify its clicking tier',
  'Estimate ISO 7029 hearing age for a 15000 Hz maximum audible frequency',
];

export const SITE_MCP_TOOLS: McpToolDef[] = [
  {
    name: 'evaluate_reaction_time',
    title: 'Evaluate Visual Reaction Time (ms)',
    description:
      'Compute population percentile, S+/S/A/B/C rank tier, F1 driver & esports pro delta, and canonical ReflexGauge score breakdown URL for a visual reaction time in milliseconds.',
    inputSchema: {
      type: 'object',
      properties: {
        ms: {
          type: 'number',
          description: 'Visual reaction time in milliseconds (typical human range: 100 to 800 ms).',
          minimum: 80,
          maximum: 2000,
        },
      },
      required: ['ms'],
    },
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
    handler: (args) => {
      const rawMs = Number(args?.ms);
      if (!Number.isFinite(rawMs) || rawMs < 80 || rawMs > 2000) {
        throw new Error('Provide a valid visual reaction time `ms` between 80 and 2000.');
      }
      const ms = Math.round(rawMs);
      const res = evalReactionTime(ms);
      const nearest = nearestScoreBucket(ms);
      const f1AvgMs = 180;
      const esportsProAvgMs = 165;
      const adultMedianMs = 255;

      return {
        ms,
        percentile: res.percentile,
        topPercent: Math.max(1, 100 - res.percentile),
        rank: res.rank,
        rankLabel: res.label,
        cohortSummary: res.cohortCompare,
        comparisons: {
          vsAdultMedianMs: ms - adultMedianMs,
          vsF1DriverLightsMs: ms - f1AvgMs,
          vsEsportsProAvgMs: ms - esportsProAvgMs,
        },
        note:
          ms < 130
            ? 'Sub-130 ms visual reaction times usually reflect anticipation rather than pure retinal-cortical processing.'
            : '60 Hz displays add ~16.7 ms frame scanout compared with ~4.2 ms on 240 Hz esports monitors.',
        scoreBreakdownUrl: `${SITE.url}/score/${nearest}ms-reaction-time/`,
        interactiveTestUrl: `${SITE.url}/reaction-time/`,
      };
    },
  },
  {
    name: 'evaluate_cps_score',
    title: 'Evaluate Clicks Per Second (CPS) Score',
    description:
      'Compute population percentile, S+/S/A/B/C rank, clicking technique tier (regular, jitter, butterfly, drag), and ReflexGauge CPS Test URL for a clicks-per-second score.',
    inputSchema: {
      type: 'object',
      properties: {
        cps: {
          type: 'number',
          description: 'Clicks per second score (typical range: 1 to 30 CPS).',
          minimum: 0.5,
          maximum: 50,
        },
      },
      required: ['cps'],
    },
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
    handler: (args) => {
      const rawCps = Number(args?.cps);
      if (!Number.isFinite(rawCps) || rawCps < 0.5 || rawCps > 50) {
        throw new Error('Provide a valid `cps` number between 0.5 and 50.');
      }
      const cps = Math.round(rawCps * 10) / 10;
      const res = evalCps(cps);

      let clickingTier = 'Relaxed Regular Clicking';
      if (cps >= 16) clickingTier = 'Drag / Double-Click Specialist';
      else if (cps >= 12) clickingTier = 'Butterfly Clicking Tier';
      else if (cps >= 9.5) clickingTier = 'Jitter Clicking Tier';
      else if (cps >= 7.5) clickingTier = 'Fast Single-Finger Burst';
      else if (cps >= 5.5) clickingTier = 'Standard Human Baseline';

      return {
        cps,
        percentile: res.percentile,
        rank: res.rank,
        rankLabel: res.label,
        clickingTier,
        cohortSummary: res.cohortCompare,
        referenceBenchmarks: {
          averageHumanCps: 6.8,
          jitterBenchmarkCps: 10.5,
          butterflyBenchmarkCps: 15.0,
        },
        interactiveTestUrl: `${SITE.url}/cps-test/`,
      };
    },
  },
  {
    name: 'estimate_hearing_age',
    title: 'Estimate Hearing Age from High-Frequency Cutoff (ISO 7029)',
    description:
      'Estimate biological ear age and population percentile from a listener’s highest audible pure tone in Hz using the ISO 7029:2017 presbycusis reference curve, plus link to the live Web Audio sweep.',
    inputSchema: {
      type: 'object',
      properties: {
        max_hz: {
          type: 'number',
          description: 'Highest clearly audible pure-tone frequency in Hertz (typical range: 6000 to 20000 Hz).',
          minimum: 2000,
          maximum: 22000,
        },
      },
      required: ['max_hz'],
    },
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
    handler: (args) => {
      const rawHz = Number(args?.max_hz);
      if (!Number.isFinite(rawHz) || rawHz < 2000 || rawHz > 22000) {
        throw new Error('Provide a valid `max_hz` frequency between 2000 and 22000 Hz.');
      }
      const maxHz = Math.round(rawHz);
      const res = evalHearingAge(maxHz);

      return {
        maxHz,
        estimatedEarAge: res.earAgeYears ?? 40,
        estimatedEarAgeLabel: res.earAge ?? '~40 yrs',
        percentile: res.percentile,
        rank: res.rank,
        rankLabel: res.label,
        cohortSummary: res.cohortCompare,
        standard: 'ISO 7029:2017 high-frequency presbycusis reference curve (informational only, not a clinical audiogram)',
        interactiveTestUrl: `${SITE.url}/hearing-age/`,
      };
    },
  },
];
