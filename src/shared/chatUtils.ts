import type { ChatMessage } from './types';

export const MAX_CHAT_LENGTH = 60;
export const MAX_CHAT_HISTORY = 80;
export const CHAT_BUBBLE_TTL_MS = 4500;
export const CHAT_WHISPER_TTL_MS = 10000;

export const QUICK_CHAT_ITEMS = [
  'Nice hand 👏',
  'Well played',
  'Let me think 🤔',
  'I like this hand 😎',
  'Interesting',
  'Cheers 🥂',
] as const;

export interface QuickInteractionItem {
  id: string;
  emoji: string;
  label: string;
  text: string;
}

export const QUICK_INTERACTION_ITEMS: QuickInteractionItem[] = [
  { id: 'nice', emoji: '👏', label: 'Nice Hand', text: 'Nice hand 👏' },
  { id: 'salute', emoji: '🫡', label: 'Well Played', text: 'Well played' },
  { id: 'think', emoji: '🤔', label: 'Thinking', text: 'Let me think 🤔' },
  { id: 'steady', emoji: '😎', label: 'Feeling Good', text: 'I like this hand 😎' },
  { id: 'interesting', emoji: '🤨', label: 'Interesting', text: 'Interesting hand' },
  { id: 'river', emoji: '🃏', label: 'See You at the River', text: 'See you at the river' },
  { id: 'cheers', emoji: '🥂', label: 'Cheers', text: 'Cheers 🥂' },
];

export interface QuickPhraseGroup {
  id: string;
  label: string;
  phrases: string[];
}

export const QUICK_PHRASE_GROUPS: QuickPhraseGroup[] = [
  {
    id: 'courtesy',
    label: 'Table Etiquette',
    phrases: ['Nice hand 👏', 'Well played', 'Cheers 🥂', 'Good luck 🍀'],
  },
  {
    id: 'mindgame',
    label: 'Mind Games',
    phrases: ['Let me think 🤔', 'Interesting hand', 'See you at the river', 'Are you bluffing? 🤨'],
  },
  {
    id: 'highlight',
    label: 'Big Moments',
    phrases: ['I like this hand 😎', 'All-in, let’s see it 🔥', 'Nice bluff 🦈', 'So close 😅'],
  },
];

export const NUDGE_PHRASES = [
  'Tapped the table to get your attention',
  'It is your turn to act',
  'The table is waiting for your decision',
  'Please check your cards and act',
] as const;

export interface EmojiCategory {
  id: 'table' | 'mood' | 'gesture' | 'club';
  label: string;
  icon: string;
  emojis: readonly string[];
}

export const EMOJI_CATEGORIES: readonly EmojiCategory[] = [
  {
    id: 'table',
    label: 'Table',
    icon: '🃏',
    emojis: [
      '👏', '🔥', '😎', '🤣', '🤯', '🫡', '🍀', '💎',
      '👑', '🃏', '♠️', '♥️', '♦️', '♣️', '💰', '🥂',
    ],
  },
  {
    id: 'mood',
    label: 'Emotions',
    icon: '😏',
    emojis: [
      '😏', '😈', '🥶', '🥵', '😱', '🤔', '🤨', '🫣',
      '😮‍💨', '😭', '😤', '🥳', '🤩', '😇', '🫠', '🤡',
      '💀', '🤫', '😬', '🧐', '😅', '😂', '😍', '🥺',
    ],
  },
  {
    id: 'gesture',
    label: 'Gestures',
    icon: '🙌',
    emojis: [
      '👍', '👎', '🙌', '🙏', '🤝', '👌', '✌️', '🤞',
      '🤙', '💪', '🫶', '🫰', '👋', '👀', '🧠', '⚡',
    ],
  },
  {
    id: 'club',
    label: 'Atmosphere',
    icon: '🥃',
    emojis: [
      '🏆', '🥇', '🎯', '🎲', '🎰', '💵', '🪙', '🍾',
      '🥃', '☕', '🦈', '🐟', '🐋', '💣', '🚀', '🎉',
    ],
  },
] as const;

export const QUICK_BAR_EMOJIS = ['👏', '🔥', '😎', '😂', '🤔'] as const;

export const CURATED_TABLE_EMOJIS = [
  '👏', '🔥', '😎', '😂', '🤔', '😱', '😅', '🫡',
  '♠️', '👑', '💰', '💎', '🙏', '💀', '👀', '🥂',
] as const;

export const CURATED_QUICK_PHRASES = [
  'Nice hand',
  'Well played',
  'Let me think',
  'Interesting hand',
  'See you at the river',
  'Cheers 🥂',
] as const;

export const CHAT_EMOJIS: readonly string[] = EMOJI_CATEGORIES.flatMap(
  (category) => [...category.emojis]
);

const EMOJI_CHAR_RE = /\p{Extended_Pictographic}/u;
const NON_EMOJI_STRIP_RE = /[\s\u200D\uFE0E\uFE0F]/g;

/**
 * Splits text into visual grapheme clusters when Intl.Segmenter is available,
 * falling back cleanly to Array.from.
 */
function splitGraphemes(text: string): string[] {
  if (typeof Intl !== 'undefined' && 'Segmenter' in Intl) {
    const segmenter = new Intl.Segmenter('zh', { granularity: 'grapheme' });
    return Array.from(segmenter.segment(text), (s) => s.segment);
  }
  return Array.from(text);
}

/**
 * Returns true if the message contains ONLY 1–3 emojis (with optional spaces),
 * allowing seat bubbles and chat logs to render pure reactions cleanly without text boxes.
 */
export function isEmojiOnlyMessage(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed) return false;
  const graphemes = splitGraphemes(trimmed).filter(
    (g) => g.replace(NON_EMOJI_STRIP_RE, '').length > 0
  );
  if (graphemes.length === 0 || graphemes.length > 3) return false;
  return graphemes.every((g) => EMOJI_CHAR_RE.test(g));
}

/**
 * Sanitizes and truncates raw chat text to a single-line bounded message.
 * Returns null if empty after trimming.
 */
export function sanitizeChatText(raw: string): string | null {
  if (typeof raw !== 'string') return null;
  const collapsed = raw.replace(/[\r\n\t]+/g, ' ').replace(/\s{2,}/g, ' ').trim();
  if (!collapsed) return null;
  // Slice by Unicode code points so multi-byte emojis are never split in half
  const chars = Array.from(collapsed);
  return chars.slice(0, MAX_CHAT_LENGTH).join('');
}

/**
 * Idempotently appends a ChatMessage to a bounded ring-buffer history list.
 */
export function appendChatHistory(
  history: ChatMessage[],
  msg: ChatMessage,
  maxItems: number = MAX_CHAT_HISTORY
): ChatMessage[] {
  if (history.some((m) => m.id === msg.id)) {
    return history;
  }
  const next = [...history, msg];
  if (next.length > maxItems) {
    return next.slice(next.length - maxItems);
  }
  return next;
}

/**
 * Returns the latest active (non-expired) chat message per playerId for floating bubbles.
 */
export function getActiveBubbleMap(
  messages: ChatMessage[],
  nowMs: number,
  ttlMs: number = CHAT_BUBBLE_TTL_MS
): Map<string, ChatMessage> {
  const map = new Map<string, ChatMessage>();
  for (const msg of messages) {
    const age = nowMs - msg.createdAt;
    if (age >= -5000 && age < ttlMs) {
      const prev = map.get(msg.playerId);
      if (!prev || msg.createdAt >= prev.createdAt) {
        map.set(msg.playerId, msg);
      }
    }
  }
  return map;
}

export interface ChatBubbleOffset {
  /** Horizontal pixel shift in [-22, +22] to keep rapid/adjacent bubbles organic and non-overlapping */
  offsetX: number;
  /** Subtle playful rotation angle in [-2.4, +2.4] degrees */
  tiltDeg: number;
  /** Slight vertical lift variation in [0, 8] pixels */
  liftY: number;
}

/**
 * Deterministically derives lively horizontal displacement, slight tilt, and vertical lift
 * for a chat/emote bubble based on its message ID and seat index.
 * Deterministic per message ID so re-renders never cause visible jitter while consecutive
 * messages pop in at fresh, non-overlapping offsets.
 */
export function computeChatBubbleOffset(
  messageId: string,
  seatIndex = 0
): ChatBubbleOffset {
  let hash = (2166136261 ^ (seatIndex * 2654435761)) >>> 0;
  for (let i = 0; i < messageId.length; i++) {
    hash ^= messageId.charCodeAt(i);
    hash = Math.imul(hash, 16777619) >>> 0;
  }
  const h1 = (hash & 0xffff) / 0xffff;
  const h2 = ((hash >>> 16) & 0xff) / 0xff;
  const h3 = ((hash >>> 24) & 0xff) / 0xff;

  const offsetX = Math.round((h1 * 2 - 1) * 22);
  const tiltDeg = Number(((h2 * 2 - 1) * 2.4).toFixed(2));
  const liftY = Math.round(h3 * 8);
  return { offsetX, tiltDeg, liftY };
}

