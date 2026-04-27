import React, { useState } from 'react';
import { GameSession, GameState } from '../types';
import PlayerCard from './PlayerCard';
import DeckSummary from './DeckSummary';
import SpecialCardsGuide from './SpecialCardsGuide';
import { useGameSync } from '../hooks/useGameSync';
import DeclarationControls from './DeclarationControls';
import Tooltip from './Tooltip';

interface PlayerViewProps {
  gameId: string;
  playerId: string;
}

const RoundResultInfo: React.FC<{
    state: GameSession;
}> = ({ state }) => {
    const { roundLoserId, players, actualTotal, currentDeclaration, caveCard } = state;
    const roundLoser = players.find(p => p.id === roundLoserId);
    if (!roundLoser) return null;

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

const PlayerView: React.FC<PlayerViewProps> = ({ gameId, playerId }) => {
  const { state, actions } = useGameSync(gameId, playerId);

  if (!state) {
    return (
      <div className="text-center">
        <p className="text-stone-700 text-lg">ゲームデータを読み込んでいます...</p>
      </div>
    );
  }

  const { 
    players, 
    currentPlayerId, 
    previousPlayerId, 
    currentDeclaration, 
    gameState, 
    discardPile,
    gameOptions,
  } = state;

  const viewingPlayer = players.find(p => p.id === playerId);
  const currentPlayer = players.find(p => p.id === currentPlayerId);
  const previousPlayer = players.find(p => p.id === previousPlayerId);
  const isMyTurn = currentPlayerId === playerId;

  const handleCopyOthers = (targetId: string) => {
    const textToCopy = players
      .filter(p => p.id !== targetId && p.isActive && p.card)
      .map(p => `${p.name}: ${p.card!.display}`)
      .join('\n');
    if (textToCopy) {
      navigator.clipboard.writeText(textToCopy);
    }
  };


  return (
    <div className="w-full">
        <div className="bg-blue-100 border-l-4 border-blue-500 text-blue-800 p-4 rounded-md mb-6 flex justify-between items-center" role="alert">
            <div>
              <p className="font-bold">{viewingPlayer ? `${viewingPlayer.name}さんの` : ''}プレイヤー専用ビュー</p>
              <p className="text-sm">これは読み取り専用の画面です。ゲームの進行はホストが行います。</p>
            </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 w-full">
            <aside className="hidden md:block md:col-span-1 lg:col-span-1">
              <h3 className="text-lg font-bold text-stone-700 mb-2 text-center">現在の山札一覧</h3>
              <DeckSummary discardPile={discardPile} gameOptions={gameOptions} />
            </aside>
            <div className="md:col-span-2 lg:col-span-3">
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 mb-6">
                  {players.map((player) => {
                      const isViewingPlayer = player.id === playerId;
                      const showCardsOnRoundEnd = gameState === GameState.RoundOver || gameState === GameState.GameOver;
                      
                      const shouldReveal = showCardsOnRoundEnd || (player.isActive && !isViewingPlayer);

                      return (
                        <PlayerCard 
                            key={player.id} 
                            player={player} 
                            isCurrent={player.id === currentPlayerId}
                            revealedCard={shouldReveal ? player.card : null}
                            isOwnCard={isViewingPlayer}
                            gameState={gameState}
                            onCopyOthers={() => handleCopyOthers(player.id)}
                        />
                      )
                  })}
              </div>

              <div className="md:hidden mb-6">
                  <h3 className="text-lg font-bold text-stone-700 mb-2 text-center">現在の山札一覧</h3>
                  <DeckSummary discardPile={discardPile} gameOptions={gameOptions}/>
              </div>

              <div className="text-center">
                  {gameState !== GameState.RoundOver && (
                      <>
                          <h3 className="text-lg text-stone-600">前の宣言 ({<span className="font-bold">{previousPlayer?.name ?? 'なし'}</span>})</h3>
                          <p className="text-7xl font-bold text-orange-600 my-2">{currentDeclaration}</p>
                      </>
                  )}
                  
                  {gameState === GameState.Playing && !isMyTurn && (
                      <h2 className="text-2xl font-semibold text-stone-800">
                          <span className="text-blue-600">{currentPlayer?.name}</span>さんの番です
                      </h2>
                  )}
              </div>
               {gameState === GameState.Playing && (
                <DeclarationControls 
                  currentDeclaration={currentDeclaration}
                  onMakeDeclaration={actions.makeDeclaration}
                  onCallCoyote={actions.callCoyote}
                  isMyTurn={isMyTurn}
                />
              )}
              {gameState === GameState.RoundOver && <RoundResultInfo state={state} />}
            </div>
        </div>
        <div className="mt-8 pt-6 border-t-2 border-amber-200">
             <h3 className="text-2xl font-bold text-orange-700 mb-4 text-center">特殊カードの効果</h3>
             <SpecialCardsGuide gameOptions={gameOptions} />
        </div>
    </div>
  );
};

export default PlayerView;