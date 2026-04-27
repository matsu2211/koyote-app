
import { Card, GameOptions } from '../types';

export const INITIAL_LIVES = 3;

export const createDeck = (options: GameOptions = { includeNightCard: true, includeCaveCard: true }): Card[] => {
  const cards: Omit<Card, 'id'>[] = [
    // 基本カード
    { value: 20, type: 'NUMBER', display: '20' },
    ...Array(2).fill({ value: 15, type: 'NUMBER', display: '15' }),
    ...Array(3).fill({ value: 10, type: 'NUMBER', display: '10' }),
    ...Array(4).fill({ value: 5, type: 'NUMBER', display: '5' }),
    ...Array(4).fill({ value: 4, type: 'NUMBER', display: '4' }),
    ...Array(4).fill({ value: 3, type: 'NUMBER', display: '3' }),
    ...Array(4).fill({ value: 2, type: 'NUMBER', display: '2' }),
    ...Array(4).fill({ value: 1, type: 'NUMBER', display: '1' }),
    ...Array(3).fill({ value: 0, type: 'NUMBER', display: '0' }), // おばけカード
    ...Array(2).fill({ value: -5, type: 'NUMBER', display: '-5' }), // 兵隊カード
    { value: -10, type: 'NUMBER', display: '-10' }, // 兵隊カード

    // 特殊カード
    { value: 0, type: 'CHIEF', display: '酋長 (x2)' },
    { value: 0, type: 'FOX', display: 'キツネ (MAX→0)' },
  ];

  if (options.includeNightCard) {
    cards.push({ value: 0, type: 'NIGHT', display: '夜' });
  }
  if (options.includeCaveCard) {
    cards.push({ value: 0, type: 'CAVE', display: 'ほらあな (?)' });
  }

  // Assign unique IDs to each card for React keys and tracking
  return cards.map((c, i) => ({...c, id: `${c.type}-${c.value}-${i}` }));
};

export const shuffleDeck = (deck: Card[]): Card[] => {
    const shuffled = [...deck];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
};

export const calculateTotal = (cardsInPlay: Card[]): number => {
    const hasChief = cardsInPlay.some(c => c.type === 'CHIEF');
    const hasFox = cardsInPlay.some(c => c.type === 'FOX');

    const numericCards = cardsInPlay.filter(c => c.type === 'NUMBER');
    let cardValues = numericCards.map(c => c.value);

    // 1. Apply Chief's effect: doubles all basic numeric card values
    if (hasChief) {
        cardValues = cardValues.map(v => v * 2);
    }
    
    // 2. Apply Fox's effect: nullifies the single highest value card
    if (hasFox && cardValues.length > 0) {
        const maxValue = Math.max(...cardValues);
        const maxIndex = cardValues.indexOf(maxValue);
        if (maxIndex > -1) {
            cardValues[maxIndex] = 0;
        }
    }
    
    // 3. Sum the final values
    return cardValues.reduce((sum, value) => sum + value, 0);
};
