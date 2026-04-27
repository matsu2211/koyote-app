import React, { useState } from 'react';
import { CardSummaryContent } from './DeckSummary';
import SpecialCardsGuide from './SpecialCardsGuide';
import Tooltip from './Tooltip';

// FIX: Add onBack prop for returning to the previous screen.
interface HowToPlayProps {
  onBack?: () => void;
}

const CopyLinkButton: React.FC = () => {
    const [isCopied, setIsCopied] = useState(false);

    const handleCopy = () => {
        const url = `${window.location.origin}${window.location.pathname}#rules`;
        navigator.clipboard.writeText(url).then(() => {
            setIsCopied(true);
            setTimeout(() => setIsCopied(false), 2500);
        });
    };

    return (
        <Tooltip text={isCopied ? "コピーしました！" : "遊び方のURLをコピー"} position="left">
            <button
                onClick={handleCopy}
                disabled={isCopied}
                className="absolute top-6 right-6 p-2 rounded-full transition-all duration-300 ease-in-out bg-amber-200 text-amber-800 hover:bg-amber-300 hover:scale-110 disabled:bg-green-500 disabled:text-white disabled:scale-100 disabled:cursor-default z-10 shadow-sm"
                aria-label={isCopied ? "URLをコピーしました" : "遊び方のURLをコピー"}
            >
                {isCopied ? (
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                ) : (
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                    </svg>
                )}
            </button>
        </Tooltip>
    );
};


const SectionPanel: React.FC<{ title: string; icon: React.ReactNode; children: React.ReactNode; className?: string }> = ({ title, icon, children, className = '' }) => (
    <div className={`bg-amber-100/60 border-2 border-amber-200 rounded-xl shadow-md p-4 sm:p-6 mb-6 ${className}`}>
        <h3 className="text-2xl font-bold text-orange-700 mb-4 flex items-center">
            <span className="mr-3 text-3xl">{icon}</span>
            {title}
        </h3>
        <div className="text-stone-700 space-y-2">{children}</div>
    </div>
);

const FlowStepCard: React.FC<{ number: number; title: string; illustration: React.ReactNode; children: React.ReactNode; }> = ({ number, title, illustration, children }) => (
    <div className="bg-white/60 rounded-xl shadow-lg flex flex-col text-center h-full transition-transform hover:scale-105 duration-300 overflow-hidden">
        <div className="relative bg-amber-200 p-4 flex items-center justify-center aspect-[16/10]">
             {illustration}
             <div className="absolute top-2 left-2 w-8 h-8 flex items-center justify-center bg-orange-600 text-white font-bold text-lg rounded-full border-4 border-white/80">
                {number}
            </div>
        </div>
        <div className="p-5 flex flex-col flex-grow">
            <h4 className="text-lg font-bold text-stone-800 mb-2">{title}</h4>
            <p className="text-stone-600 text-sm leading-relaxed flex-grow">{children}</p>
        </div>
    </div>
);

const flowSteps = [
  {
    number: 1,
    title: "カードを配る",
    illustration: (
      <div className="text-stone-600 text-center w-full">
        <p className="font-bold text-sm">自分のカードは見えない！</p>
        <div className="flex justify-center items-end space-x-2 mt-2">
          <div className="text-center">
            <div className="w-8 h-12 bg-blue-400 rounded-md shadow-md border-2 border-white flex items-center justify-center text-white font-bold text-lg">5</div>
            <p className="text-xs mt-1">Aさん</p>
          </div>
          <div className="text-center">
            <div className="w-10 h-16 bg-red-400 rounded-lg shadow-lg border-2 border-white flex items-center justify-center text-white font-bold text-2xl">?</div>
            <p className="text-sm mt-1 font-bold">あなた</p>
          </div>
          <div className="text-center">
             <div className="w-8 h-12 bg-green-400 rounded-md shadow-md border-2 border-white flex items-center justify-center text-white font-bold text-lg">10</div>
            <p className="text-xs mt-1">Bさん</p>
          </div>
        </div>
      </div>
    ),
    description: "一人ひとりにカードが１枚くばられるよ。自分のカードは見えないけど、相手のカードは見れます！"
  },
  {
    number: 2,
    title: "数字を宣言する",
    illustration: (
       <div className="text-stone-600 flex items-center justify-center space-x-2">
           <span className="text-3xl font-bold">10</span>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
           <span className="p-2 bg-white rounded-lg shadow-md text-4xl font-bold text-blue-600 border-2 border-blue-400">12</span>
       </div>
    ),
    description: (
      <>
        前の人よりも大きい数字をいうよ。「みんなの合計はこれくらいかな？」と思う数字をいってね。
        <span className="block mt-1 font-bold text-red-600">※1より大きい数字だよ。</span>
      </>
    )
  },
  {
    number: 3,
    title: "「コヨーテ！」と挑戦",
    illustration: (
        <div className="text-orange-700 font-rocksalt text-3xl sm:text-4xl transform -rotate-12">
            COYOTE!
        </div>
    ),
    description: "さっきの人がいった数字が、本当の合計より大きいと思ったら「コヨーテ！」とさけんで勝負！"
  },
  {
    number: 4,
    title: "結果を判定",
    illustration: (
      <div className="text-stone-600 text-center">
         <p className="font-bold text-sm">宣言: <span className="text-blue-600">12</span> / 合計: <span className="text-red-600">18</span></p>
         <div className="flex justify-center items-center space-x-1 mt-2">
            <div className="w-7 h-10 bg-blue-400 rounded border-2 border-white flex items-center justify-center text-white font-bold text-sm">5</div>
            <span className="font-bold text-lg">+</span>
            <div className="w-7 h-10 bg-green-400 rounded border-2 border-white flex items-center justify-center text-white font-bold text-sm">10</div>
            <span className="font-bold text-lg">+</span>
            <div className="w-7 h-10 bg-red-400 rounded border-2 border-white flex items-center justify-center text-white font-bold text-sm">3</div>
             <span className="font-bold text-lg">=</span>
            <span className="font-bold text-2xl text-red-600">18</span>
         </div>
         <p className="mt-2 text-xs font-bold bg-red-200 text-red-800 p-1 rounded">宣言は合計以下 → 挑戦者の負け</p>
         <p className="mt-1 text-xs font-bold bg-green-200 text-green-800 p-1 rounded">宣言が合計以上 → 挑戦者の勝ち（前プレイヤーの負け）</p>
      </div>
    ),
    description: "みんなのカードを全部あわせて計算するよ。いった数字が合計より多かったかどうかで勝ち負けがきまるよ。"
  },
  {
    number: 5,
    title: "ライフを失う",
    illustration: (
       <div className="flex items-center space-x-1">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8 text-red-500"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1.03 15.03L8.9 14.97l2.05-2.05-2.05-2.05.06-.06L11 8.91l2.05 2.05 2.05-2.05.06.06-2.05 2.05 2.05 2.05-.06.06-2.05-2.05-2.05 2.05z" opacity=".3"/><path d="M14.05 12.91L12 10.86l-2.05 2.05-.06-.06 2.05-2.05-2.05-2.05.06-.06 2.05 2.05 2.05-2.05.06.06-2.05 2.05 2.05 2.05zm-3.11-4L8.9 11.03l2.05 2.05.06.06L13.06 11l-2.05-2.05zM12 20c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-2.05-5.03l2.05-2.05 2.05 2.05.06-.06-2.05-2.05 2.05-2.05-.06-.06-2.05 2.05-2.05-2.05-.06.06 2.05 2.05-2.05 2.05z"/><path d="M11.03 8.9l-2.05 2.05.06.06 2.05-2.05zm2.03 4.12l2.05-2.05-.06-.06-2.05 2.05z M12 4c-4.41 0-8 3.59-8 8s3.59 8 8 8 8-3.59 8-8-3.59-8-8-8zm0 14c-3.31 0-6-2.69-6-6s2.69-6 6-6 6 2.69 6 6-2.69 6-6 6z"/></svg>
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8 text-red-500"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1.03 15.03L8.9 14.97l2.05-2.05-2.05-2.05.06-.06L11 8.91l2.05 2.05 2.05-2.05.06.06-2.05 2.05 2.05 2.05-.06.06-2.05-2.05-2.05 2.05z" opacity=".3"/><path d="M14.05 12.91L12 10.86l-2.05 2.05-.06-.06 2.05-2.05-2.05-2.05.06-.06 2.05 2.05 2.05-2.05.06.06-2.05 2.05 2.05 2.05zm-3.11-4L8.9 11.03l2.05 2.05.06.06L13.06 11l-2.05-2.05zM12 20c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-2.05-5.03l2.05-2.05 2.05 2.05.06-.06-2.05-2.05 2.05-2.05-.06-.06-2.05 2.05-2.05-2.05-.06.06 2.05 2.05-2.05 2.05z"/><path d="M11.03 8.9l-2.05 2.05.06.06 2.05-2.05zm2.03 4.12l2.05-2.05-.06-.06-2.05 2.05z M12 4c-4.41 0-8 3.59-8 8s3.59 8 8 8 8-3.59 8-8-3.59-8-8-8zm0 14c-3.31 0-6-2.69-6-6s2.69-6 6-6 6 2.69 6 6-2.69 6-6 6z"/></svg>
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8 text-stone-300"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1.03 15.03L8.9 14.97l2.05-2.05-2.05-2.05.06-.06L11 8.91l2.05 2.05 2.05-2.05.06.06-2.05 2.05 2.05 2.05-.06.06-2.05-2.05-2.05 2.05z" opacity=".3"/><path d="M14.05 12.91L12 10.86l-2.05 2.05-.06-.06 2.05-2.05-2.05-2.05.06-.06 2.05 2.05 2.05-2.05.06.06-2.05 2.05 2.05 2.05zm-3.11-4L8.9 11.03l2.05 2.05.06.06L13.06 11l-2.05-2.05zM12 20c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-2.05-5.03l2.05-2.05 2.05 2.05.06-.06-2.05-2.05 2.05-2.05-.06-.06-2.05 2.05-2.05-2.05-.06.06 2.05 2.05-2.05 2.05z"/><path d="M11.03 8.9l-2.05 2.05.06.06 2.05-2.05zm2.03 4.12l2.05-2.05-.06-.06-2.05 2.05z M12 4c-4.41 0-8 3.59-8 8s3.59 8 8 8 8-3.59 8-8-3.59-8-8-8zm0 14c-3.31 0-6-2.69-6-6s2.69-6 6-6 6 2.69 6 6-2.69 6-6 6z"/></svg>
       </div>
    ),
    description: "勝負に負けた人はライフが1っこへっちゃう。ライフがなくなると脱落（だつらく）だよ。"
  },
  {
    number: 6,
    title: "勝利！",
    illustration: (
        <span className="text-6xl">🏆</span>
    ),
    description: "最後まで生きのこった最後の一人が優勝！おめでとう！"
  },
];

const HowToPlay: React.FC<HowToPlayProps> = ({ onBack }) => {
  return (
    <>
      <CopyLinkButton />
      <div className="animate-fade-in max-h-[85vh] overflow-y-auto p-1 sm:p-2 md:p-4 custom-scrollbar">
        {onBack && (
            <div className="flex justify-center mb-6">
                <button
                  onClick={onBack}
                  className="px-8 py-3 bg-orange-500 text-white text-lg font-bold rounded-lg shadow-md hover:bg-orange-600 transition"
                >
                  ゲームに戻る
                </button>
            </div>
        )}

        <h2 className="text-3xl sm:text-4xl font-bold text-stone-800 mb-6 text-center">遊び方</h2>
        
        <SectionPanel title="どんなゲーム？" icon="🎯">
          <p>
            自分のカードは見ないで、みんなのカードの合計の数をよそうする「推理ゲーム」だよ！
            上手にうそをついたり、相手のウソをみやぶったりして、最後まで生きのこった人の勝ち！
          </p>
        </SectionPanel>
        
        <SectionPanel title="ルールと流れ" icon="🔄">
           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {flowSteps.map(({ number, title, illustration, description }) => (
                  <FlowStepCard key={number} number={number} title={title} illustration={illustration}>
                      {description}
                  </FlowStepCard>
              ))}
          </div>
        </SectionPanel>
  
        <SectionPanel title="カードの種類" icon="🃏">
          <p className="mb-6 text-center">
            カードは全部でこれだけ！<br/>とくべつなカードを覚えるのが「かち」への近道だよ。
          </p>
          <div className="flex flex-col lg:flex-row gap-8 items-start">
            {/* Left: Deck Summary */}
            <div className="w-full lg:w-auto mx-auto flex-shrink-0">
              <CardSummaryContent gameOptions={{ includeNightCard: true, includeCaveCard: true }} />
            </div>
  
            {/* Right: Special Cards */}
            <div className="flex-grow w-full">
              <SpecialCardsGuide gameOptions={{ includeNightCard: true, includeCaveCard: true }} />
            </div>
          </div>
        </SectionPanel>
  
        <SectionPanel title="勝つためのコツ" icon="🧠">
          <p className="mb-3">
            コヨーテは、ただ計算するだけじゃなくて
            <strong className="text-orange-600 font-bold">“心理戦（しんりせん）”</strong>
            が大事！
            自分の見えないカードが大きいのか小さいのか、みんなの様子を見て考えよう。
          </p>
          <p className="mb-3">
            わざと大きい数字をいって、
            <strong className="text-orange-600 font-bold">“まだ余裕があるよ！”</strong>
            ってフリをして、相手をあせらせることもできるよ。
          </p>
          <div className="bg-white/80 p-4 rounded-lg border-l-4 border-orange-400 mt-4">
            <div className="flex items-start">
              <span className="text-2xl mr-3" aria-hidden="true">💡</span>
              <div>
                <p className="font-bold text-stone-700">「うそ」をつく例：</p>
                <p className="text-stone-600 mt-1">
                  本当は合計が小さいのに、あえて大きい数字をいって
                  <span className="font-semibold">「えっ、もしかして私のカードって大きいの？」</span>
                  と迷わせるんだ。
                  こういう<strong className="text-orange-600 font-bold">「ハッタリ」</strong>を使いこなすのが勝つコツだよ！
                </p>
              </div>
            </div>
          </div>
        </SectionPanel>
        
        <style>{`
            @keyframes fade-in {
                from { opacity: 0; transform: translateY(-10px); }
                to { opacity: 1; transform: translateY(0); }
            }
            .animate-fade-in { animation: fade-in 0.3s ease-out; }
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
    </>
  );
};

export default HowToPlay;