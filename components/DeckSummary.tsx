
import React from 'react';
import { Card, GameOptions } from '../types';

interface TierProps {
  label: string;
  count: number;
  discardedCount: number;
  bgColor: string;
  textColor?: string;
}

const Tier: React.FC<TierProps> = ({ label, count, discardedCount, bgColor, textColor = 'white' }) => {
  const remaining = count - discardedCount;
  
  return (
    <div className="flex items-center h-8 px-2 border-b border-stone-100 last:border-0 hover:bg-stone-50 transition-colors">
      <div 
        className="w-10 h-6 flex items-center justify-center rounded text-xs font-bold shadow-sm"
        style={{ backgroundColor: bgColor, color: textColor }}
      >
        {label}
      </div>
      <div className="flex-grow flex items-center gap-1 ml-3">
        {/* Remaining pips */}
        {Array.from({ length: remaining }).map((_, i) => (
          <div key={`rem-${i}`} className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: bgColor }} title="有効(手札または山札)" />
        ))}
        {/* Discarded pips */}
        {Array.from({ length: discardedCount }).map((_, i) => (
          <div key={`disc-${i}`} className="w-2.5 h-2.5 rounded-full border-2 bg-transparent opacity-30" style={{ borderColor: bgColor }} title="使用済み" />
        ))}
      </div>
      <div className="text-[10px] font-mono text-stone-400 font-medium">
        {remaining}/{count}
      </div>
    </div>
  );
};

export const CardSummaryContent: React.FC<{ discardPile?: Card[], gameOptions?: GameOptions }> = ({ discardPile = [], gameOptions = {includeNightCard: true, includeCaveCard: true} }) => {
  
  const countDiscarded = (displayValue: string) => {
    return discardPile.filter(c => c.display === displayValue).length;
  };
  
  const countDiscardedByType = (type: string) => {
     return discardPile.filter(c => c.type === type).length;
  };

  return (
     <div className="w-full max-w-xs mx-auto font-sans shadow-xl rounded-xl overflow-hidden border border-stone-200 bg-white">
        <div className="bg-stone-800 p-3 text-center">
          <h3 className="text-sm font-bold text-white flex items-center justify-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
            どのカードがのこってる？
          </h3>
          <p className="text-[10px] text-stone-400 mt-1">● のこり(手札か山札) / ○ すでに使った</p>
        </div>

        <div className="p-1">
          <Tier label="20" count={1} discardedCount={countDiscarded('20')} bgColor="#EF4444" />
          <Tier label="15" count={2} discardedCount={countDiscarded('15')} bgColor="#F59E0B" />
          <Tier label="10" count={3} discardedCount={countDiscarded('10')} bgColor="#8B5CF6" />
          <Tier label="5" count={4} discardedCount={countDiscarded('5')} bgColor="#3B82F6" />
          <Tier label="4" count={4} discardedCount={countDiscarded('4')} bgColor="#10B981" />
          <Tier label="3" count={4} discardedCount={countDiscarded('3')} bgColor="#EC4899" />
          <Tier label="2" count={4} discardedCount={countDiscarded('2')} bgColor="#6B7280" />
          <Tier label="1" count={4} discardedCount={countDiscarded('1')} bgColor="#9CA3AF" />
          <Tier label="0" count={3} discardedCount={countDiscarded('0')} bgColor="#D1D5DB" textColor="#4B5563" />
          {gameOptions.includeNightCard && (
            <Tier label="夜" count={1} discardedCount={countDiscarded('夜')} bgColor="#1F2937" />
          )}
          <Tier label="-5" count={2} discardedCount={countDiscarded('-5')} bgColor="#4B5563" />
          <Tier label="-10" count={1} discardedCount={countDiscarded('-10')} bgColor="#111827" />
          
          <div className="mt-2 pt-2 border-t border-stone-100 px-2 pb-2 space-y-1">
             <p className="text-[10px] font-bold text-stone-500 mb-1">とくべつなカード</p>
             <div className="flex flex-wrap gap-2">
                <div className={`text-[10px] px-2 py-0.5 rounded-full border flex items-center gap-1 ${countDiscardedByType('CHIEF') > 0 ? 'bg-stone-50 text-stone-300 border-stone-100' : 'bg-amber-50 text-amber-700 border-amber-200 font-bold'}`}>
                  酋長(x2) {countDiscardedByType('CHIEF') > 0 ? '○' : '●'}
                </div>
                <div className={`text-[10px] px-2 py-0.5 rounded-full border flex items-center gap-1 ${countDiscardedByType('FOX') > 0 ? 'bg-stone-50 text-stone-300 border-stone-100' : 'bg-amber-50 text-amber-700 border-amber-200 font-bold'}`}>
                  狐(Max→0) {countDiscardedByType('FOX') > 0 ? '○' : '●'}
                </div>
                {gameOptions.includeCaveCard && (
                  <div className={`text-[10px] px-2 py-0.5 rounded-full border flex items-center gap-1 ${countDiscardedByType('CAVE') > 0 ? 'bg-stone-50 text-stone-300 border-stone-100' : 'bg-amber-50 text-amber-700 border-amber-200 font-bold'}`}>
                    穴(?) {countDiscardedByType('CAVE') > 0 ? '○' : '●'}
                  </div>
                )}
             </div>
          </div>
        </div>

        <div className="bg-amber-50 p-2 text-center border-t border-amber-100">
          <p className="text-[10px] text-amber-800 leading-tight">
            自分のカードを<b>予想するヒント</b>に使ってね！
          </p>
        </div>
    </div>
  );
};

const DeckSummary: React.FC<{ discardPile: Card[], gameOptions: GameOptions }> = ({ discardPile, gameOptions }) => {
  return <CardSummaryContent discardPile={discardPile} gameOptions={gameOptions} />;
};

export default DeckSummary;
