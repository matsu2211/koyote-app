import React from 'react';
import { Player, Card, GameState } from '../types';
import LifeIcons from './LifeIcons';
import Tooltip from './Tooltip';

interface PlayerCardProps {
  player: Player;
  isCurrent: boolean;
  revealedCard?: Card | null;
  isGmReveal?: boolean;
  gameState?: GameState;
  isOwnCard?: boolean;
  onCopyOthers?: () => void;
}

const PlayerCard: React.FC<PlayerCardProps> = ({ player, isCurrent, revealedCard, isGmReveal, gameState, isOwnCard, onCopyOthers }) => {
  const [isCopied, setIsCopied] = React.useState(false);

  const handleCopy = () => {
    if (onCopyOthers) {
      onCopyOthers();
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    }
  };

  const cardClasses = `p-3 rounded-xl shadow-lg border-4 transition-all duration-300 relative ${
    !player.isActive ? 'bg-stone-300 border-stone-400 opacity-50' :
    isCurrent ? 'bg-blue-100 border-blue-500 scale-105' : 
    isOwnCard ? 'bg-green-100 border-green-400' :
    'bg-amber-50 border-amber-200'
  }`;
  
  const revealClasses = `absolute top-1 right-1 border rounded-md px-2 py-0.5 text-xs font-bold shadow ${
      isGmReveal 
      ? 'bg-purple-100 border-purple-300 text-purple-800' 
      : 'bg-white/80 border-stone-400 text-stone-900'
  }`;

  return (
    <div className={cardClasses}>
      <h3 className={`text-lg font-bold truncate ${!player.isActive ? 'text-stone-500' : 'text-stone-800'}`}>{player.name}</h3>
      
      {player.isActive && onCopyOthers && (
        <div className="absolute top-2 right-2">
          <Tooltip text={isCopied ? "コピーしました！" : "自分以外の手札をコピー"} position="left">
            <button 
              onClick={handleCopy}
              className={`p-1.5 rounded-full transition-colors ${isCopied ? 'bg-green-500 text-white' : 'bg-stone-200 text-stone-600 hover:bg-stone-300'}`}
              aria-label="Copy others hands"
            >
              {isCopied ? (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
              )}
            </button>
          </Tooltip>
        </div>
      )}

      {player.isActive ? (
         <div className="mt-2 flex justify-between items-center">
            <LifeIcons lives={player.lives} />
         </div>
      ) : (
        <p className="text-red-600 font-bold mt-2">脱落</p>
      )}

      {player.discardPile && player.discardPile.length > 0 && (
        <div className="mt-2 pt-2 border-t border-amber-200">
          <h4 className="text-xs font-bold text-stone-500 mb-1">捨て札:</h4>
          <div className="flex flex-wrap gap-1">
            {player.discardPile.map((card) => (
              <span key={card.id} className="bg-stone-200 text-stone-700 text-xs font-semibold px-2 py-0.5 rounded-full">
                {card.display}
              </span>
            ))}
          </div>
        </div>
      )}
      
      {isOwnCard && gameState === GameState.Playing && (
        <div className="absolute inset-0 flex items-center justify-center bg-green-100/80 rounded-xl pointer-events-none">
            <p className="text-green-800 font-bold text-center p-2 text-sm leading-tight">
                これが<br/>あなたのカード<br/>(非表示)
            </p>
        </div>
      )}

      {revealedCard && (
        <>
          <div className={revealClasses}>
              {revealedCard.display}
          </div>
        </>
      )}
    </div>
  );
};

export default PlayerCard;