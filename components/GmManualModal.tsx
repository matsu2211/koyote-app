import React from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface GmManualModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const GmManualModal: React.FC<GmManualModalProps> = ({ isOpen, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-stone-900/60 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-2xl bg-amber-50 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
          >
            {/* Header */}
            <div className="bg-orange-700 p-6 flex justify-between items-center text-white">
              <div className="flex items-center space-x-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
                <h2 className="text-2xl font-bold font-rocksalt tracking-wide">GM GAME MANUAL</h2>
              </div>
              <button 
                onClick={onClose}
                className="hover:bg-white/20 p-2 rounded-full transition-colors"
                aria-label="Close manual"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Scrollable Content */}
            <div className="p-6 md:p-8 overflow-y-auto space-y-8 scrollbar-thin scrollbar-thumb-orange-200 scrollbar-track-transparent">
              
              {/* Section 1 */}
              <section className="space-y-4">
                <div className="flex items-center space-x-2 border-b-2 border-orange-200 pb-2">
                  <span className="bg-orange-600 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold">1</span>
                  <h3 className="text-xl font-bold text-orange-900">準備フェーズ：ゲームのセットアップ</h3>
                </div>
                <div className="pl-10 space-y-3 text-stone-700">
                  <div className="bg-white p-4 rounded-xl shadow-sm border-l-4 border-orange-400">
                    <p className="font-bold text-orange-800 mb-1">■ プレイヤー登録</p>
                    <p>参加者全員の名前をアプリに入力します。順番も考慮して入力するとスムーズです。</p>
                  </div>
                  <div className="bg-white p-4 rounded-xl shadow-sm border-l-4 border-orange-400">
                    <p className="font-bold text-orange-800 mb-1">■ ルールとオプションの確認</p>
                    <ul className="list-disc pl-5 space-y-1 text-sm md:text-base">
                      <li>コヨーテのルールをみんなで確認。（ルールページはURLコピーして共有可能）</li>
                      <li>「夜カード（Night）」「ほらあな」を含めるか確認。</li>
                      <li><span className="text-red-500 font-medium">初心者や時短プレイならOFF</span>がおすすめ。</li>
                      <li>相手手札のメモが必要なことをアナウンスします。</li>
                    </ul>
                  </div>
                </div>
              </section>

              {/* Section 2 */}
              <section className="space-y-4">
                <div className="flex items-center space-x-2 border-b-2 border-orange-200 pb-2">
                  <span className="bg-orange-600 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold">2</span>
                  <h3 className="text-xl font-bold text-orange-900">ラウンド開始フェーズ：カードの配布</h3>
                </div>
                <div className="pl-10 space-y-3 text-stone-700">
                  <div className="bg-white p-4 rounded-xl shadow-sm border-l-4 border-orange-400">
                    <p>各プレイヤーに、<span className="font-bold bg-amber-200 px-1">自分以外の全員の手札</span>をコピー（ボタン一つで可能）して伝えます。</p>
                    <p className="text-sm mt-2 font-medium text-stone-500">※ゲーム用チャットなど全員が見えない場所でやりとりし、確認後メッセージは削除</p>
                  </div>
                  <div className="bg-white p-4 rounded-xl shadow-sm border-l-4 border-orange-400">
                    <p className="font-bold text-orange-800 mb-1">■ アプリ操作</p>
                    <p>アプリ上で、GMモードに切り替えると全員のカードを見ることができます。</p>
                    <p className="text-red-600 font-bold mt-2 flex items-center">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                      （重要）GMモード使用時は画面共有を停止してください！
                    </p>
                  </div>
                </div>
              </section>

              {/* Section 3 */}
              <section className="space-y-4">
                <div className="flex items-center space-x-2 border-b-2 border-orange-200 pb-2">
                  <span className="bg-orange-600 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold">3</span>
                  <h3 className="text-xl font-bold text-orange-900">宣言フェーズ：ラリーの進行</h3>
                </div>
                <div className="pl-10 text-stone-700">
                  <div className="bg-white p-4 rounded-xl shadow-sm border-l-4 border-orange-400 italic">
                    <p>「〇〇さんの番です。現在、前の人の宣言は『▲▲』です。これより大きい数字を宣言するか、<b>コヨーテ！</b>を宣言してください」</p>
                    <p className="text-sm mt-3 text-stone-500 not-italic">※合計値の計算の補助が必要そうなお子さんがいた場合、サポートがあると安心かもしれません</p>
                  </div>
                </div>
              </section>

              {/* Section 4 */}
              <section className="space-y-4">
                <div className="flex items-center space-x-2 border-b-2 border-orange-200 pb-2">
                  <span className="bg-orange-600 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold">4</span>
                  <h3 className="text-xl font-bold text-orange-900">ジャッジフェーズ：コヨーテ！</h3>
                </div>
                <div className="pl-10 space-y-3 text-stone-700">
                  <div className="bg-white p-4 rounded-xl shadow-sm border-l-4 border-orange-400">
                    <p className="font-bold text-orange-800 mb-1">■ アプリ操作</p>
                    <p>「コヨーテ」ボタンを押すと合計値を自動計算します。特殊カード（×2、MAX➡0など）の効果を読み上げると盛り上がります。</p>
                  </div>
                  <div className="bg-white p-4 rounded-xl shadow-sm border-l-4 border-orange-400">
                    <p className="font-bold text-orange-800 mb-1">■ ライフ更新</p>
                    <ul className="list-disc pl-5 space-y-1">
                      <li>コヨーテ<b>失敗</b> ➡ 宣言した本人のライフが-1</li>
                      <li>コヨーテ<b>成功</b> ➡ 前の順番の人のライフが-1</li>
                    </ul>
                  </div>
                </div>
              </section>

              {/* Section 5 */}
              <section className="space-y-4">
                <div className="flex items-center space-x-2 border-b-2 border-orange-200 pb-2">
                  <span className="bg-orange-600 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold">5</span>
                  <h3 className="text-xl font-bold text-orange-900">次のラウンドへ</h3>
                </div>
                <div className="pl-10 space-y-3 text-stone-700">
                  <div className="bg-white p-4 rounded-xl shadow-sm border-l-4 border-orange-400">
                    <p>ライフが0（アプリ上でアイコンが消えた）になったプレイヤーには「脱落です！」と宣言します。</p>
                    <p className="mt-2">「次のラウンドを開始」を押し、新しくカードを配ります。</p>
                    <p className="text-sm mt-2 text-stone-500 font-medium">※山札エリアでは、手札にある可能性のあるカードが表示されています。ラウンドごとに使用済みのカードは薄く表示されます。</p>
                  </div>
                </div>
              </section>

              {/* Footer Note */}
              <div className="bg-amber-100 p-5 rounded-2xl border-2 border-amber-300 flex items-start space-x-3 mt-4">
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-amber-600 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div>
                  <p className="font-bold text-amber-900 mb-1">お役立ち情報</p>
                  <p className="text-sm text-amber-800">「？」や「夜」など特殊カードの効果は、画面下の<span className="font-bold">「特殊カードガイド」</span>でいつでも確認できます。</p>
                </div>
              </div>

            </div>

            {/* Sticky Bottom Button */}
            <div className="p-6 bg-white border-t border-stone-200 text-center">
              <button 
                onClick={onClose}
                className="px-8 py-3 bg-orange-700 text-white rounded-full font-bold hover:bg-orange-800 transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5 active:translate-y-0"
              >
                理解しました！
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default GmManualModal;
