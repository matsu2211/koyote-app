import { useState, useCallback, useMemo } from 'react';
import { Player, GameState, Card, GameOptions } from '../types';
import { createDeck, shuffleDeck, calculateTotal } from '../logic/gameLogic';

const INITIAL_LIVES = 3;

export const useGameLogic = () => {
  const [players, setPlayers] = useState<Player[]>([]);
  const [gameState, setGameState] = useState<GameState>(GameState.Setup);
  const [currentPlayerIndex, setCurrentPlayerIndex] = useState(0);
  const [previousPlayerIndex, setPreviousPlayerIndex] = useState<number | null>(null);
  const [currentDeclaration, setCurrentDeclaration] = useState(0);
  const [winner, setWinner] = useState<Player | null>(null);
  const [roundLoser, setRoundLoser] = useState<Player | null>(null);
  const [deck, setDeck] = useState<Card[]>([]);
  const [discardPile, setDiscardPile] = useState<Card[]>([]);
  const [actualTotal, setActualTotal] = useState<number | null>(null);
  const [caveCard, setCaveCard] = useState<Card | null>(null);
  const [isGmMode, setIsGmMode] = useState(false);
  const [gameOptions, setGameOptions] = useState<GameOptions>({ includeNightCard: true, includeCaveCard: true });

  const activePlayers = useMemo(() => players.filter(p => p.isActive), [players]);
  const currentPlayer = useMemo(() => activePlayers.find(p => p.id === players[currentPlayerIndex]?.id), [activePlayers, players, currentPlayerIndex]);
  const previousPlayer = useMemo(() => previousPlayerIndex !== null ? players[previousPlayerIndex] : null, [players, previousPlayerIndex]);
  
  const toggleGmMode = useCallback(() => setIsGmMode(prev => !prev), []);

  const addPlayer = useCallback((name: string) => {
    if (name.trim() === '') return;
    setPlayers(prev => [
      ...prev,
      // FIX: Use string for ID to match updated Player type
      { id: Date.now().toString(), name: name.trim(), lives: INITIAL_LIVES, isActive: true, card: null, discardPile: [] },
    ]);
  }, []);

  const removePlayer = useCallback((id: string) => {
    // FIX: Parameter id is now a string to match updated Player type
    setPlayers(prev => prev.filter(p => p.id !== id));
  }, []);

  const dealCards = useCallback((currentPlayers: Player[], currentDeck: Card[], currentDiscard: Card[]): { updatedPlayers: Player[], updatedDeck: Card[], updatedDiscard: Card[] } => {
      let deckCopy = [...currentDeck];
      let discardCopy = [...currentDiscard];
      const playersCopy = [...currentPlayers];

      const activePs = playersCopy.filter(p => p.isActive);
      
      activePs.forEach((player) => {
          if (deckCopy.length === 0) {
              deckCopy = shuffleDeck(discardCopy);
              discardCopy = [];
          }
          if (deckCopy.length > 0) {
            player.card = deckCopy.pop()!;
          } else {
            // No cards left anywhere, should not happen in a normal game
            player.card = null;
          }
      });

      return { updatedPlayers: playersCopy, updatedDeck: deckCopy, updatedDiscard: discardCopy };
  }, []);

  const startGame = useCallback((options: GameOptions) => {
    if (players.length >= 2) {
      setGameOptions(options);
      const initialDeck = shuffleDeck(createDeck(options));
      const initialPlayers = players.map(p => ({ ...p, lives: INITIAL_LIVES, isActive: true, card: null, discardPile: [] }));
      
      const { updatedPlayers, updatedDeck } = dealCards(initialPlayers, initialDeck, []);

      setPlayers(updatedPlayers);
      setDeck(updatedDeck);
      setDiscardPile([]);
      setGameState(GameState.Playing);
      const startingPlayerIndex = Math.floor(Math.random() * initialPlayers.length);
      setCurrentPlayerIndex(startingPlayerIndex);
      setCurrentDeclaration(0);
      setPreviousPlayerIndex(null);
      setRoundLoser(null);
      setWinner(null);
      setCaveCard(null);
    }
  }, [players, dealCards]);

  const getNextActivePlayerIndex = useCallback((startIndex: number) => {
    let nextIndex = (startIndex + 1) % players.length;
    while (!players[nextIndex]?.isActive) {
      nextIndex = (nextIndex + 1) % players.length;
      if (nextIndex === startIndex) return startIndex; // No other active players
    }
    return nextIndex;
  }, [players]);

  const makeDeclaration = useCallback((value: number) => {
    if (!currentPlayer) return;
    setCurrentDeclaration(value);
    setPreviousPlayerIndex(currentPlayerIndex);
    setCurrentPlayerIndex(getNextActivePlayerIndex(currentPlayerIndex));
  }, [currentPlayer, currentPlayerIndex, getNextActivePlayerIndex]);
  
  const callCoyote = useCallback(() => {
    if (!previousPlayer || !currentPlayer) return;
    
    let deckCopy = [...deck];
    let discardCopy = [...discardPile];
    
    const cardsInPlay = activePlayers.map(p => p.card).filter((c): c is Card => c !== null);
    const hasCave = gameOptions.includeCaveCard && cardsInPlay.some(c => c.type === 'CAVE');
    let drawnCaveCard: Card | null = null;
    let finalCardsForCalc = [...cardsInPlay];

    if (hasCave) {
        if (deckCopy.length === 0) {
            deckCopy = shuffleDeck(discardCopy);
            discardCopy = [];
        }
        if (deckCopy.length > 0) {
            drawnCaveCard = deckCopy.pop()!;
            finalCardsForCalc.push(drawnCaveCard);
        }
    }
    
    const total = calculateTotal(finalCardsForCalc);
    setActualTotal(total);
    setCaveCard(drawnCaveCard);
    setDeck(deckCopy);
    setDiscardPile(discardCopy);

    const loser = currentDeclaration > total ? previousPlayer : currentPlayer;
    setRoundLoser(loser);

    let loserStillActive = false;
    const newPlayers = players.map(p => {
      if (p.id === loser.id) {
        const newLives = p.lives - 1;
        const isActive = newLives > 0;
        if (isActive) loserStillActive = true;
        return { ...p, lives: newLives, isActive };
      }
      return p;
    });
    setPlayers(newPlayers);
    
    const remainingPlayers = newPlayers.filter(p => p.isActive);
    if (remainingPlayers.length === 1) {
      setWinner(remainingPlayers[0]);
      setGameState(GameState.GameOver);
    } else {
      setGameState(GameState.RoundOver);
      const loserIndexInOriginalArray = players.findIndex(p => p.id === loser.id);
      if (loserStillActive) {
          setCurrentPlayerIndex(loserIndexInOriginalArray);
      } else {
          setCurrentPlayerIndex(getNextActivePlayerIndex(loserIndexInOriginalArray));
      }
    }
  }, [previousPlayer, currentPlayer, activePlayers, players, currentDeclaration, getNextActivePlayerIndex, deck, discardPile, gameOptions]);

  const nextRound = useCallback(() => {
    const prevRoundCards = players.map(p => p.card).filter((c): c is Card => c !== null);
    if (caveCard) {
      prevRoundCards.push(caveCard);
    }

    const hasNight = gameOptions.includeNightCard && prevRoundCards.some(c => c.type === 'NIGHT');
    
    let playersForNextRound: Player[];
    let newDeck = [...deck];
    let newDiscard = [...discardPile];

    if (hasNight) {
      // Night card effect: Return cards to deck, don't update personal discards
      newDeck.push(...prevRoundCards);
      newDeck = shuffleDeck(newDeck);
      playersForNextRound = [...players]; // Use players as is, without updating their discard piles
    } else {
      // Normal round: Add cards to personal and main discard piles
      newDiscard.push(...prevRoundCards);
      playersForNextRound = players.map(p => {
        if (p.card) {
            return { ...p, discardPile: [...p.discardPile, p.card] };
        }
        return p;
      });
    }

    const { updatedPlayers, updatedDeck, updatedDiscard } = dealCards(playersForNextRound, newDeck, newDiscard);
    
    setPlayers(updatedPlayers);
    setDeck(updatedDeck);
    setDiscardPile(updatedDiscard);

    setCurrentDeclaration(0);
    setPreviousPlayerIndex(null);
    setRoundLoser(null);
    setActualTotal(null);
    setCaveCard(null);
    setGameState(GameState.Playing);
  }, [players, dealCards, deck, discardPile, caveCard, gameOptions]);

  const resetGame = useCallback(() => {
    setPlayers([]);
    setGameState(GameState.Setup);
    setCurrentPlayerIndex(0);
    setPreviousPlayerIndex(null);
    setCurrentDeclaration(0);
    setWinner(null);
    setRoundLoser(null);
    setDeck([]);
    setDiscardPile([]);
    setActualTotal(null);
    setCaveCard(null);
    setIsGmMode(false);
    setGameOptions({ includeNightCard: true, includeCaveCard: true });
  }, []);



  const returnToSetup = useCallback(() => {
    setGameState(GameState.Setup);
  }, []);
  
  return {
    state: {
      players,
      gameState,
      currentPlayer: currentPlayer ?? null,
      previousPlayer,
      currentDeclaration,
      winner,
      roundLoser,
      actualTotal,
      caveCard,
      isGmMode,
      discardPile,
      gameOptions,
    },
    actions: {
      addPlayer,
      removePlayer,
      startGame,
      makeDeclaration,
      callCoyote,
      nextRound,
      resetGame,
      returnToSetup,
      toggleGmMode,
    },
  };
};