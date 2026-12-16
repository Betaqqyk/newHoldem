import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import type { Card, Suit } from '../shared/types';
import { PlayingCard } from './PlayingCard';

export type RankingsModalTab = 'rankings' | 'gallery';

interface HandRankingsModalProps {
  open: boolean;
  initialTab?: RankingsModalTab;
  onClose: () => void;
}

const RANKINGS = [
  { rank: '1', name: 'Royal Flush', example: 'A♠ K♠ Q♠ J♠ 10♠', desc: 'A through 10, all in the same suit' },
  { rank: '2', name: 'Straight Flush', example: '9♥ 8♥ 7♥ 6♥ 5♥', desc: 'Five consecutive cards of the same suit' },
  { rank: '3', name: 'Four of a Kind', example: 'K♠ K♥ K♦ K♣ 9♠', desc: 'Four cards of the same rank' },
  { rank: '4', name: 'Full House', example: 'Q♠ Q♥ Q♦ 7♣ 7♠', desc: 'Three of a kind and a pair' },
  { rank: '5', name: 'Flush', example: 'A♦ J♦ 8♦ 6♦ 2♦', desc: 'Five cards of the same suit' },
  { rank: '6', name: 'Straight', example: '10♣ 9♠ 8♥ 7♦ 6♠', desc: 'Five consecutive ranks' },
  { rank: '7', name: 'Three of a Kind', example: '8♠ 8♥ 8♦ A♣ 4♠', desc: 'Three cards of the same rank' },
  { rank: '8', name: 'Two Pair', example: 'J♠ J♦ 5♣ 5♥ A♠', desc: 'Two different pairs' },
  { rank: '9', name: 'One Pair', example: 'A♠ A♥ Q♦ 9♣ 3♠', desc: 'Two cards of the same rank' },
  { rank: '10', name: 'High Card', example: 'A♣ J♠ 9♦ 6♥ 2♣', desc: 'Ranked by the highest individual card' },
];

const SUIT_OPTIONS: Array<{ id: Suit; label: string; symbol: string; isRed: boolean }> = [
  { id: 'spades', label: 'Spades', symbol: '♠', isRed: false },
  { id: 'hearts', label: 'Hearts', symbol: '♥', isRed: true },
  { id: 'diamonds', label: 'Diamonds', symbol: '♦', isRed: true },
  { id: 'clubs', label: 'Clubs', symbol: '♣', isRed: false },
];

export function HandRankingsModal({
  open,
  initialTab = 'rankings',
  onClose,
}: HandRankingsModalProps) {
  const [tab, setTab] = useState<RankingsModalTab>(initialTab);
  const [courtSuit, setCourtSuit] = useState<Suit>('spades');

  useEffect(() => {
    if (open) {
      setTab(initialTab);
    }
  }, [open, initialTab]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const showcaseCards: Array<{ key: string; title: string; subtitle: string; card: Card }> = [
    {
      key: `J_${courtSuit}`,
      title: 'J · Knight',
      subtitle: 'Feathered cap and halberd',
      card: { rank: 11, suit: courtSuit },
    },
    {
      key: `Q_${courtSuit}`,
      title: 'Q · Queen',
      subtitle: 'Jeweled crown and rose',
      card: { rank: 12, suit: courtSuit },
    },
    {
      key: `K_${courtSuit}`,
      title: 'K · King',
      subtitle: 'Arched crown and sword',
      card: { rank: 13, suit: courtSuit },
    },
    {
      key: 'joker_little',
      title: 'Small Joker · Silver Jester',
      subtitle: 'Monochrome woodcut-style three-bell cap',
      card: { rank: 14, suit: 'spades', joker: 'little' },
    },
    {
      key: 'joker_big',
      title: 'Big Joker · Royal Jester',
      subtitle: 'Full-color red and gold five-bell costume',
      card: { rank: 14, suit: 'hearts', joker: 'big' },
    },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/78 p-4 backdrop-blur-[3px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="rankings-title"
      onClick={onClose}
    >
      <div
        className="flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-xl border border-white/[0.11] bg-[#0C0F11] shadow-[0_28px_72px_rgba(0,0,0,0.85)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 px-6 pt-5 pb-3">
          <h2 id="rankings-title" className="font-display text-lg font-medium tracking-wide text-[#F4EFE4]">
            {tab === 'rankings' ? 'Poker Hand Rankings' : 'Court Cards and Jokers Gallery'}
          </h2>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close hand rankings"
            className="flex h-8 w-8 items-center justify-center rounded-full text-[#8B9691] hover:bg-white/[0.07] hover:text-white transition-colors"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex items-center gap-6 border-b border-white/[0.08] px-6 text-xs">
          <button
            type="button"
            data-testid="tab-rankings"
            onClick={() => setTab('rankings')}
            className={`relative pb-2.5 font-medium transition-colors ${
              tab === 'rankings'
                ? 'text-[#F0DFB3]'
                : 'text-[#87928C] hover:text-[#D5DDD8]'
            }`}
          >
            Hand Rankings
            {tab === 'rankings' && (
              <span className="absolute inset-x-0 bottom-0 h-[2px] bg-[#D4A853]" />
            )}
          </button>
          <button
            type="button"
            data-testid="tab-card-gallery"
            onClick={() => setTab('gallery')}
            className={`relative pb-2.5 font-medium transition-colors ${
              tab === 'gallery'
                ? 'text-[#F0DFB3]'
                : 'text-[#87928C] hover:text-[#D5DDD8]'
            }`}
          >
            Card Gallery
            {tab === 'gallery' && (
              <span className="absolute inset-x-0 bottom-0 h-[2px] bg-[#D4A853]" />
            )}
          </button>
        </div>

        {tab === 'rankings' ? (
          <div className="overflow-y-auto px-6 py-4 divide-y divide-white/5">
            {RANKINGS.map((item) => (
              <div key={item.rank} className="flex items-center justify-between gap-4 py-2.5">
                <div className="flex items-center gap-3">
                  <span className="font-mono-num w-5 text-xs font-semibold text-[#87948F]">
                    {item.rank}.
                  </span>
                  <div>
                    <div className="text-sm font-semibold text-[#F4F3EE]">{item.name}</div>
                    <div className="text-xs text-[#94A39D]">{item.desc}</div>
                  </div>
                </div>
                <div className="font-mono-num text-xs font-medium text-[#E7D3A3] whitespace-nowrap">
                  {item.example}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="overflow-y-auto px-5 sm:px-6 py-5 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-[#9AA6A1]">
                Symmetrical double-ended court cards and traditional joker illustrations. Note: standard Texas Hold’em uses only 52 regular cards and does not include jokers.
              </p>

              <div className="flex items-center gap-1 rounded-md border border-white/10 bg-[#080A0B] p-1">
                {SUIT_OPTIONS.map((opt) => {
                  const active = courtSuit === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setCourtSuit(opt.id)}
                      className={`inline-flex items-center gap-1 rounded px-2.5 py-1 text-xs font-semibold transition-colors ${
                        active
                          ? 'bg-[#D4A853]/20 text-[#F5E4B8] border border-[#D4A853]/50'
                          : 'text-[#8F9A95] hover:text-white border border-transparent'
                      }`}
                    >
                      <span className={opt.isRed ? 'text-[#E34D59]' : ''}>{opt.symbol}</span>
                      <span>{opt.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
              {showcaseCards.map((item) => (
                <div
                  key={item.key}
                  className="flex flex-col items-center rounded-md border border-white/[0.08] bg-[#090B0C] p-3.5 text-center"
                >
                  <PlayingCard card={item.card} size="xl" animate={false} />
                  <div className="mt-3 text-xs font-semibold text-[#F4F3EE]">{item.title}</div>
                  <div className="mt-0.5 text-[11px] text-[#8E9893]">{item.subtitle}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
