
import React from 'react';
import { Player } from '../types';

interface GameOverModalProps {
  winner: Player;
  onReset: () => void;
}

const GameOverModal: React.FC<GameOverModalProps> = ({ winner, onReset }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center p-4 z-50">
      <div className="bg-amber-50 rounded-2xl shadow-2xl p-8 max-w-lg w-full text-center transform transition-all animate-fade-in-up">
        <h2 className="text-2xl font-bold text-stone-600 mb-2">ゲーム終了！</h2>
        <h3 className="text-4xl font-bold text-orange-600 mb-4">
          <span className="text-5xl">🏆</span> {winner.name} の勝利です！ <span className="text-5xl">🏆</span>
        </h3>
        <p className="text-stone-700 mb-8">おめでとうございます！</p>
        <button
          onClick={onReset}
          className="w-full py-4 bg-orange-600 text-white text-xl font-bold rounded-lg shadow-md hover:bg-orange-700 transition"
        >
          もう一度遊ぶ
        </button>
      </div>
      <style>{`
        @keyframes fade-in-up {
          0% {
            opacity: 0;
            transform: translateY(20px) scale(0.95);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.4s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default GameOverModal;