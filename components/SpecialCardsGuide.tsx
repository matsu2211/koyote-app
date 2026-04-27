import React from 'react';
import { GameOptions } from '../types';

const allSpecialCards = [
    {
        name: "おばけ (0)",
        effect: "数字の『0』と同じだよ。",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 11c0 3.517-1.009 6.789-2.756 9.356-1.747-2.567-2.756-5.839-2.756-9.356s1.009-6.789 2.756-9.356C10.991 4.211 12 7.483 12 11z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 11c0 3.517 1.009 6.789 2.756 9.356 1.747-2.567 2.756-5.839 2.756-9.356S18.991 4.211 17.244 1.644C15.497 4.211 14.487 7.483 14.487 11h-2.474z" />
            </svg>
        ),
        type: "NUMBER_ZERO",
    },
    {
        name: "兵隊 (-5, -10)",
        effect: "合計から、その数字分だけマイナスされるよ。",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z" />
            </svg>
        ),
        type: "NUMBER_NEGATIVE",
    },
    {
        name: "キツネ (MAX→0)",
        effect: "みんなの手札の中で、一番大きい数字が『0』になっちゃう！",
        icon: (
             <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 17h8m0 0V9m0 8l-8-8m0 8h.01M5 12a2 2 0 104 0 2 2 0 00-4 0z" />
            </svg>
        ),
        type: "FOX",
    },
    {
        name: "酋長 (x2)",
        effect: "全員のカードをぜんぶ足して、2倍にした数になるよ！",
        icon: <span className="text-3xl font-black">×2</span>,
        type: "CHIEF",
    },
    {
        name: "夜 (黄色0)",
        effect: "このラウンドで使ったカードを、ぜんぶ山札にもどすよ！",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
            </svg>
        ),
        type: "NIGHT",
    },
    {
        name: "ほらあな (?)",
        effect: "山札から1枚引いて、その数字も合計として数えるよ！",
        icon: <span className="text-3xl font-black">?</span>,
        type: "CAVE",
    },
];

const SpecialCardsGuide: React.FC<{ gameOptions: GameOptions }> = ({ gameOptions }) => {
    
    const visibleCards = allSpecialCards.filter(card => {
        if (card.type === 'NIGHT') return gameOptions.includeNightCard;
        if (card.type === 'CAVE') return gameOptions.includeCaveCard;
        return true;
    });

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {visibleCards.map(card => (
                <div key={card.name} className="bg-white/70 rounded-lg p-4 flex items-center space-x-4 shadow transition hover:shadow-lg hover:scale-105">
                    <div className="flex-shrink-0 w-12 h-12 bg-amber-200 rounded-full flex items-center justify-center text-orange-600">
                        {card.icon}
                    </div>
                    <div>
                        <h4 className="font-bold text-stone-800">{card.name}</h4>
                        <p className="text-sm text-stone-600">{card.effect}</p>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default SpecialCardsGuide;