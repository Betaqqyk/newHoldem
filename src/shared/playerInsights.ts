import type { HandReplayRecord, StreetPhase } from './types';

export type SessionPatternTag =
  | 'balanced'
  | 'overfolder_nit'
  | 'calling_station'
  | 'maniac_bluffer'
  | 'cbet_spammer'
  | 'limp_passive'
  | 'fit_or_fold';

export interface RecentHandProfileSnapshot {
  handNumber: number;
  timestamp: number;
  netBB: number;
  detectedPattern: SessionPatternTag;
  optimalCount: number;
  mistakeCount: number;
}

export interface PlayerBehaviorStats {
  handsPlayed: number;
  vpipHands: number;
  pfrHands: number;
  limpHands: number;
  threeBetOpps: number;
  threeBetCount: number;
  foldToBetOpps: number;
  foldToBetCount: number;
  sawFlopHands: number;
  cbetOpps: number;
  cbetCount: number;
  postflopBetsRaises: number;
  postflopCalls: number;
  wtsdHands: number;
  wonAtShowdownHands: number;
  allInHands: number;
  allInWonHands: number;
  earlyPosHands: number;
  earlyPosVpip: number;
  latePosHands: number;
  latePosVpip: number;
  riverCalls: number;
  riverCallWins: number;
  bigPotHands: number;
  bigPotWins: number;
  totalNetBB: number;
  // Linked from per-hand evidence review & session opponent profiler
  reviewOptimalDecisions: number;
  reviewAcceptableDecisions: number;
  reviewInaccuracies: number;
  reviewMistakes: number;
  patternExposureCounts: Record<SessionPatternTag, number>;
  recentSnapshots: RecentHandProfileSnapshot[];
}

export type SampleMaturity = 'empty' | 'early' | 'developing' | 'solid';

export type ArchetypeId =
  | 'newcomer'
  | 'tag'
  | 'lag'
  | 'nit'
  | 'calling_station'
  | 'maniac'
  | 'loose_passive'
  | 'balanced';

export interface PersonaMetricSnapshot {
  vpipPct: number;
  pfrPct: number;
  pfrToVpipPct: number;
  limpPct: number;
  threeBetPct: number | null;
  cbetPct: number | null;
  foldToBetPct: number | null;
  aggPct: number;
  aggressionFactor: number;
  wtsdPct: number | null;
  wsdPct: number | null;
  posAwarenessDiff: number | null;
  bbPer100: number;
}

export type PokerRadarAxisKey =
  | 'vpip'
  | 'pfr'
  | 'aggPct'
  | 'cbet'
  | 'showdown'
  | 'discipline';

export interface PokerRadarAxis {
  key: PokerRadarAxisKey;
  label: string;
  metricCode: string;
  score: number;
  benchmark: number;
  rawLabel: string;
}

export interface PersonaDiagnosticItem {
  id: string;
  title: string;
  evidence: string;
  detail: string;
  actionableTip?: string;
}

export interface ExposedPatternSummary {
  pattern: SessionPatternTag;
  label: string;
  count: number;
  counterRisk: string;
  adaptationTip: string;
}

export interface PlayerPersonaReport {
  handsPlayed: number;
  maturity: SampleMaturity;
  maturityLabel: string;
  archetype: {
    id: ArchetypeId;
    title: string;
    englishTag: string;
    summary: string;
  };
  metrics: PersonaMetricSnapshot;
  radarAxes: PokerRadarAxis[];
  reviewAccuracyPct: number | null;
  totalReviewedDecisions: number;
  exposedPatterns: ExposedPatternSummary[];
  recentSnapshots: RecentHandProfileSnapshot[];
  strengths: PersonaDiagnosticItem[];
  weaknesses: PersonaDiagnosticItem[];
  goodHabits: PersonaDiagnosticItem[];
  badHabits: PersonaDiagnosticItem[];
}

export interface AiPersonaTrait {
  title: string;
  evidence: string;
  detail: string;
}

export interface AiPersonaHabit {
  kind: 'good' | 'bad';
  title: string;
  evidence: string;
  detail: string;
}

export interface AiPersonaImprovement {
  focus: string;
  targetMetric: string;
  actionPlan: string;
}

export interface AiPersonaAnalysis {
  archetypeTitle: string;
  summary: string;
  radarInsight: string;
  radarScores?: Partial<Record<PokerRadarAxisKey, number>>;
  strengths: AiPersonaTrait[];
  weaknesses: AiPersonaTrait[];
  habits: AiPersonaHabit[];
  improvements: AiPersonaImprovement[];
  analyzedHands: number;
  generatedAt: number;
  model: string;
}

export const SESSION_PATTERN_META: Record<
  SessionPatternTag,
  { label: string; counterRisk: string; adaptationTip: string }
> = {
  balanced: {
    label: 'Balanced and Unreadable',
    counterRisk: 'No clear one-sided leaks. Opponents have little reason to deviate from GTO against you.',
    adaptationTip: 'Keep your mixed frequencies and bet sizes consistent.',
  },
  overfolder_nit: {
    label: 'Overfolding / Too Tight',
    counterRisk: 'Opponents and AI players may steal your blinds more often and apply light 3-bet and continuation-bet pressure.',
    adaptationTip: 'Defend your MDF against bets of half-pot or less, and consider check-raising draws with blockers.',
  },
  calling_station: {
    label: 'Sticky Calling Station',
    counterRisk: 'Opponents and AI players may bluff less and value-bet larger with hands as weak as a medium top pair.',
    adaptationTip: 'Fold more readily against large bets across multiple streets, and raise strong hands instead of only calling.',
  },
  maniac_bluffer: {
    label: 'Frequent Bluffs / Aggressive Pressure',
    counterRisk: 'Opponents and AI players may call lighter and slow-play very strong hands to trap your continued aggression.',
    adaptationTip: 'Reduce multi-street bluffs with no blockers, and check back medium-strength hands to control the pot.',
  },
  cbet_spammer: {
    label: 'Automatic High-Frequency C-Bets',
    counterRisk: 'Opponents and AI players may float more often on the flop and check-raise wet boards.',
    adaptationTip: 'C-bet less on wet, low-card boards, and protect your checking range with some strong pairs and draws.',
  },
  limp_passive: {
    label: 'Frequent Preflop Limping',
    counterRisk: 'Opponents and AI players may isolate you more widely from late position and pressure you postflop with range advantage.',
    adaptationTip: 'Adopt a raise-or-fold strategy and limp less to avoid capping your range.',
  },
  fit_or_fold: {
    label: 'Fit-or-Fold',
    counterRisk: 'Opponents and AI players may frequently use small flop bets to take the pot, then retreat when you fight back.',
    adaptationTip: 'Float some high-card hands with backdoor draws to balance your range and create turn opportunities to fight back.',
  },
};

export function createEmptyPatternCounts(): Record<SessionPatternTag, number> {
  return {
    balanced: 0,
    overfolder_nit: 0,
    calling_station: 0,
    maniac_bluffer: 0,
    cbet_spammer: 0,
    limp_passive: 0,
    fit_or_fold: 0,
  };
}

export function createEmptyBehaviorStats(): PlayerBehaviorStats {
  return {
    handsPlayed: 0,
    vpipHands: 0,
    pfrHands: 0,
    limpHands: 0,
    threeBetOpps: 0,
    threeBetCount: 0,
    foldToBetOpps: 0,
    foldToBetCount: 0,
    sawFlopHands: 0,
    cbetOpps: 0,
    cbetCount: 0,
    postflopBetsRaises: 0,
    postflopCalls: 0,
    wtsdHands: 0,
    wonAtShowdownHands: 0,
    allInHands: 0,
    allInWonHands: 0,
    earlyPosHands: 0,
    earlyPosVpip: 0,
    latePosHands: 0,
    latePosVpip: 0,
    riverCalls: 0,
    riverCallWins: 0,
    bigPotHands: 0,
    bigPotWins: 0,
    totalNetBB: 0,
    reviewOptimalDecisions: 0,
    reviewAcceptableDecisions: 0,
    reviewInaccuracies: 0,
    reviewMistakes: 0,
    patternExposureCounts: createEmptyPatternCounts(),
    recentSnapshots: [],
  };
}

function nonNegInt(raw: unknown): number {
  const n = Number(raw);
  if (!Number.isFinite(n) || n <= 0) return 0;
  return Math.floor(n);
}

function finiteNum(raw: unknown): number {
  const n = Number(raw);
  return Number.isFinite(n) ? Number(n.toFixed(2)) : 0;
}

const VALID_PATTERN_TAGS = new Set<SessionPatternTag>([
  'balanced',
  'overfolder_nit',
  'calling_station',
  'maniac_bluffer',
  'cbet_spammer',
  'limp_passive',
  'fit_or_fold',
]);

function sanitizePatternCounts(raw: unknown): Record<SessionPatternTag, number> {
  const base = createEmptyPatternCounts();
  if (!raw || typeof raw !== 'object') return base;
  const o = raw as Record<string, unknown>;
  for (const key of VALID_PATTERN_TAGS) {
    base[key] = nonNegInt(o[key]);
  }
  return base;
}

function sanitizeRecentSnapshots(raw: unknown): RecentHandProfileSnapshot[] {
  if (!Array.isArray(raw)) return [];
  const list: RecentHandProfileSnapshot[] = [];
  for (const item of raw) {
    if (!item || typeof item !== 'object') continue;
    const o = item as Record<string, unknown>;
    const tag = VALID_PATTERN_TAGS.has(o.detectedPattern as SessionPatternTag)
      ? (o.detectedPattern as SessionPatternTag)
      : 'balanced';
    list.push({
      handNumber: nonNegInt(o.handNumber),
      timestamp: nonNegInt(o.timestamp),
      netBB: finiteNum(o.netBB),
      detectedPattern: tag,
      optimalCount: nonNegInt(o.optimalCount),
      mistakeCount: nonNegInt(o.mistakeCount),
    });
  }
  return list.slice(-12);
}

export function sanitizeBehaviorStats(raw: unknown): PlayerBehaviorStats {
  if (!raw || typeof raw !== 'object') return createEmptyBehaviorStats();
  const o = raw as Record<string, unknown>;
  return {
    handsPlayed: nonNegInt(o.handsPlayed),
    vpipHands: nonNegInt(o.vpipHands),
    pfrHands: nonNegInt(o.pfrHands),
    limpHands: nonNegInt(o.limpHands),
    threeBetOpps: nonNegInt(o.threeBetOpps),
    threeBetCount: nonNegInt(o.threeBetCount),
    foldToBetOpps: nonNegInt(o.foldToBetOpps),
    foldToBetCount: nonNegInt(o.foldToBetCount),
    sawFlopHands: nonNegInt(o.sawFlopHands),
    cbetOpps: nonNegInt(o.cbetOpps),
    cbetCount: nonNegInt(o.cbetCount),
    postflopBetsRaises: nonNegInt(o.postflopBetsRaises),
    postflopCalls: nonNegInt(o.postflopCalls),
    wtsdHands: nonNegInt(o.wtsdHands),
    wonAtShowdownHands: nonNegInt(o.wonAtShowdownHands),
    allInHands: nonNegInt(o.allInHands),
    allInWonHands: nonNegInt(o.allInWonHands),
    earlyPosHands: nonNegInt(o.earlyPosHands),
    earlyPosVpip: nonNegInt(o.earlyPosVpip),
    latePosHands: nonNegInt(o.latePosHands),
    latePosVpip: nonNegInt(o.latePosVpip),
    riverCalls: nonNegInt(o.riverCalls),
    riverCallWins: nonNegInt(o.riverCallWins),
    bigPotHands: nonNegInt(o.bigPotHands),
    bigPotWins: nonNegInt(o.bigPotWins),
    totalNetBB: finiteNum(o.totalNetBB),
    reviewOptimalDecisions: nonNegInt(o.reviewOptimalDecisions),
    reviewAcceptableDecisions: nonNegInt(o.reviewAcceptableDecisions),
    reviewInaccuracies: nonNegInt(o.reviewInaccuracies),
    reviewMistakes: nonNegInt(o.reviewMistakes),
    patternExposureCounts: sanitizePatternCounts(o.patternExposureCounts),
    recentSnapshots: sanitizeRecentSnapshots(o.recentSnapshots),
  };
}

export function mergeBehaviorStats(
  base: PlayerBehaviorStats | null | undefined,
  delta: Partial<PlayerBehaviorStats> | null | undefined
): PlayerBehaviorStats {
  const a = sanitizeBehaviorStats(base);
  if (!delta) return a;
  const b = sanitizeBehaviorStats(delta);
  const mergedPatterns = createEmptyPatternCounts();
  for (const key of VALID_PATTERN_TAGS) {
    mergedPatterns[key] = a.patternExposureCounts[key] + b.patternExposureCounts[key];
  }
  const combinedSnapshots = [...a.recentSnapshots, ...b.recentSnapshots].slice(-12);
  return {
    handsPlayed: a.handsPlayed + b.handsPlayed,
    vpipHands: a.vpipHands + b.vpipHands,
    pfrHands: a.pfrHands + b.pfrHands,
    limpHands: a.limpHands + b.limpHands,
    threeBetOpps: a.threeBetOpps + b.threeBetOpps,
    threeBetCount: a.threeBetCount + b.threeBetCount,
    foldToBetOpps: a.foldToBetOpps + b.foldToBetOpps,
    foldToBetCount: a.foldToBetCount + b.foldToBetCount,
    sawFlopHands: a.sawFlopHands + b.sawFlopHands,
    cbetOpps: a.cbetOpps + b.cbetOpps,
    cbetCount: a.cbetCount + b.cbetCount,
    postflopBetsRaises: a.postflopBetsRaises + b.postflopBetsRaises,
    postflopCalls: a.postflopCalls + b.postflopCalls,
    wtsdHands: a.wtsdHands + b.wtsdHands,
    wonAtShowdownHands: a.wonAtShowdownHands + b.wonAtShowdownHands,
    allInHands: a.allInHands + b.allInHands,
    allInWonHands: a.allInWonHands + b.allInWonHands,
    earlyPosHands: a.earlyPosHands + b.earlyPosHands,
    earlyPosVpip: a.earlyPosVpip + b.earlyPosVpip,
    latePosHands: a.latePosHands + b.latePosHands,
    latePosVpip: a.latePosVpip + b.latePosVpip,
    riverCalls: a.riverCalls + b.riverCalls,
    riverCallWins: a.riverCallWins + b.riverCallWins,
    bigPotHands: a.bigPotHands + b.bigPotHands,
    bigPotWins: a.bigPotWins + b.bigPotWins,
    totalNetBB: Number((a.totalNetBB + b.totalNetBB).toFixed(2)),
    reviewOptimalDecisions: a.reviewOptimalDecisions + b.reviewOptimalDecisions,
    reviewAcceptableDecisions: a.reviewAcceptableDecisions + b.reviewAcceptableDecisions,
    reviewInaccuracies: a.reviewInaccuracies + b.reviewInaccuracies,
    reviewMistakes: a.reviewMistakes + b.reviewMistakes,
    patternExposureCounts: mergedPatterns,
    recentSnapshots: combinedSnapshots,
  };
}

function isBetOrRaiseType(actionType: string): boolean {
  return actionType === 'raise' || actionType === 'bet' || actionType === 'allin';
}

function classifyPositionBucket(
  seatIndex: number,
  allSeats: number[],
  dealerSeatIndex?: number,
  sbSeatIndex?: number | null,
  bbSeatIndex?: number | null
): 'early' | 'late' | 'blind' {
  if (sbSeatIndex !== undefined && sbSeatIndex !== null && seatIndex === sbSeatIndex) {
    return allSeats.length <= 2 ? 'late' : 'blind';
  }
  if (bbSeatIndex !== undefined && bbSeatIndex !== null && seatIndex === bbSeatIndex) {
    return 'blind';
  }
  if (dealerSeatIndex !== undefined && seatIndex === dealerSeatIndex) {
    return 'late';
  }
  const nonBlind = allSeats
    .filter((s) => s !== sbSeatIndex && s !== bbSeatIndex)
    .sort((a, b) => a - b);
  if (nonBlind.length <= 2) {
    return dealerSeatIndex !== undefined && seatIndex === dealerSeatIndex ? 'late' : 'early';
  }
  const anchor = bbSeatIndex ?? dealerSeatIndex ?? nonBlind[0];
  const ordered = [
    ...nonBlind.filter((s) => s > anchor),
    ...nonBlind.filter((s) => s <= anchor),
  ];
  const idx = ordered.indexOf(seatIndex);
  if (idx === -1) return 'early';
  // Last 2 non-blind seats (CO, BTN) are late position
  return idx >= ordered.length - 2 ? 'late' : 'early';
}

/**
 * Extracts exact per-player behavioral telemetry deltas from a completed HandReplayRecord.
 */
export function extractHandBehaviorDeltas(
  record: HandReplayRecord
): Record<string, PlayerBehaviorStats> {
  const result: Record<string, PlayerBehaviorStats> = {};
  const bb = Math.max(1, record.bigBlind || 20);
  const winnerIds = new Set(record.winners.map((w) => w.playerId));
  const nonFoldedCount = record.players.filter((p) => !p.folded).length;
  const reachedActualShowdown = nonFoldedCount > 1 && record.communityCards.length >= 5;
  const allSeats = record.players.map((p) => p.seatIndex).sort((a, b) => a - b);
  const timeline = record.potTimeline ?? [];

  // Determine preflop aggressor (last preflop raiser)
  let preflopAggressorId: string | null = null;
  let preflopRaiseCount = 0;
  let flopFirstBetActorId: string | null = null;
  let flopHadBetBeforePfa = false;
  let sawFlop = record.communityCards.length >= 3;

  const preflopFoldedIds = new Set<string>();
  const playerVpip = new Set<string>();
  const playerPfr = new Set<string>();
  const playerLimp = new Set<string>();
  const playerThreeBetOpp = new Set<string>();
  const playerThreeBet = new Set<string>();
  const playerFoldToBetOpp = new Map<string, number>();
  const playerFoldToBet = new Map<string, number>();
  const playerPostBets = new Map<string, number>();
  const playerPostCalls = new Map<string, number>();
  const playerRiverCall = new Set<string>();

  let currentStreet: StreetPhase = 'preflop';
  let facingBetOnStreet = false;
  let streetRaiseSeen = 0;
  let pfaSawFlopAction = false;
  let pfaCbet = false;

  for (const pt of timeline) {
    if (pt.actionType === 'blind' || pt.actionType === 'refund') continue;

    if (pt.street !== currentStreet) {
      currentStreet = pt.street;
      facingBetOnStreet = false;
      streetRaiseSeen = 0;
    }

    const actor = pt.actorId;
    if (pt.street === 'preflop') {
      if (streetRaiseSeen === 1 && !playerThreeBetOpp.has(actor)) {
        playerThreeBetOpp.add(actor);
      }
      if (isBetOrRaiseType(pt.actionType)) {
        playerVpip.add(actor);
        playerPfr.add(actor);
        if (streetRaiseSeen >= 1) {
          playerThreeBet.add(actor);
        }
        preflopAggressorId = actor;
        preflopRaiseCount += 1;
        streetRaiseSeen += 1;
        facingBetOnStreet = true;
      } else if (pt.actionType === 'call') {
        playerVpip.add(actor);
        if (streetRaiseSeen === 0) {
          playerLimp.add(actor);
        }
        if (facingBetOnStreet) {
          playerFoldToBetOpp.set(actor, (playerFoldToBetOpp.get(actor) ?? 0) + 1);
        }
      } else if (pt.actionType === 'fold') {
        preflopFoldedIds.add(actor);
        if (facingBetOnStreet) {
          playerFoldToBetOpp.set(actor, (playerFoldToBetOpp.get(actor) ?? 0) + 1);
          playerFoldToBet.set(actor, (playerFoldToBet.get(actor) ?? 0) + 1);
        }
      }
    } else if (pt.street === 'flop' || pt.street === 'turn' || pt.street === 'river') {
      sawFlop = true;

      if (pt.street === 'flop' && preflopAggressorId && actor === preflopAggressorId && !pfaSawFlopAction) {
        if (!flopHadBetBeforePfa) {
          pfaSawFlopAction = true;
          if (isBetOrRaiseType(pt.actionType)) {
            pfaCbet = true;
          }
        }
      }

      if (isBetOrRaiseType(pt.actionType)) {
        if (pt.street === 'flop' && !flopFirstBetActorId) {
          flopFirstBetActorId = actor;
          if (actor !== preflopAggressorId) {
            flopHadBetBeforePfa = true;
          }
        }
        playerPostBets.set(actor, (playerPostBets.get(actor) ?? 0) + 1);
        facingBetOnStreet = true;
        streetRaiseSeen += 1;
      } else if (pt.actionType === 'call') {
        playerPostCalls.set(actor, (playerPostCalls.get(actor) ?? 0) + 1);
        if (facingBetOnStreet) {
          playerFoldToBetOpp.set(actor, (playerFoldToBetOpp.get(actor) ?? 0) + 1);
        }
        if (pt.street === 'river') {
          playerRiverCall.add(actor);
        }
      } else if (pt.actionType === 'fold') {
        if (facingBetOnStreet) {
          playerFoldToBetOpp.set(actor, (playerFoldToBetOpp.get(actor) ?? 0) + 1);
          playerFoldToBet.set(actor, (playerFoldToBet.get(actor) ?? 0) + 1);
        }
      }
    }
  }

  for (const p of record.players) {
    const delta = createEmptyBehaviorStats();
    delta.handsPlayed = 1;
    const won = winnerIds.has(p.id);

    if (playerVpip.has(p.id)) delta.vpipHands = 1;
    if (playerPfr.has(p.id)) delta.pfrHands = 1;
    if (playerLimp.has(p.id) && !playerPfr.has(p.id)) delta.limpHands = 1;
    if (playerThreeBetOpp.has(p.id)) delta.threeBetOpps = 1;
    if (playerThreeBet.has(p.id)) delta.threeBetCount = 1;
    delta.foldToBetOpps = playerFoldToBetOpp.get(p.id) ?? 0;
    delta.foldToBetCount = playerFoldToBet.get(p.id) ?? 0;

    if (sawFlop && !preflopFoldedIds.has(p.id)) {
      delta.sawFlopHands = 1;
    }
    if (preflopRaiseCount > 0 && preflopAggressorId === p.id && pfaSawFlopAction) {
      delta.cbetOpps = 1;
      if (pfaCbet) delta.cbetCount = 1;
    }

    delta.postflopBetsRaises = playerPostBets.get(p.id) ?? 0;
    delta.postflopCalls = playerPostCalls.get(p.id) ?? 0;

    if (reachedActualShowdown && !p.folded) {
      delta.wtsdHands = 1;
      if (won) delta.wonAtShowdownHands = 1;
    }

    if (p.allIn) {
      delta.allInHands = 1;
      if (won) delta.allInWonHands = 1;
    }

    const posBucket = classifyPositionBucket(
      p.seatIndex,
      allSeats,
      record.dealerSeatIndex,
      record.smallBlindSeatIndex,
      record.bigBlindSeatIndex
    );
    if (posBucket === 'early') {
      delta.earlyPosHands = 1;
      if (playerVpip.has(p.id)) delta.earlyPosVpip = 1;
    } else if (posBucket === 'late') {
      delta.latePosHands = 1;
      if (playerVpip.has(p.id)) delta.latePosVpip = 1;
    }

    if (playerRiverCall.has(p.id)) {
      delta.riverCalls = 1;
      if (won) delta.riverCallWins = 1;
    }

    if (record.pot >= bb * 20 && !p.folded) {
      delta.bigPotHands = 1;
      if (won) delta.bigPotWins = 1;
    }

    delta.totalNetBB = Number((p.netChange / bb).toFixed(2));
    result[p.id] = delta;
  }

  return result;
}

function pct(num: number, den: number): number {
  if (den <= 0) return 0;
  return Math.round((num / den) * 100);
}

function clampScore(value: number, min = 0, max = 100): number {
  if (!Number.isFinite(value)) return min;
  return Math.max(min, Math.min(max, Math.round(value)));
}

/**
 * Computes a deterministic 6-axis poker personality radar profile (0-100 scale)
 * directly from accumulated behavioral metrics (VPIP, PFR, Agg%, C-Bet, W$SD, Discipline).
 */
export function computePokerRadarProfile(
  stats: PlayerBehaviorStats,
  metrics: PersonaMetricSnapshot,
  reviewAccuracyPct: number | null
): PokerRadarAxis[] {
  const hasHands = stats.handsPlayed > 0;
  const postflopTotal = stats.postflopBetsRaises + stats.postflopCalls;

  const vpipScore = hasHands ? clampScore((metrics.vpipPct / 65) * 100, 8, 100) : 0;
  const pfrScore = hasHands ? clampScore((metrics.pfrPct / 45) * 100, 6, 100) : 0;
  const aggScore = !hasHands
    ? 0
    : postflopTotal > 0
      ? clampScore(metrics.aggPct, 8, 100)
      : clampScore(metrics.pfrToVpipPct * 0.75, 10, 80);

  const cbetScore = !hasHands
    ? 0
    : metrics.cbetPct !== null
      ? clampScore(metrics.cbetPct, 8, 100)
      : clampScore(aggScore * 0.85, 12, 75);

  const showdownScore = !hasHands
    ? 0
    : metrics.wsdPct !== null
      ? clampScore(metrics.wsdPct, 10, 100)
      : 50;

  let disciplineScore = 0;
  if (hasHands) {
    let base = reviewAccuracyPct !== null ? reviewAccuracyPct : 64;
    if (metrics.limpPct >= 15) {
      base -= Math.min(26, (metrics.limpPct - 12) * 1.1);
    } else if (metrics.limpPct <= 6 && stats.vpipHands >= 2) {
      base += 6;
    }
    if (metrics.posAwarenessDiff !== null) {
      base += Math.max(-14, Math.min(14, metrics.posAwarenessDiff * 0.6));
    }
    if (metrics.vpipPct > 45 && metrics.pfrToVpipPct < 45) {
      base -= 14;
    }
    disciplineScore = clampScore(base, 12, 98);
  }

  return [
    {
      key: 'vpip',
      label: 'VPIP',
      metricCode: 'VPIP',
      score: vpipScore,
      benchmark: 42,
      rawLabel: hasHands ? `${metrics.vpipPct}%` : '—',
    },
    {
      key: 'pfr',
      label: 'Preflop Aggression',
      metricCode: 'PFR',
      score: pfrScore,
      benchmark: 49,
      rawLabel: hasHands ? `${metrics.pfrPct}%` : '—',
    },
    {
      key: 'aggPct',
      label: 'Postflop Aggression',
      metricCode: 'Agg%',
      score: aggScore,
      benchmark: 62,
      rawLabel: postflopTotal > 0 ? `${metrics.aggPct}%` : '—',
    },
    {
      key: 'cbet',
      label: 'Pressure',
      metricCode: 'C-Bet',
      score: cbetScore,
      benchmark: 60,
      rawLabel: metrics.cbetPct !== null ? `${metrics.cbetPct}%` : '—',
    },
    {
      key: 'showdown',
      label: 'Showdown Win Rate',
      metricCode: 'W$SD',
      score: showdownScore,
      benchmark: 55,
      rawLabel: metrics.wsdPct !== null ? `${metrics.wsdPct}%` : '—',
    },
    {
      key: 'discipline',
      label: 'Decision Discipline',
      metricCode: 'Discipline',
      score: disciplineScore,
      benchmark: 78,
      rawLabel:
        reviewAccuracyPct !== null
          ? `${reviewAccuracyPct}%`
          : hasHands
            ? `${disciplineScore} pts`
            : '—',
    },
  ];
}

/**
 * Generates an evidence-grounded poker personality archetype, strengths, leaks,
 * good habits, and bad habits from cumulative PlayerBehaviorStats.
 */
export function buildPlayerPersonaReport(
  rawStats: PlayerBehaviorStats | null | undefined
): PlayerPersonaReport {
  const s = sanitizeBehaviorStats(rawStats);
  const hands = s.handsPlayed;

  const maturity: SampleMaturity =
    hands === 0 ? 'empty' : hands < 10 ? 'early' : hands < 40 ? 'developing' : 'solid';
  const maturityLabel =
    maturity === 'empty'
      ? 'No hands recorded'
      : maturity === 'early'
        ? `Early sample (${hands} hands · calibrating)`
        : maturity === 'developing'
          ? `Developing profile (${hands} hands)`
          : `Stable profile (${hands} hands)`;

  const vpipPct = pct(s.vpipHands, hands);
  const pfrPct = pct(s.pfrHands, hands);
  const pfrToVpipPct = s.vpipHands > 0 ? pct(s.pfrHands, s.vpipHands) : 0;
  const limpPct = pct(s.limpHands, hands);
  const threeBetPct = s.threeBetOpps >= 3 ? pct(s.threeBetCount, s.threeBetOpps) : null;
  const cbetPct = s.cbetOpps >= 2 ? pct(s.cbetCount, s.cbetOpps) : null;
  const foldToBetPct = s.foldToBetOpps >= 4 ? pct(s.foldToBetCount, s.foldToBetOpps) : null;
  const postflopTotal = s.postflopBetsRaises + s.postflopCalls;
  const aggPct = postflopTotal > 0 ? pct(s.postflopBetsRaises, postflopTotal) : 0;
  const aggressionFactor =
    s.postflopCalls > 0
      ? Number((s.postflopBetsRaises / s.postflopCalls).toFixed(2))
      : s.postflopBetsRaises > 0
        ? Number(Math.min(6, s.postflopBetsRaises).toFixed(2))
        : 0;
  const wtsdPct = s.sawFlopHands >= 3 ? pct(s.wtsdHands, s.sawFlopHands) : null;
  const wsdPct = s.wtsdHands >= 2 ? pct(s.wonAtShowdownHands, s.wtsdHands) : null;
  const earlyVpip = s.earlyPosHands >= 3 ? pct(s.earlyPosVpip, s.earlyPosHands) : null;
  const lateVpip = s.latePosHands >= 3 ? pct(s.latePosVpip, s.latePosHands) : null;
  const posAwarenessDiff =
    earlyVpip !== null && lateVpip !== null ? lateVpip - earlyVpip : null;
  const bbPer100 = hands > 0 ? Number(((s.totalNetBB / hands) * 100).toFixed(1)) : 0;

  const metrics: PersonaMetricSnapshot = {
    vpipPct,
    pfrPct,
    pfrToVpipPct,
    limpPct,
    threeBetPct,
    cbetPct,
    foldToBetPct,
    aggPct,
    aggressionFactor,
    wtsdPct,
    wsdPct,
    posAwarenessDiff,
    bbPer100,
  };

  const totalReviewedDecisions =
    s.reviewOptimalDecisions +
    s.reviewAcceptableDecisions +
    s.reviewInaccuracies +
    s.reviewMistakes;
  const reviewAccuracyPct =
    totalReviewedDecisions > 0
      ? Math.round(
          ((s.reviewOptimalDecisions + s.reviewAcceptableDecisions * 0.65) /
            totalReviewedDecisions) *
            100
        )
      : null;

  const radarAxes = computePokerRadarProfile(s, metrics, reviewAccuracyPct);

  const exposedPatterns: ExposedPatternSummary[] = (
    Object.entries(s.patternExposureCounts) as Array<[SessionPatternTag, number]>
  )
    .filter(([tag, cnt]) => tag !== 'balanced' && cnt > 0)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([pattern, count]) => ({
      pattern,
      count,
      ...SESSION_PATTERN_META[pattern],
    }));

  if (hands === 0) {
    return {
      handsPlayed: 0,
      maturity,
      maturityLabel,
      archetype: {
        id: 'newcomer',
        title: 'Profile Not Ready',
        englishTag: 'Uncharted',
        summary: 'Play a few hands to let the system combine hand reviews and live table data into a summary of your tendencies, strengths, weaknesses, and habits.',
      },
      metrics,
      radarAxes,
      reviewAccuracyPct: null,
      totalReviewedDecisions: 0,
      exposedPatterns: [],
      recentSnapshots: [],
      strengths: [],
      weaknesses: [],
      goodHabits: [],
      badHabits: [],
    };
  }

  // Classify poker archetype
  let archetype: PlayerPersonaReport['archetype'];
  if (hands < 3) {
    archetype = {
      id: 'newcomer',
      title: 'New to the Room · Observing',
      englishTag: 'Warmup',
      summary: `${hands} hands recorded so far. Your initial VPIP is ${vpipPct}% and PFR is ${pfrPct}%. Play 8–10 more hands for a more accurate profile.`,
    };
  } else if (vpipPct >= 46 && pfrPct >= 28 && aggressionFactor >= 2.3) {
    archetype = {
      id: 'maniac',
      title: 'High-Variance Pressure Player',
      englishTag: 'Maniac / Hyper-LAG',
      summary: 'You play aggressively, enter many pots, and keep opponents under pressure. This can generate folds, but observant opponents may counterattack when your range lacks support.',
    };
  } else if (vpipPct >= 40 && pfrToVpipPct < 48 && aggressionFactor < 1.5) {
    archetype = {
      id: 'calling_station',
      title: 'Sticky Caller',
      englishTag: 'Calling Station',
      summary: 'You see flops with a wide range and tend to defend by calling. Pure bluffs may not push you out, but you can lose initiative and pay off value bets.',
    };
  } else if (vpipPct <= 19 && pfrToVpipPct >= 55) {
    archetype = {
      id: 'nit',
      title: 'Steady Rock',
      englishTag: 'Tight Rock / Nit',
      summary: 'You are selective with starting hands and avoid marginal pots, keeping your chip line steady. Playing too tightly can cost blinds and make opponents fold whenever you show strength.',
    };
  } else if (vpipPct >= 20 && vpipPct <= 33 && pfrToVpipPct >= 62 && aggressionFactor >= 1.7) {
    archetype = {
      id: 'tag',
      title: 'Tight-Aggressive Controller',
      englishTag: 'TAG · Tight Aggressive',
      summary: 'A strong winning framework: selective starting hands, active pot control, and a mix of postflop value and pressure. This style can produce positive expected value across many tables.',
    };
  } else if (vpipPct >= 33 && pfrPct >= 22 && aggressionFactor >= 1.8) {
    archetype = {
      id: 'lag',
      title: 'Loose-Aggressive Pace Setter',
      englishTag: 'LAG · Loose Aggressive',
      summary: 'You use position and multi-street pressure to disrupt opponents and play a wide range of boards. Strong discipline against large counterattacks can make this style very effective.',
    };
  } else if (vpipPct >= 34 && pfrToVpipPct < 55) {
    archetype = {
      id: 'loose_passive',
      title: 'Loose-Passive Player',
      englishTag: 'Loose Passive',
      summary: 'You enter many pots but rarely raise to isolate before the flop. Calling more than betting postflop can leave you in difficult multiway pots.',
    };
  } else {
    archetype = {
      id: 'balanced',
      title: 'Balanced and Steady',
      englishTag: 'Balanced Regular',
      summary: 'Your preflop participation and postflop play are balanced. Refine bet sizing to address smaller leaks and keep improving.',
    };
  }

  const strengths: PersonaDiagnosticItem[] = [];
  const weaknesses: PersonaDiagnosticItem[] = [];
  const goodHabits: PersonaDiagnosticItem[] = [];
  const badHabits: PersonaDiagnosticItem[] = [];

  // 1. Preflop selection & aggression gap (VPIP / PFR / Limp)
  if (vpipPct >= 20 && vpipPct <= 34) {
    strengths.push({
      id: 'str-vpip',
      title: 'Disciplined Starting Hands',
      evidence: `VPIP ${vpipPct}% (target range: 20%–32%)`,
      detail: 'You avoid weak hands without folding too many profitable opportunities. Your preflop foundation is solid.',
    });
  } else if (vpipPct > 38) {
    weaknesses.push({
      id: 'weak-loose-vpip',
      title: 'Preflop Range Too Wide',
      evidence: `VPIP ${vpipPct}% (high; consider targeting 22%–32%)`,
      detail: 'You enter too often with weak suited hands, offsuit gappers, or low kickers, leaving you dominated after the flop.',
      actionableTip: 'Fold weak offsuit aces and kings and low suited connectors from early positions (UTG/HJ). Save wider ranges for the button.',
    });
  } else if (hands >= 6 && vpipPct < 17) {
    weaknesses.push({
      id: 'weak-tight-vpip',
      title: 'Preflop Range Too Tight',
      evidence: `VPIP ${vpipPct}% (tight)`,
      detail: 'Waiting only for premium hands can steadily cost you blinds, and opponents may fold whenever you raise.',
      actionableTip: 'Open more suited connectors (such as 76s–JTs) and suited aces (A2s–A9s) from the cutoff and button to steal blinds.',
    });
  }

  if (s.vpipHands >= 3 && pfrToVpipPct >= 68) {
    goodHabits.push({
      id: 'gh-initiative',
      title: 'Takes Preflop Initiative',
      evidence: `PFR/VPIP ratio ${pfrToVpipPct}% (PFR ${pfrPct}%)`,
      detail: 'You often enter pots with a raise or 3-bet instead of calling, which makes your postflop continuation bets more credible.',
    });
  }

  if (hands >= 5 && limpPct >= 18) {
    badHabits.push({
      id: 'bh-limp',
      title: 'Frequent Preflop Limping',
      evidence: `Limp rate ${limpPct}% (target: under 8%)`,
      detail: 'Open-limping cannot win the blinds immediately, often creates multiway pots, and can reveal that your range lacks premium hands.',
      actionableTip: 'Use a raise-or-fold approach: raise playable hands to 2.5–3 BB and fold marginal hands.',
    });
  } else if (hands >= 6 && limpPct <= 6 && s.vpipHands >= 2) {
    goodHabits.push({
      id: 'gh-no-limp',
      title: 'Rarely Limping Preflop',
      evidence: `Limp rate: ${limpPct}%`,
      detail: 'Your raise-or-fold preflop structure makes it harder for opponents to read your hand strength from how you enter the pot.',
    });
  }

  // 2. Position awareness
  if (posAwarenessDiff !== null) {
    if (posAwarenessDiff >= 10) {
      goodHabits.push({
        id: 'gh-position',
        title: 'Strong Positional Awareness',
        evidence: `Late-position VPIP ${lateVpip}% vs early-position ${earlyVpip}% (difference +${posAwarenessDiff}%)`,
        detail: 'You tighten up in early position and use your information advantage to play more hands and apply pressure in late position.',
      });
    } else if (posAwarenessDiff <= 0 && (earlyVpip ?? 0) >= 28) {
      badHabits.push({
        id: 'bh-position',
        title: 'Ranges Too Similar Across Positions',
        evidence: `Early-position VPIP ${earlyVpip}% is not lower than late-position VPIP ${lateVpip}%`,
        detail: 'You play too many marginal hands without positional advantage and may be exploited by players acting after you.',
        actionableTip: 'Keep early-position ranges to strong pairs, strong broadways, and high suited connectors. Save speculative hands for the button.',
      });
    }
  }

  // 3. Postflop aggression & C-bet
  if (s.postflopBetsRaises + s.postflopCalls >= 4) {
    if (aggressionFactor >= 1.8 && aggressionFactor <= 4.2) {
      strengths.push({
        id: 'str-af',
        title: 'Balanced Postflop Aggression',
        evidence: `Postflop aggression factor ${aggressionFactor} (target: 2.0–3.5)`,
        detail: 'Your bet and raise frequency is healthy. You value-bet strong hands and apply pressure with semi-bluffs instead of only calling.',
      });
    } else if (aggressionFactor < 1.2) {
      badHabits.push({
        id: 'bh-passive',
        title: 'Passive Postflop Play',
        evidence: `Postflop AF ${aggressionFactor} (${s.postflopBetsRaises} bets/raises vs ${s.postflopCalls} calls)`,
        detail: 'Calling too often gives up fold equity and can leave value on the table when you have a strong hand.',
        actionableTip: 'Bet or raise strong draws and top pair with a good kicker. Avoid passively calling multiple streets with weak middle pairs.',
      });
    } else if (aggressionFactor > 4.5 && (wsdPct ?? 100) < 48) {
      badHabits.push({
        id: 'bh-over-aggro',
        title: 'Overly Aggressive Postflop',
        evidence: `Postflop AF ${aggressionFactor}${wsdPct !== null ? ` · Showdown win rate ${wsdPct}%` : ''}`,
        detail: 'You may not protect your checking and bluff-catching ranges enough, making it costly against patient opponents and calling stations.',
        actionableTip: 'Check back medium showdown-value hands such as middle pair or a weak top pair. Prefer bluffing with blocker combinations.',
      });
    }
  }

  if (cbetPct !== null) {
    if (cbetPct >= 48 && cbetPct <= 75) {
      goodHabits.push({
        id: 'gh-cbet',
        title: 'Effective Continuation-Bet Frequency',
        evidence: `C-bet frequency ${cbetPct}% (${s.cbetCount}/${s.cbetOpps})`,
        detail: 'You choose continuation bets based on board texture, realizing your range advantage without c-betting automatically and getting floated.',
      });
    } else if (cbetPct > 82 && s.cbetOpps >= 3) {
      badHabits.push({
        id: 'bh-cbet-spam',
        title: 'Automatic High-Frequency Flop C-Bets',
        evidence: `C-bet frequency: ${cbetPct}% (${s.cbetCount}/${s.cbetOpps})`,
        detail: 'You may be c-betting mechanically on wet, connected boards, inviting check-raises or turn floats.',
        actionableTip: 'C-bet small (33% pot) more often on dry, high-card boards. Check more often on wet, low-card multiway boards.',
      });
    } else if (cbetPct < 35 && s.cbetOpps >= 3) {
      weaknesses.push({
        id: 'weak-low-cbet',
        title: 'Not Following Through Postflop',
        evidence: `C-bet frequency: ${cbetPct}% (${s.cbetCount}/${s.cbetOpps})`,
        detail: 'You may be giving up your preflop range advantage and letting opponents see the turn for free with weak draws.',
        actionableTip: 'As the preflop raiser, consider frequent small (one-third pot) c-bets on dry ace- or king-high boards, even when you miss.',
      });
    }
  }

  // 4. Showdown efficiency & fold discipline
  if (wtsdPct !== null && wsdPct !== null) {
    if (wsdPct >= 54) {
      strengths.push({
        id: 'str-wsd',
        title: 'Strong Showdown Results',
        evidence: `W$SD ${wsdPct}% (WTSD ${wtsdPct}%)`,
        detail: 'When you reach showdown, you often have the stronger range and rarely pay off clearly superior hands.',
      });
    } else if (wtsdPct >= 42 && wsdPct <= 44) {
      badHabits.push({
        id: 'bh-station-showdown',
        title: 'Calling Down Too Often',
        evidence: `WTSD ${wtsdPct}% is high · W$SD only ${wsdPct}%`,
        detail: 'You may be calling multiple streets with marginal made hands, lowering your win rate in large showdowns.',
        actionableTip: 'Against repeated turn and river bets, compare pot odds with the opponent’s value range. Fold weak bluff-catchers without blockers.',
      });
    }
  }

  if (foldToBetPct !== null) {
    if (foldToBetPct >= 62) {
      weaknesses.push({
        id: 'weak-overfold',
        title: 'Folding Too Often Against Bets',
        evidence: `Fold-to-bet rate ${foldToBetPct}%`,
        detail: 'Your defense frequency may be below the minimum defense frequency (MDF), allowing aggressive opponents to steal pots repeatedly.',
        actionableTip: 'Against a half-pot bet, defend roughly 67% of the range that reaches the spot. Continue with backdoor draws, top pairs, and middle pairs.',
      });
    } else if (foldToBetPct <= 24 && s.foldToBetOpps >= 6 && (wsdPct ?? 50) < 50) {
      weaknesses.push({
        id: 'weak-underfold',
        title: 'Calling Too Wide Against Big Bets',
        evidence: `Fold-to-bet rate only ${foldToBetPct}%`,
        detail: 'Trying too hard to catch bluffs can let tight-aggressive players extract value with larger bets.',
        actionableTip: 'Remember your pot odds: calling a pot-sized bet requires 33.3% equity. Fold weak kickers when the price is not right.',
      });
    }
  }

  // 5. River hero calls & All-in / Big pot discipline
  if (s.riverCalls >= 3) {
    const riverWinRate = pct(s.riverCallWins, s.riverCalls);
    if (riverWinRate >= 55) {
      goodHabits.push({
        id: 'gh-river-read',
        title: 'Strong River Bluff-Catching',
        evidence: `River call win rate ${riverWinRate}% (${s.riverCallWins}/${s.riverCalls})`,
        detail: 'You read high-pressure river spots well and distinguish value bets from missed-draw bluffs.',
      });
    } else if (riverWinRate <= 33) {
      badHabits.push({
        id: 'bh-river-payoff',
        title: 'Losing with Curious River Calls',
        evidence: `River call win rate only ${riverWinRate}% (${s.riverCallWins}/${s.riverCalls})`,
        detail: 'Many opponents bluff the river less often than theory suggests. Curious calls can create significant long-term losses in big blinds.',
        actionableTip: 'Before calling a large river bet, ask which missed draws your opponent would play this way. Fold if you cannot find enough bluffs.',
      });
    }
  }

  if (s.bigPotHands >= 3) {
    const bigWinRate = pct(s.bigPotWins, s.bigPotHands);
    if (bigWinRate >= 55) {
      strengths.push({
        id: 'str-bigpot',
        title: 'Steady in Large Pots',
        evidence: `Win rate in 20 BB+ pots: ${bigWinRate}% (${s.bigPotWins}/${s.bigPotHands})`,
        detail: 'You make solid hand selections in deep, high-impact pots and convert advantages into chips without emotional swings.',
      });
    } else if (bigWinRate <= 33) {
      weaknesses.push({
        id: 'weak-bigpot',
        title: 'Losing Control of Large Pots',
        evidence: `Win rate in 20 BB+ pots: ${bigWinRate}% (${s.bigPotWins}/${s.bigPotHands})`,
        detail: 'You may be building large pots with one-pair hands. In deep pots, play big hands in big pots and medium hands in small pots.',
        actionableTip: 'Limit value betting with one pair to about two streets. Avoid calling huge bets on wet boards with a weak kicker.',
      });
    }
  }

  // Ensure every bucket has at least one honest, grounded takeaway once >= 3 hands exist
  if (strengths.length === 0) {
    strengths.push({
      id: 'str-baseline',
      title: hands < 10 ? '实战样本稳步积累中' : '整体节奏无极端失衡',
      evidence: `累计 ${hands} 局 · 盈亏 ${s.totalNetBB >= 0 ? '+' : ''}${s.totalNetBB.toFixed(1)} BB`,
      detail:
        hands < 10
          ? '已初步形成行为曲线，继续对局将解锁位置差值、C-Bet 效率与河牌抓鸡等深度维度。'
          : '各项指标处于可塑区间，结合每局赛后复盘微调下注尺度即可稳步提升胜率。',
    });
  }

  if (goodHabits.length === 0 && hands >= 3) {
    goodHabits.push({
      id: 'gh-baseline',
      title: '保持稳定参与和复盘节奏',
      evidence: `累计完成 ${hands} 局实战记录`,
      detail: '持续观察位置、底池赔率与对手行动序列，是建立长期正期望打法的第一步。',
    });
  }

  if (weaknesses.length === 0 && badHabits.length === 0 && hands >= 5) {
    weaknesses.push({
      id: 'weak-fine-tune',
      title: '暂无显著结构性大漏损',
      evidence: `VPIP ${vpipPct}% / PFR ${pfrPct}% / AF ${aggressionFactor}`,
      detail: '基础框架较为健康，下一阶段可重点打磨 3-Bet 轻度施压与河牌极化下注尺度。',
      actionableTip: '在单局复盘中重点关注每条街的下注尺度和阻断牌应用。',
    });
  }

  // Incorporate per-hand review accuracy & session-profiler exposure directly into habits/diagnostics
  if (reviewAccuracyPct !== null && totalReviewedDecisions >= 6) {
    if (reviewAccuracyPct >= 76) {
      strengths.push({
        id: 'str-review-accuracy',
        title: '多局复盘 GTO 执行吻合度高',
        evidence: `累计 ${totalReviewedDecisions} 次复盘节点 · 精准度 ${reviewAccuracyPct}%`,
        detail: '在多局真实底池中持续贴合数学期望最优线，很少出现冲动偏离。',
      });
    } else if (reviewAccuracyPct <= 55) {
      weaknesses.push({
        id: 'weak-review-accuracy',
        title: '关键节点决策偏差偏多',
        evidence: `累计 ${totalReviewedDecisions} 次复盘节点 · 失误 ${s.reviewMistakes} 次（精准度 ${reviewAccuracyPct}%）`,
        detail: '多局复盘显示在翻前范围或翻后赔率计算上存在重复漏损，建议每局结束后点开「复盘本局」对照关键节点。',
        actionableTip: '优先修正重复出现的关键失误（如负赔率跟注或翻前高频平跟），胜率提升最快。',
      });
    }
  }

  if (exposedPatterns.length > 0 && exposedPatterns[0].count >= 2) {
    const topExposed = exposedPatterns[0];
    badHabits.push({
      id: `bh-exposed-${topExposed.pattern}`,
      title: `易被牌桌读出「${topExposed.label}」套路`,
      evidence: `当局画像模块累计触发 ${topExposed.count} 次识别`,
      detail: topExposed.counterRisk,
      actionableTip: topExposed.adaptationTip,
    });
  }

  return {
    handsPlayed: hands,
    maturity,
    maturityLabel,
    archetype,
    metrics,
    radarAxes,
    reviewAccuracyPct,
    totalReviewedDecisions,
    exposedPatterns,
    recentSnapshots: s.recentSnapshots,
    strengths: strengths.slice(0, 4),
    weaknesses: weaknesses.slice(0, 4),
    goodHabits: goodHabits.slice(0, 4),
    badHabits: badHabits.slice(0, 4),
  };
}
