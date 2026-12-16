import type { Card, HandCategory } from './types';

export type AchievementTier = 'bronze' | 'silver' | 'gold' | 'obsidian';
export type AchievementCategory = 'glory' | 'fun' | 'tactics';

export type AchievementId =
  | 'first_blood'
  | 'streak_3'
  | 'streak_5'
  | 'allin_winner'
  | 'allin_jackpot'
  | 'mega_pot'
  | 'bluff_king'
  | 'trips_master'
  | 'flush_full'
  | 'royal_legend'
  | 'chip_doubler'
  | 'club_tycoon'
  // New fun, quirky & tactical achievements
  | 'seven_two_legend'
  | 'chip_whale'
  | 'high_card_hero'
  | 'short_stack_ninja'
  | 'pocket_rockets'
  | 'aces_cracked'
  | 'bad_beat_survivor'
  | 'blind_guardian'
  | 'iron_regular'
  | 'preflop_bandit'
  | 'split_peace'
  | 'tuition_paid'
  // Showdown mastery & iconic starting-hand achievements
  | 'showdown_streak_3'
  | 'doyle_brunson'
  | 'big_slick_win'
  | 'cowboys_win'
  | 'snowmen_win'
  | 'suited_connector_art';

export interface AchievementDef {
  id: AchievementId;
  name: string;
  description: string;
  tier: AchievementTier;
  category: AchievementCategory;
  /** Higher weight appears first in compact medal row beside avatar */
  priority: number;
}

export const ACHIEVEMENT_CATEGORY_LABELS: Record<AchievementCategory, string> = {
  glory: 'Career Highlights',
  fun: 'Table Stories',
  tactics: 'Playing Style',
};

export const ACHIEVEMENTS: AchievementDef[] = [
  {
    id: 'royal_legend',
    name: 'Hall of Fame',
    description: 'Show down with four of a kind, a straight flush, or a royal flush',
    tier: 'obsidian',
    category: 'glory',
    priority: 130,
  },
  {
    id: 'seven_two_legend',
    name: 'The 7-2 Legend',
    description: 'Win a pot with the worst starting hand in Texas Hold’em: offsuit 7-2',
    tier: 'obsidian',
    category: 'fun',
    priority: 125,
  },
  {
    id: 'doyle_brunson',
    name: 'Legendary 10-2',
    description: 'Win a pot with the legendary 10-2 starting hand made famous by two-time WSOP champion Doyle Brunson',
    tier: 'obsidian',
    category: 'fun',
    priority: 122,
  },
  {
    id: 'mega_pot',
    name: 'Pot Dominator',
    description: 'Win a pot worth at least 60 big blinds in a single hand',
    tier: 'obsidian',
    category: 'glory',
    priority: 118,
  },
  {
    id: 'chip_whale',
    name: 'Deep-Sea Whale',
    description: 'Build your stack to more than four times its starting size',
    tier: 'obsidian',
    category: 'glory',
    priority: 112,
  },
  {
    id: 'streak_5',
    name: 'Five-Hand Streak',
    description: 'Win 5 hands in a row',
    tier: 'gold',
    category: 'glory',
    priority: 105,
  },
  {
    id: 'showdown_streak_3',
    name: 'Showdown Streak',
    description: 'Reach the river and win at showdown in 3 consecutive hands',
    tier: 'gold',
    category: 'tactics',
    priority: 102,
  },
  {
    id: 'allin_jackpot',
    name: 'All-in Jackpot',
    description: 'Win at least 1,000 chips after going all-in',
    tier: 'gold',
    category: 'glory',
    priority: 100,
  },
  {
    id: 'high_card_hero',
    name: 'High-Card Hero',
    description: 'Make it to showdown and win a pot with only a high card',
    tier: 'gold',
    category: 'fun',
    priority: 96,
  },
  {
    id: 'short_stack_ninja',
    name: 'Comeback from the Brink',
    description: 'Win a pot after starting a hand with fewer than 10 big blinds',
    tier: 'gold',
    category: 'tactics',
    priority: 94,
  },
  {
    id: 'pocket_rockets',
    name: 'Pocket Rockets',
    description: 'Win a pot with pocket aces (AA)',
    tier: 'gold',
    category: 'glory',
    priority: 92,
  },
  {
    id: 'club_tycoon',
    name: 'Club Tycoon',
    description: 'Win 10 hands or reach a net profit of 2,000 chips',
    tier: 'gold',
    category: 'glory',
    priority: 90,
  },
  {
    id: 'streak_3',
    name: 'Three-Hand Streak',
    description: 'Win 3 hands in a row',
    tier: 'silver',
    category: 'glory',
    priority: 82,
  },
  {
    id: 'allin_winner',
    name: 'No Turning Back',
    description: 'Go all-in and win the pot',
    tier: 'silver',
    category: 'tactics',
    priority: 78,
  },
  {
    id: 'aces_cracked',
    name: 'Rockets Crashed',
    description: 'Lose at showdown with pocket aces (AA)',
    tier: 'silver',
    category: 'fun',
    priority: 76,
  },
  {
    id: 'bad_beat_survivor',
    name: 'Unluckiest Showdown',
    description: 'Lose at showdown despite showing three of a kind or better',
    tier: 'silver',
    category: 'fun',
    priority: 74,
  },
  {
    id: 'flush_full',
    name: 'Flop Boat Elite',
    description: 'Win at showdown with a straight, flush, or full house',
    tier: 'silver',
    category: 'glory',
    priority: 70,
  },
  {
    id: 'cowboys_win',
    name: 'Cowboys',
    description: 'Win a pot with pocket kings (KK)',
    tier: 'silver',
    category: 'fun',
    priority: 69,
  },
  {
    id: 'big_slick_win',
    name: 'Big Slick',
    description: 'Win a pot with ace-king (AK)',
    tier: 'silver',
    category: 'fun',
    priority: 68,
  },
  {
    id: 'suited_connector_art',
    name: 'Suited Connector Artist',
    description: 'Reach showdown and win with suited connectors, such as 9♠-10♠',
    tier: 'silver',
    category: 'tactics',
    priority: 64,
  },
  {
    id: 'chip_doubler',
    name: 'Double Up',
    description: 'Build your stack to at least twice its starting size',
    tier: 'silver',
    category: 'glory',
    priority: 66,
  },
  {
    id: 'blind_guardian',
    name: 'Big Blind Defender',
    description: 'Defend the big blind and win the pot 3 times',
    tier: 'silver',
    category: 'tactics',
    priority: 62,
  },
  {
    id: 'iron_regular',
    name: 'Club Regular',
    description: 'Play 25 hands',
    tier: 'silver',
    category: 'glory',
    priority: 58,
  },
  {
    id: 'snowmen_win',
    name: 'Snowmen',
    description: 'Win a pot with pocket eights (88)',
    tier: 'bronze',
    category: 'fun',
    priority: 54,
  },
  {
    id: 'trips_master',
    name: 'Trips Hunter',
    description: 'Show down with three of a kind or better',
    tier: 'bronze',
    category: 'glory',
    priority: 52,
  },
  {
    id: 'bluff_king',
    name: 'Table Pressure',
    description: 'Make every opponent fold and win without a showdown 3 times',
    tier: 'bronze',
    category: 'tactics',
    priority: 48,
  },
  {
    id: 'preflop_bandit',
    name: 'Preflop Crusher',
    description: 'Win a pot before the community cards are dealt by making everyone fold',
    tier: 'bronze',
    category: 'tactics',
    priority: 46,
  },
  {
    id: 'split_peace',
    name: 'Split Pot',
    description: 'Tie with an opponent and split the pot',
    tier: 'bronze',
    category: 'fun',
    priority: 44,
  },
  {
    id: 'tuition_paid',
    name: 'Tuition Paid',
    description: 'Lose your entire stack in one hand. Every player has been there.',
    tier: 'bronze',
    category: 'fun',
    priority: 42,
  },
  {
    id: 'first_blood',
    name: 'First Win',
    description: 'Win your first hand of Texas Hold’em',
    tier: 'bronze',
    category: 'glory',
    priority: 40,
  },
];

export const ACHIEVEMENT_MAP = new Map<AchievementId, AchievementDef>(
  ACHIEVEMENTS.map((a) => [a.id, a])
);

export type AchievementDatesMap = Partial<Record<AchievementId, number>>;

export type EquippedAchievementPref = AchievementId | 'none';

export const ACHIEVEMENT_TIER_LABELS: Record<AchievementTier, string> = {
  bronze: 'Bronze',
  silver: 'Silver',
  gold: 'Gold',
  obsidian: 'Obsidian',
};

export function sanitizeEquippedAchievement(raw: unknown): EquippedAchievementPref | undefined {
  if (raw === 'none') return 'none';
  if (typeof raw === 'string' && ACHIEVEMENT_MAP.has(raw as AchievementId)) {
    return raw as AchievementId;
  }
  return undefined;
}

/**
 * Resolves the single signature medal displayed on a player's avatar frame.
 * - Explicit `'none'` hides the avatar medal cleanly.
 * - Explicit unlocked `AchievementId` displays that chosen medal.
 * - Otherwise falls back to the highest-priority unlocked medal (if any).
 */
export function resolveEquippedAchievement(
  preferred: EquippedAchievementPref | null | undefined,
  unlocked: AchievementId[]
): AchievementId | null {
  if (preferred === 'none') return null;
  const sorted = sanitizeAchievementIds(unlocked);
  if (preferred && sorted.includes(preferred)) {
    return preferred;
  }
  return sorted[0] ?? null;
}

export function sanitizeAchievementIds(raw: unknown): AchievementId[] {
  if (!Array.isArray(raw)) return [];
  const seen = new Set<AchievementId>();
  for (const item of raw) {
    if (typeof item === 'string' && ACHIEVEMENT_MAP.has(item as AchievementId)) {
      seen.add(item as AchievementId);
    }
  }
  return Array.from(seen).sort(
    (a, b) =>
      (ACHIEVEMENT_MAP.get(b)?.priority ?? 0) -
      (ACHIEVEMENT_MAP.get(a)?.priority ?? 0)
  );
}

export function sanitizeAchievementDates(raw: unknown): AchievementDatesMap {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};
  const result: AchievementDatesMap = {};
  for (const [key, val] of Object.entries(raw as Record<string, unknown>)) {
    if (
      ACHIEVEMENT_MAP.has(key as AchievementId) &&
      typeof val === 'number' &&
      Number.isFinite(val) &&
      val > 0
    ) {
      result[key as AchievementId] = Math.floor(val);
    }
  }
  return result;
}

export function mergeAchievementDates(
  existingDates: AchievementDatesMap | undefined,
  unlockedIds: AchievementId[],
  newlyUnlocked: AchievementId[],
  nowMs: number = Date.now()
): AchievementDatesMap {
  const next: AchievementDatesMap = sanitizeAchievementDates(existingDates);
  for (const id of newlyUnlocked) {
    if (!next[id]) {
      next[id] = nowMs;
    }
  }
  for (const id of unlockedIds) {
    if (!next[id]) {
      next[id] = nowMs;
    }
  }
  return next;
}

export function formatAchievementDate(timestamp?: number): string {
  if (typeof timestamp !== 'number' || !Number.isFinite(timestamp) || timestamp <= 0) {
    return 'Early Unlock';
  }
  const d = new Date(timestamp);
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

export function formatAchievementDateTime(timestamp?: number): string {
  if (typeof timestamp !== 'number' || !Number.isFinite(timestamp) || timestamp <= 0) {
    return 'Early Club Record';
  }
  const d = new Date(timestamp);
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  const hh = String(d.getHours()).padStart(2, '0');
  const min = String(d.getMinutes()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd} ${hh}:${min}`;
}

export interface PlayerAchievementStats {
  handsPlayed: number;
  handsWon: number;
  currentWinStreak: number;
  maxWinStreak: number;
  allInWins: number;
  maxAllInPotWon: number;
  maxPotWon: number;
  foldWins: number;
  bestHandCategory: HandCategory;
  doubledChips: boolean;
  netChips: number;
  // Extended fun & tactical milestones (optional for backward compatibility with persisted JSON)
  quadrupledChips?: boolean;
  sevenTwoWins?: number;
  pocketAcesWins?: number;
  acesCrackedCount?: number;
  highCardShowdownWins?: number;
  shortStackWins?: number;
  splitPots?: number;
  bigBlindWins?: number;
  preflopFoldWins?: number;
  badBeatLosses?: number;
  bustCount?: number;
  currentShowdownWinStreak?: number;
  maxShowdownWinStreak?: number;
  doyleBrunsonWins?: number;
  bigSlickWins?: number;
  cowboysWins?: number;
  snowmenWins?: number;
  suitedConnectorShowdownWins?: number;
}

export function createEmptyAchievementStats(): PlayerAchievementStats {
  return {
    handsPlayed: 0,
    handsWon: 0,
    currentWinStreak: 0,
    maxWinStreak: 0,
    allInWins: 0,
    maxAllInPotWon: 0,
    maxPotWon: 0,
    foldWins: 0,
    bestHandCategory: 0,
    doubledChips: false,
    netChips: 0,
    quadrupledChips: false,
    sevenTwoWins: 0,
    pocketAcesWins: 0,
    acesCrackedCount: 0,
    highCardShowdownWins: 0,
    shortStackWins: 0,
    splitPots: 0,
    bigBlindWins: 0,
    preflopFoldWins: 0,
    badBeatLosses: 0,
    bustCount: 0,
    currentShowdownWinStreak: 0,
    maxShowdownWinStreak: 0,
    doyleBrunsonWins: 0,
    bigSlickWins: 0,
    cowboysWins: 0,
    snowmenWins: 0,
    suitedConnectorShowdownWins: 0,
  };
}

export interface HandAchievementInput {
  won: boolean;
  potWon: number;
  netChips: number;
  wasAllIn: boolean;
  wonByFold: boolean;
  handCategory?: HandCategory | null;
  currentChips: number;
  startingChips: number;
  bigBlind: number;
  holeCards?: Card[];
  communityCardsCount?: number;
  wasSplitPot?: boolean;
  isBigBlind?: boolean;
  startingHandChips?: number;
  reachedShowdown?: boolean;
}

function isSevenTwoOffsuit(cards?: Card[]): boolean {
  if (!cards || cards.length !== 2) return false;
  const ranks = [cards[0].rank, cards[1].rank].sort((a, b) => a - b);
  return ranks[0] === 2 && ranks[1] === 7 && cards[0].suit !== cards[1].suit;
}

function isPocketAces(cards?: Card[]): boolean {
  if (!cards || cards.length !== 2) return false;
  return cards[0].rank === 14 && cards[1].rank === 14;
}

function isPocketKings(cards?: Card[]): boolean {
  if (!cards || cards.length !== 2) return false;
  return cards[0].rank === 13 && cards[1].rank === 13;
}

function isPocketEights(cards?: Card[]): boolean {
  if (!cards || cards.length !== 2) return false;
  return cards[0].rank === 8 && cards[1].rank === 8;
}

function isBigSlick(cards?: Card[]): boolean {
  if (!cards || cards.length !== 2) return false;
  const ranks = [cards[0].rank, cards[1].rank].sort((a, b) => a - b);
  return ranks[0] === 13 && ranks[1] === 14;
}

function isDoyleBrunson(cards?: Card[]): boolean {
  if (!cards || cards.length !== 2) return false;
  const ranks = [cards[0].rank, cards[1].rank].sort((a, b) => a - b);
  return ranks[0] === 2 && ranks[1] === 10;
}

function isSuitedConnector(cards?: Card[]): boolean {
  if (!cards || cards.length !== 2) return false;
  if (cards[0].suit !== cards[1].suit) return false;
  const diff = Math.abs(cards[0].rank - cards[1].rank);
  if (diff === 1) return true;
  // Wheel connector A-2 suited
  const ranks = [cards[0].rank, cards[1].rank].sort((a, b) => a - b);
  return ranks[0] === 2 && ranks[1] === 14;
}

export function evaluateAchievementsFromStats(
  stats: PlayerAchievementStats,
  bigBlind: number = 20
): AchievementId[] {
  const unlocked: AchievementId[] = [];
  const safeBB = Math.max(1, bigBlind);

  if (stats.handsWon >= 1) unlocked.push('first_blood');
  if (stats.maxWinStreak >= 3) unlocked.push('streak_3');
  if (stats.maxWinStreak >= 5) unlocked.push('streak_5');
  if (stats.allInWins >= 1) unlocked.push('allin_winner');
  if (stats.maxAllInPotWon >= 1000) unlocked.push('allin_jackpot');
  if (stats.maxPotWon >= safeBB * 60) unlocked.push('mega_pot');
  if (stats.foldWins >= 3) unlocked.push('bluff_king');
  if (stats.bestHandCategory >= 3) unlocked.push('trips_master');
  if (stats.bestHandCategory >= 4) unlocked.push('flush_full');
  if (stats.bestHandCategory >= 7) unlocked.push('royal_legend');
  if (stats.doubledChips) unlocked.push('chip_doubler');
  if (stats.handsWon >= 10 || stats.netChips >= 2000) unlocked.push('club_tycoon');

  // Extended fun & tactical achievements
  if (stats.quadrupledChips) unlocked.push('chip_whale');
  if ((stats.sevenTwoWins ?? 0) >= 1) unlocked.push('seven_two_legend');
  if ((stats.pocketAcesWins ?? 0) >= 1) unlocked.push('pocket_rockets');
  if ((stats.acesCrackedCount ?? 0) >= 1) unlocked.push('aces_cracked');
  if ((stats.highCardShowdownWins ?? 0) >= 1) unlocked.push('high_card_hero');
  if ((stats.shortStackWins ?? 0) >= 1) unlocked.push('short_stack_ninja');
  if ((stats.splitPots ?? 0) >= 1) unlocked.push('split_peace');
  if ((stats.bigBlindWins ?? 0) >= 3) unlocked.push('blind_guardian');
  if ((stats.preflopFoldWins ?? 0) >= 1) unlocked.push('preflop_bandit');
  if ((stats.badBeatLosses ?? 0) >= 1) unlocked.push('bad_beat_survivor');
  if ((stats.bustCount ?? 0) >= 1) unlocked.push('tuition_paid');
  if (stats.handsPlayed >= 25) unlocked.push('iron_regular');

  // Showdown mastery & iconic starting-hand achievements
  if ((stats.maxShowdownWinStreak ?? 0) >= 3) unlocked.push('showdown_streak_3');
  if ((stats.doyleBrunsonWins ?? 0) >= 1) unlocked.push('doyle_brunson');
  if ((stats.bigSlickWins ?? 0) >= 1) unlocked.push('big_slick_win');
  if ((stats.cowboysWins ?? 0) >= 1) unlocked.push('cowboys_win');
  if ((stats.snowmenWins ?? 0) >= 1) unlocked.push('snowmen_win');
  if ((stats.suitedConnectorShowdownWins ?? 0) >= 1) unlocked.push('suited_connector_art');

  // Sort by priority descending so the most prestigious medals appear first
  unlocked.sort(
    (a, b) =>
      (ACHIEVEMENT_MAP.get(b)?.priority ?? 0) -
      (ACHIEVEMENT_MAP.get(a)?.priority ?? 0)
  );
  return unlocked;
}

export function applyHandToAchievementStats(
  prevStats: PlayerAchievementStats | undefined,
  prevUnlocked: AchievementId[] | undefined,
  input: HandAchievementInput
): {
  nextStats: PlayerAchievementStats;
  unlocked: AchievementId[];
  newlyUnlocked: AchievementId[];
} {
  const base: PlayerAchievementStats = prevStats
    ? { ...createEmptyAchievementStats(), ...prevStats }
    : createEmptyAchievementStats();

  base.handsPlayed += 1;
  base.netChips += input.netChips;

  const hasPocketAces = isPocketAces(input.holeCards);
  const hasSevenTwoOff = isSevenTwoOffsuit(input.holeCards);
  const isShowdown =
    typeof input.reachedShowdown === 'boolean'
      ? input.reachedShowdown
      : !input.wonByFold && typeof input.handCategory === 'number';

  if (input.won) {
    base.handsWon += 1;
    base.currentWinStreak += 1;
    if (base.currentWinStreak > base.maxWinStreak) {
      base.maxWinStreak = base.currentWinStreak;
    }
    if (isShowdown && !input.wonByFold) {
      base.currentShowdownWinStreak = (base.currentShowdownWinStreak ?? 0) + 1;
      if (base.currentShowdownWinStreak > (base.maxShowdownWinStreak ?? 0)) {
        base.maxShowdownWinStreak = base.currentShowdownWinStreak;
      }
    }
    if (input.potWon > base.maxPotWon) {
      base.maxPotWon = input.potWon;
    }
    if (input.wasAllIn) {
      base.allInWins += 1;
      if (input.potWon > base.maxAllInPotWon) {
        base.maxAllInPotWon = input.potWon;
      }
    }
    if (input.wonByFold) {
      base.foldWins += 1;
      if (input.communityCardsCount === 0) {
        base.preflopFoldWins = (base.preflopFoldWins ?? 0) + 1;
      }
    }
    if (hasSevenTwoOff) {
      base.sevenTwoWins = (base.sevenTwoWins ?? 0) + 1;
    }
    if (hasPocketAces) {
      base.pocketAcesWins = (base.pocketAcesWins ?? 0) + 1;
    }
    if (isDoyleBrunson(input.holeCards)) {
      base.doyleBrunsonWins = (base.doyleBrunsonWins ?? 0) + 1;
    }
    if (isBigSlick(input.holeCards)) {
      base.bigSlickWins = (base.bigSlickWins ?? 0) + 1;
    }
    if (isPocketKings(input.holeCards)) {
      base.cowboysWins = (base.cowboysWins ?? 0) + 1;
    }
    if (isPocketEights(input.holeCards)) {
      base.snowmenWins = (base.snowmenWins ?? 0) + 1;
    }
    if (isShowdown && !input.wonByFold && isSuitedConnector(input.holeCards)) {
      base.suitedConnectorShowdownWins = (base.suitedConnectorShowdownWins ?? 0) + 1;
    }
    if (isShowdown && !input.wonByFold && input.handCategory === 0) {
      base.highCardShowdownWins = (base.highCardShowdownWins ?? 0) + 1;
    }
    if (
      typeof input.startingHandChips === 'number' &&
      input.startingHandChips > 0 &&
      input.startingHandChips < Math.max(1, input.bigBlind) * 10
    ) {
      base.shortStackWins = (base.shortStackWins ?? 0) + 1;
    }
    if (input.wasSplitPot) {
      base.splitPots = (base.splitPots ?? 0) + 1;
    }
    if (input.isBigBlind) {
      base.bigBlindWins = (base.bigBlindWins ?? 0) + 1;
    }
  } else {
    base.currentWinStreak = 0;
    if (isShowdown) {
      base.currentShowdownWinStreak = 0;
    }
    if (isShowdown && hasPocketAces) {
      base.acesCrackedCount = (base.acesCrackedCount ?? 0) + 1;
    }
    if (isShowdown && typeof input.handCategory === 'number' && input.handCategory >= 3) {
      base.badBeatLosses = (base.badBeatLosses ?? 0) + 1;
    }
    if (input.currentChips <= 0) {
      base.bustCount = (base.bustCount ?? 0) + 1;
    }
  }

  if (
    typeof input.handCategory === 'number' &&
    input.handCategory > base.bestHandCategory
  ) {
    base.bestHandCategory = input.handCategory;
  }

  if (input.startingChips > 0 && input.currentChips >= input.startingChips * 2) {
    base.doubledChips = true;
  }
  if (input.startingChips > 0 && input.currentChips >= input.startingChips * 4) {
    base.quadrupledChips = true;
  }

  const prevSet = new Set<AchievementId>(prevUnlocked ?? []);
  const evaluated = evaluateAchievementsFromStats(base, input.bigBlind);
  const mergedSet = new Set<AchievementId>([...prevSet, ...evaluated]);
  const unlocked = Array.from(mergedSet).sort(
    (a, b) =>
      (ACHIEVEMENT_MAP.get(b)?.priority ?? 0) -
      (ACHIEVEMENT_MAP.get(a)?.priority ?? 0)
  );
  const newlyUnlocked = evaluated.filter((id) => !prevSet.has(id));

  return {
    nextStats: base,
    unlocked,
    newlyUnlocked,
  };
}
