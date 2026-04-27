
import React from 'react';
import { useGameSync } from '../hooks/useGameSync';
import PlayerSetup from './PlayerSetup';
import GameBoard from './GameBoard';
import GameOverModal from './GameOverModal';
import HowToPlay from './HowToPlay';
import { GameState } from '../types';

interface GameHostProps {
    gameId: string;
}

const GameHost: React.FC<GameHostProps> = ({ gameId }) => {
    const { state, actions } = useGameSync(gameId);

    if (!state) {
        return <div className="text-center"><p className="text-stone-700 text-lg">ゲームデータを読み込んでいます...</p></div>;
    }

    const renderContent = () => {
        switch (state.gameState) {
            case GameState.Setup:
                return (
                    <PlayerSetup
                        players={state.players}
                        onAddPlayer={actions.addPlayer}
                        // FIX: The type error on onRemovePlayer is resolved by changes in PlayerSetup.tsx and types.ts.
                        onRemovePlayer={actions.removePlayer}
                        onStartGame={actions.startGame}
                        onShowRules={actions.showRules}
                    />
                );
            case GameState.HowToPlay:
                return <HowToPlay onBack={actions.hideRules} />;
            case GameState.Playing:
            case GameState.Challenging:
            case GameState.RoundOver:
            case GameState.GameOver: {
                // The `state` from `useGameSync` (GameSession) contains player IDs, but the
                // `GameBoard` component expects full player objects. This derives the required
                // objects from the players array before passing them to the GameBoard.
                const gameBoardState = {
                    ...state,
                    currentPlayer: state.players.find(p => p.id === state.currentPlayerId) ?? null,
                    previousPlayer: state.players.find(p => p.id === state.previousPlayerId) ?? null,
                    roundLoser: state.players.find(p => p.id === state.roundLoserId) ?? null,
                    // FIX: Add winner object to the state passed to GameBoard.
                    winner: state.winnerId ? state.players.find(p => p.id === state.winnerId) ?? null : null,
                    gameOptions: state.gameOptions,
                };
                return (
                    // FIX: Removed non-existent `gameId` prop and passed the `actions` object directly.
                    // The original code used incorrect keys (e.g., `onMakeDeclaration`) and was missing properties.
                    // The `actions` from `useGameSync` has the correct structure.
                    <GameBoard
                        state={gameBoardState}
                        actions={actions}
                    />
                );
            }
            default:
                return null;
        }
    };
    
    const winner = state.winnerId ? state.players.find(p => p.id === state.winnerId) : null;

    return (
        <>
            {renderContent()}
            {state.gameState === GameState.GameOver && winner && (
                <GameOverModal winner={winner} onReset={actions.resetGame} />
            )}
        </>
    );
};

export default GameHost;
