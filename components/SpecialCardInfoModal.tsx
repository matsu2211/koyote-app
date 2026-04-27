
import React from 'react';

interface SpecialCardInfoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SpecialCard: React.FC<{ name: string; effect: string }> = ({ name, effect }) => (
    <li className="flex flex-col sm:flex-row items-start mb-4">
        <span className="font-bold text-stone-800 w-full sm:w-48 flex-shrink-0 mb-1 sm:mb-0">{name}：</span>
        <span className="text-stone-700">{effect}</span>
    </li>
);

const SpecialCardInfoModal: React.FC<SpecialCardInfoModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) {
    return null;
  }

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center p-4 z-40"
      onClick={onClose}
    >
      <div 
        className="bg-amber-50 rounded-2xl shadow-2xl p-6 md:p-8 max-w-2xl w-full text-left transform transition-all animate-fade-in-up relative max-h-[80vh] overflow-y-auto custom-scrollbar"
        onClick={(e) => e.stopPropagation()} // Prevent modal from closing when clicking inside
      >
        <h2 className="text-2xl md:text-3xl font-bold text-stone-800 mb-6 text-center">特殊カードの効果</h2>
        
        <ul className="space-y-3">
            <SpecialCard name="酋長カード (x2)" effect="全員のカードをぜんぶ足して、2倍にした数になるよ！" />
            <SpecialCard name="キツネカード (MAX→0)" effect="みんなの手札の中で、一番大きい数字が『0』になっちゃう！" />
            <SpecialCard name="ほらあなカード (?)" effect="山札から1枚引いて、その数字も合計として数えるよ！" />
            <SpecialCard name="夜カード (黄色0)" effect="このラウンドで使ったカードを、ぜんぶ山札にもどすよ！" />
            <SpecialCard name="おばけカード (0)" effect="数字の『0』と同じだよ。" />
            <SpecialCard name="兵隊カード (-5, -10)" effect="合計から、その数字分だけマイナスされるよ。" />
        </ul>

        <div className="mt-8 text-center">
            <button
                onClick={onClose}
                className="px-8 py-3 bg-orange-600 text-white font-semibold rounded-lg hover:bg-orange-700 transition shadow-md"
            >
                閉じる
            </button>
        </div>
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
        .custom-scrollbar::-webkit-scrollbar {
            width: 8px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
            background: #fdf2e2;
            border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
            background: #e0a861;
            border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
            background: #d18c3a;
        }
      `}</style>
    </div>
  );
};

export default SpecialCardInfoModal;