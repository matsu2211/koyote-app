
import React, { useState, useEffect } from 'react';

interface DeclarationControlsProps {
    currentDeclaration: number;
    onMakeDeclaration: (value: number) => void;
    onCallCoyote: () => void;
    isMyTurn: boolean;
}

const DeclarationControls: React.FC<DeclarationControlsProps> = ({ currentDeclaration, onMakeDeclaration, onCallCoyote, isMyTurn }) => {
    const [declaration, setDeclaration] = useState('');

    useEffect(() => {
        // 自分のターンになった時、または前の宣言が変わった時に、入力欄を更新する
        if (isMyTurn) {
            setDeclaration((currentDeclaration + 1).toString());
        }
    }, [currentDeclaration, isMyTurn]);

    const handleDeclare = (e: React.FormEvent) => {
        e.preventDefault();
        const value = parseInt(declaration, 10);
        if (!isNaN(value) && value > currentDeclaration) {
            onMakeDeclaration(value);
        }
    };
    
    if (!isMyTurn) {
        return <div className="mt-6 p-4 h-28 flex items-center justify-center"><p className="text-stone-500">他のプレイヤーのターンです...</p></div>;
    }

    return (
        <div className="mt-6 p-4 bg-white/70 rounded-lg shadow-inner flex flex-col items-center">
            <h2 className="text-2xl font-semibold text-stone-800 mb-4">あなたの番です！</h2>
            <form onSubmit={handleDeclare} className="flex flex-wrap items-center justify-center gap-4">
                <input
                    type="number"
                    value={declaration}
                    onChange={(e) => setDeclaration(e.target.value)}
                    min={currentDeclaration + 1}
                    className="w-32 text-center p-3 border-2 border-orange-300 rounded-lg text-xl font-bold focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
                <button type="submit" className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition">
                    宣言する
                </button>
                <button
                    type="button"
                    onClick={onCallCoyote}
                    disabled={currentDeclaration === 0}
                    className="px-6 py-3 bg-red-600 text-white font-bold rounded-lg hover:bg-red-700 transition disabled:bg-gray-400"
                >
                    コヨーテ！
                </button>
            </form>
            <p className="mt-2 text-sm font-bold text-red-600">※予想できる数は、1以上の整数です。</p>
        </div>
    );
};

export default DeclarationControls;