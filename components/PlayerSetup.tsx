import React, { useState } from 'react';
import { Player } from '../types';
import Tooltip from './Tooltip';
import GmManualModal from './GmManualModal';

interface GameOptions {
    includeNightCard: boolean;
    includeCaveCard: boolean;
}

interface PlayerSetupProps {
  players: Player[];
  onAddPlayer: (name: string) => void;
  onRemovePlayer: (id: string) => void;
  onStartGame: (options: GameOptions) => void;
  // FIX: Add optional onShowRules prop to handle showing rules from the game host.
  onShowRules?: () => void;
}

const PlayerSetup: React.FC<PlayerSetupProps> = ({ players, onAddPlayer, onRemovePlayer, onStartGame, onShowRules }) => {
  const [name, setName] = useState('');
  const [includeNightCard, setIncludeNightCard] = useState(true);
  const [includeCaveCard, setIncludeCaveCard] = useState(true);
  const [isGmManualOpen, setIsGmManualOpen] = useState(false);

  const handleAddPlayer = (e: React.FormEvent) => {
    e.preventDefault();
    if (players.length < 10) { // Max players
        onAddPlayer(name);
        setName('');
    }
  };

  const handleStartGame = () => {
      onStartGame({ includeNightCard, includeCaveCard });
  };

  return (
    <div className="flex flex-col items-center max-w-md mx-auto">
      <h2 className="text-2xl font-bold text-stone-700 mb-4">プレイヤーを追加</h2>
      <form onSubmit={handleAddPlayer} className="flex w-full mb-6">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="プレイヤー名を入力"
          className="flex-grow p-3 border-2 border-orange-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-orange-500 transition"
        />
        <button type="submit" className="px-6 py-3 bg-orange-600 text-white font-semibold rounded-r-lg hover:bg-orange-700 transition disabled:bg-gray-400">
          追加
        </button>
      </form>
      <div className="w-full mb-6">
        <h3 className="text-xl font-semibold text-stone-600 mb-3">プレイヤーリスト:</h3>
        <ul className="space-y-2">
          {players.map((player) => (
            <li key={player.id} className="flex justify-between items-center bg-amber-50 p-3 rounded-lg shadow">
              <span className="font-medium text-stone-800">{player.name}</span>
              <Tooltip text="プレイヤーを削除" position="left">
                <button 
                  onClick={() => onRemovePlayer(player.id)} 
                  className="text-red-500 hover:text-red-700 transition"
                  aria-label={`Remove player ${player.name}`}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </Tooltip>
            </li>
          ))}
        </ul>
        {players.length === 0 && <p className="text-stone-500 text-center">まだプレイヤーがいません。</p>}
      </div>

      <div className="w-full bg-amber-100 p-4 rounded-lg mb-6">
          <h3 className="text-xl font-semibold text-stone-600 mb-3">ゲームオプション</h3>
          <div className="space-y-2">
              <div className="flex items-center">
                  <input
                      id="includeNightCard"
                      type="checkbox"
                      checked={includeNightCard}
                      onChange={(e) => setIncludeNightCard(e.target.checked)}
                      className="h-5 w-5 rounded border-gray-300 text-orange-600 focus:ring-orange-500"
                  />
                  <label htmlFor="includeNightCard" className="ml-3 block text-stone-800">
                      「夜」カードを含める
                  </label>
              </div>
              <div className="flex items-center">
                   <input
                      id="includeCaveCard"
                      type="checkbox"
                      checked={includeCaveCard}
                      onChange={(e) => setIncludeCaveCard(e.target.checked)}
                      className="h-5 w-5 rounded border-gray-300 text-orange-600 focus:ring-orange-500"
                  />
                  <label htmlFor="includeCaveCard" className="ml-3 block text-stone-800">
                      「ほらあな」カードを含める
                  </label>
              </div>
          </div>
      </div>
      
      {onShowRules ? (
        <button
          onClick={onShowRules}
          className="w-full block text-center py-3 mb-2 bg-amber-500 text-white text-lg font-bold rounded-lg shadow-md hover:bg-amber-600 transition"
        >
          遊び方を見る
        </button>
      ) : (
        <a
          href="#rules"
          target="_blank"
          rel="noopener noreferrer"
          className="w-full block text-center py-3 mb-2 bg-amber-500 text-white text-lg font-bold rounded-lg shadow-md hover:bg-amber-600 transition"
        >
          遊び方を見る
        </a>
      )}

      <button
        onClick={() => setIsGmManualOpen(true)}
        className="w-full flex items-center justify-center py-3 mb-4 bg-orange-700 text-white text-lg font-bold rounded-lg shadow-md hover:bg-orange-800 transition"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
        GMマスターマニュアル
      </button>

      <button
        onClick={handleStartGame}
        disabled={players.length < 2}
        className="w-full py-4 bg-green-600 text-white text-xl font-bold rounded-lg shadow-md hover:bg-green-700 transition disabled:bg-gray-400 disabled:cursor-not-allowed"
      >
        ゲーム開始 ({players.length}/10)
      </button>
      {players.length < 2 && <p className="text-sm text-red-600 mt-2">開始するには2人以上のプレイヤーが必要です。</p>}
      
      <GmManualModal isOpen={isGmManualOpen} onClose={() => setIsGmManualOpen(false)} />
    </div>
  );
};

export default PlayerSetup;