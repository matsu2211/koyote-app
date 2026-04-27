import React from 'react';
import PlayerSetup from './components/PlayerSetup';
import GameBoard from './components/GameBoard';
import GameOverModal from './components/GameOverModal';
import HowToPlay from './components/HowToPlay';
import { useGameLogic } from './hooks/useGameLogic';
import { GameState } from './types';

const App: React.FC = () => {
  const { state, actions } = useGameLogic();
  const { gameState, winner } = state;

  const renderGameContent = () => {
    switch (gameState) {
      case GameState.Setup:
        return (
          <PlayerSetup
            players={state.players}
            onAddPlayer={actions.addPlayer}
            onRemovePlayer={actions.removePlayer}
            onStartGame={actions.startGame}
          />
        );
      case GameState.Playing:
      case GameState.Challenging:
      case GameState.RoundOver:
      case GameState.GameOver:
        return <GameBoard state={state} actions={actions} />;
      default:
        return null;
    }
  };
  
  const PageWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <div className="min-h-screen flex flex-col items-center justify-start p-4 bg-amber-100 font-sans">
      <header className="text-center my-6">
        <h1 className="text-5xl font-bold text-orange-700 tracking-wider font-rocksalt">COYOTE</h1>
        <p className="text-stone-600">ハッタリと推理のゲーム</p>
      </header>
      <main className="w-full max-w-7xl bg-white/50 backdrop-blur-sm rounded-2xl shadow-lg p-6 md:p-8 relative">
        {children}
      </main>
    </div>
  );

  if (window.location.hash === '#rules') {
    return (
      <PageWrapper>
        <HowToPlay />
      </PageWrapper>
    );
  }

  return (
    <PageWrapper>
      {renderGameContent()}
      {gameState === GameState.GameOver && winner && (
        <GameOverModal winner={winner} onReset={actions.resetGame} />
      )}
    </PageWrapper>
  );
};

export default App;