import React, { useState, useEffect } from 'react';
import { Player, GameState, Card } from '../types';
import PlayerCard from './PlayerCard';
import DeckSummary from './DeckSummary';
import SpecialCardsGuide from './SpecialCardsGuide';
import Tooltip from './Tooltip';
import GmManualModal from './GmManualModal';
import { useGameLogic } from '../hooks/useGameLogic';

interface GameBoardProps {
  state: ReturnType<typeof useGameLogic>['state'];
  actions: ReturnType<typeof useGameLogic>['actions'];
}

const GmModeToggle: React.FC<{isGmMode: boolean, onToggle: () => void}> = ({ isGmMode, onToggle }) => (
  <Tooltip text={isGmMode ? "GMモード解除" : "GMモード切替"} position="bottom">
    <button
      onClick={onToggle}
      className={`p-2 rounded-full transition-colors duration-200 ${isGmMode ? 'bg-purple-600 text-white' : 'bg-stone-200 text-stone-600 hover:bg-stone-300'}`}
      aria-label="Toggle Game Master Mode"
    >
      {isGmMode ? (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l18 18" />
        </svg>
      ) : (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.522 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.478 0-8.268-2.943-9.542-7z" />
        </svg>
      )}
    </button>
  </Tooltip>
);

const RulesButton: React.FC = () => (
  <Tooltip text="遊び方を見る" position="bottom">
    <a
        href="#rules"
        target="_blank"
        rel="noopener noreferrer"
        className="p-2 rounded-full transition-colors duration-200 bg-stone-200 text-stone-600 hover:bg-stone-300"
        aria-label="Show how to play in a new tab"
    >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
           <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
    </a>
  </Tooltip>
);

const ResetButton: React.FC<{ onClick: () => void }> = ({ onClick }) => (
  <Tooltip text="ゲーム設定に戻る" position="bottom">
    <button
        onClick={onClick}
        className="p-2 rounded-full transition-colors duration-200 bg-stone-200 text-stone-600 hover:bg-stone-300"
        aria-label="Return to setup and reset game"
    >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M11 15l-3-3m0 0l3-3m-3 3h8M3 12a9 9 0 1118 0 9 9 0 01-18 0z" />
        </svg>
    </button>
  </Tooltip>
);

const GmManualButton: React.FC<{ onClick: () => void }> = ({ onClick }) => (
  <Tooltip text="GMゲーム進行マニュアル" position="bottom">
    <button
        onClick={onClick}
        className="p-2 rounded-full transition-colors duration-200 bg-orange-100 text-orange-700 hover:bg-orange-200 border-2 border-orange-300"
        aria-label="Show GM manual"
    >
       <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
    </button>
  </Tooltip>
);

const RoundResult: React.FC<{
    roundLoser: Player | null;
    actualTotal: number | null;
    currentDeclaration: number;
    caveCard: Card | null;
    onNextRound: () => void;
}> = ({ roundLoser, actualTotal, currentDeclaration, caveCard, onNextRound }) => {
    const isOver = currentDeclaration > (actualTotal ?? 0);

    return (
        <div className="mt-6 p-6 bg-amber-100 border-2 border-amber-300 rounded-lg shadow-lg text-center animate-fade-in">
            <h2 className="text-2xl font-bold text-stone-800">ラウンド終了！</h2>
            
            {caveCard && (
              <div className="my-3 p-2 bg-purple-100 border border-purple-300 rounded-md">
                <p className="text-purple-800">
                  「ほらあな」の効果で山札から <span className="font-bold text-lg">{caveCard.display}</span> が引かれました！
                </p>
              </div>
            )}
            
            <div className="my-4">
                <p className="text-lg">宣言: <span className="font-bold text-blue-600 text-2xl">{currentDeclaration}</span></p>
                <p className="text-lg">実際の合計: <span className="font-bold text-red-600 text-2xl">{actualTotal}</span></p>
            </div>
            <p className={`text-xl font-bold p-2 rounded-md ${isOver ? 'bg-green-200 text-green-800' : 'bg-red-200 text-red-800'}`}>
                {isOver ? "宣言は合計を超えていました！" : "宣言は合計を超えていませんでした！"}
            </p>
            <p className="text-xl font-bold text-stone-800 mt-4">
                <span className="text-red-600">{roundLoser?.name}</span> はライフを1つ失いました！
            </p>
            <button
                onClick={onNextRound}
                className="mt-6 px-8 py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition shadow-md"
            >
                次のラウンドへ
            </button>
            <style>{`
                @keyframes fade-in {
                    from { opacity: 0; transform: scale(0.95); }
                    to { opacity: 1; transform: scale(1); }
                }
                .animate-fade-in { animation: fade-in 0.3s ease-out; }
            `}</style>
        </div>
    );
};


const GameBoard: React.FC<GameBoardProps> = ({ state, actions }) => {
  const { players, currentPlayer, previousPlayer, currentDeclaration, gameState, isGmMode, discardPile, gameOptions } = state;
  const { makeDeclaration, callCoyote, nextRound, toggleGmMode, returnToSetup } = actions;
  const [declaration, setDeclaration] = useState('');
  const [isGmManualOpen, setIsGmManualOpen] = useState(false);
  
  const showCardsOnRoundEnd = gameState === GameState.RoundOver || gameState === GameState.GameOver;
  
   useEffect(() => {
    if (gameState === GameState.Playing) {
      setDeclaration((currentDeclaration + 1).toString());
    }
  }, [currentDeclaration, gameState, currentPlayer]);

  const handleDeclare = (e: React.FormEvent) => {
    e.preventDefault();
    const value = parseInt(declaration, 10);
    if (!isNaN(value) && value > currentDeclaration) {
        makeDeclaration(value);
    }
  };

  const handleCopyOthers = (targetId: string) => {
    const textToCopy = players
        .filter(p => p.isActive && p.id !== targetId && p.card)
        .map(p => `${p.name}: ${p.card!.display}`)
        .join('\n');
    if (textToCopy) {
        navigator.clipboard.writeText(textToCopy);
    }
  };

  return (
    <>
      <GmManualModal isOpen={isGmManualOpen} onClose={() => setIsGmManualOpen(false)} />
      <div className="w-full flex justify-end items-center space-x-2 mb-4">
          <GmManualButton onClick={() => setIsGmManualOpen(true)} />
          <ResetButton onClick={returnToSetup} />
          <RulesButton />
          <GmModeToggle isGmMode={isGmMode} onToggle={toggleGmMode} />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 w-full">
        <aside className="hidden md:block md:col-span-1 lg:col-span-1">
          <h3 className="text-lg font-bold text-stone-700 mb-2 text-center">現在の山札一覧</h3>
          <DeckSummary discardPile={discardPile} gameOptions={gameOptions} />
        </aside>
        <div className="md:col-span-2 lg:col-span-3">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 mb-6">
              {players.map((player) => {
                  const shouldReveal = (showCardsOnRoundEnd || isGmMode) && player.isActive;
                  const isGmReveal = isGmMode && !showCardsOnRoundEnd;
                  return (
                  <PlayerCard 
                      key={player.id} 
                      player={player} 
                      isCurrent={player.id === currentPlayer?.id && gameState === GameState.Playing}
                      revealedCard={shouldReveal ? player.card : null}
                      isGmReveal={isGmReveal}
                      gameState={gameState}
                      onCopyOthers={() => handleCopyOthers(player.id)}
                  />
                  )
              })}
          </div>
          
          <div className="text-center">
              {gameState !== GameState.RoundOver && (
                  <>
                      <h3 className="text-lg text-stone-600">前の宣言 ({<span className="font-bold">{previousPlayer?.name ?? 'なし'}</span>})</h3>
                      <p className="text-7xl font-bold text-orange-600 my-2">{currentDeclaration}</p>
                  </>
              )}
          </div>
          
          {gameState === GameState.Playing && (
            <div className="mt-6 p-4 bg-white/70 rounded-lg shadow-inner flex flex-col items-center">
              <h2 className="text-2xl font-semibold text-stone-800 mb-4">
                  <span className="text-blue-600">{currentPlayer?.name}</span>さんの番です
              </h2>
              <form onSubmit={handleDeclare} className="flex flex-wrap items-center justify-center gap-4">
                  <input
                      type="number"
                      value={declaration}
                      onChange={(e) => setDeclaration(e.target.value)}
                      min={currentDeclaration + 1}
                      className="w-32 text-center p-3 border-2 border-orange-300 rounded-lg text-xl font-bold focus:outline-none focus:ring-2 focus:ring-orange-500"
                      autoFocus
                  />
                  <button type="submit" className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition">
                      宣言する
                  </button>
                  <button
                      type="button"
                      onClick={callCoyote}
                      disabled={currentDeclaration === 0}
                      className="px-6 py-3 bg-red-600 text-white font-bold rounded-lg hover:bg-red-700 transition disabled:bg-gray-400"
                  >
                      コヨーテ！
                  </button>
              </form>
              <p className="mt-2 text-sm font-bold text-red-600">※予想できる数は、1以上の整数です。</p>
            </div>
          )}
          {gameState === GameState.RoundOver && <RoundResult 
            roundLoser={state.roundLoser}
            actualTotal={state.actualTotal}
            currentDeclaration={state.currentDeclaration}
            caveCard={state.caveCard}
            onNextRound={nextRound} 
          />}
          
          <div className="mt-8 pt-6 border-t-2 border-amber-200">
             <h3 className="text-2xl font-bold text-orange-700 mb-4 text-center">特殊カードの効果</h3>
             <SpecialCardsGuide gameOptions={gameOptions} />
          </div>
        </div>
      </div>
    </>
  );
};

export default GameBoard;