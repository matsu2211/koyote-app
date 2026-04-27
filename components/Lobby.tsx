
import React, { useState } from 'react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase';
import { GameState } from '../types';

const Lobby: React.FC = () => {
    const [isLoading, setIsLoading] = useState(false);

    const createGame = async () => {
        setIsLoading(true);
        try {
            const gameDocRef = await addDoc(collection(db, 'games'), {
                gameState: GameState.Setup,
                // players are stored in a subcollection
                currentPlayerId: null,
                previousPlayerId: null,
                currentDeclaration: 0,
                winnerId: null,
                roundLoserId: null,
                actualTotal: null,
                caveCard: null,
                discardPile: [],
                createdAt: serverTimestamp()
            });
            window.location.hash = `/game/${gameDocRef.id}`;
        } catch (error) {
            console.error("Error creating game: ", error);
            alert("ゲームの作成に失敗しました。コンソールで詳細を確認してください。");
            setIsLoading(false);
        }
    };

    return (
        <div className="text-center py-10">
            <h2 className="text-2xl font-bold text-stone-700 mb-6">ようこそ！</h2>
            <p className="text-stone-600 mb-8">新しいゲームを開始して、友達と共有しましょう。</p>
            <button
                onClick={createGame}
                disabled={isLoading}
                className="px-8 py-4 bg-green-600 text-white text-xl font-bold rounded-lg shadow-md hover:bg-green-700 transition disabled:bg-gray-400"
            >
                {isLoading ? '作成中...' : '新しいゲームを作成'}
            </button>
        </div>
    );
};

export default Lobby;