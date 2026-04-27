
import { useState, useEffect, useCallback } from 'react';
import { db } from '../firebase';
import {
  doc,
  collection,
  onSnapshot,
  writeBatch,
  getDocs,
  deleteDoc,
  updateDoc,
  setDoc,
  getDoc,
  serverTimestamp,
  runTransaction,
} from 'firebase/firestore';
import { Game, GameState, Player, Card, GameSession, GameOptions } from '../types';
import { createDeck, shuffleDeck, calculateTotal } from '../logic/gameLogic';

const INITIAL_LIVES = 3;

export const useGameSync = (gameId: string, playerId?: string) => {
  const [state, setState] = useState<GameSession | null>(null);

  useEffect(() => {
    if (!gameId) return;

    // Listen to the main game document
    const gameDocRef = doc(db, 'games', gameId);
    const unsubscribeGame = onSnapshot(gameDocRef, (docSnap) => {
      if (docSnap.exists()) {
        const gameData = { id: docSnap.id, ...docSnap.data() } as Game;
        // Update game-related parts of the state, preserving client-side parts
        setState(prevState => ({
          ...(prevState || { // Provide a default structure if state is null
            players: [],
            isGmMode: false,
            myCard: null,
            // Provide default game options
            gameOptions: { includeNightCard: true, includeCaveCard: true },
          }),
          ...gameData,
          // For backward compatibility with existing game data
          gameOptions: gameData.gameOptions || { includeNightCard: true, includeCaveCard: true },
        }));
      } else {
        console.error("Game not found!");
        setState(null);
      }
    });

    // Listen to the players subcollection
    const playersColRef = collection(db, 'games', gameId, 'players');
    const unsubscribePlayers = onSnapshot(playersColRef, (querySnapshot) => {
      const playersData = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Player));
      // Update only the players list to avoid race conditions
      setState(prevState => {
        if (!prevState) return null; // Don't create state if game doc hasn't loaded yet
        return { ...prevState, players: playersData };
      });
    });

    // If it's a player view, listen to my own card
    let unsubscribeCard: (() => void) | undefined;
    if (playerId) {
        const myCardDocRef = doc(db, 'games', gameId, 'players', playerId, 'private', 'hand');
        unsubscribeCard = onSnapshot(myCardDocRef, (docSnap) => {
            const card = docSnap.exists() ? (docSnap.data().card as Card) : null;
            // Update only myCard to avoid race conditions
            setState(prevState => {
                if (!prevState) return null;
                return { ...prevState, myCard: card };
            });
        });
    }


    return () => {
      unsubscribeGame();
      unsubscribePlayers();
      if(unsubscribeCard) unsubscribeCard();
    };
  }, [gameId, playerId]);

  const toggleGmMode = useCallback(() => {
    setState(prevState => prevState ? { ...prevState, isGmMode: !prevState.isGmMode } : null)
  }, []);

  const addPlayer = useCallback(async (name: string) => {
    if (!name.trim()) return;

    const gameDocRef = doc(db, 'games', gameId);
    const gameSnap = await getDoc(gameDocRef);
    if (!gameSnap.exists()) {
      console.error("Cannot add player, game does not exist.");
      return;
    }
    const currentGameState = gameSnap.data().gameState;

    // If game is in progress, run a transaction to deal a card
    if (currentGameState === GameState.Playing || currentGameState === GameState.RoundOver) {
        try {
            await runTransaction(db, async (transaction) => {
                const txGameSnap = await transaction.get(gameDocRef);
                if (!txGameSnap.exists()) throw "Game document does not exist!";

                let deck: Card[] = txGameSnap.data().deck || [];
                let mainDiscard: Card[] = txGameSnap.data().discardPile || [];

                if (deck.length === 0) {
                    deck = shuffleDeck(mainDiscard);
                    mainDiscard = [];
                }

                if (deck.length === 0) {
                    throw new Error("No cards left in deck or discard pile to deal.");
                }

                const newCard = deck.pop()!;
                
                const newPlayerRef = doc(collection(db, 'games', gameId, 'players'));
                transaction.set(newPlayerRef, {
                    name: name.trim(),
                    lives: INITIAL_LIVES,
                    isActive: true,
                    card: newCard, // for GM view
                    discardPile: []
                });
                
                const privateHandRef = doc(db, 'games', gameId, 'players', newPlayerRef.id, 'private', 'hand');
                transaction.set(privateHandRef, { card: newCard });

                transaction.update(gameDocRef, { deck, discardPile: mainDiscard });
            });
        } catch (e) {
            console.error("Failed to add player mid-game:", e);
            alert("プレイヤーの追加に失敗しました。山札にカードがありません。");
        }
    } else { // In Setup or other states
        const newPlayerRef = doc(collection(db, 'games', gameId, 'players'));
        await setDoc(newPlayerRef, {
            name: name.trim(),
            lives: INITIAL_LIVES,
            isActive: true,
            card: null,
            discardPile: []
        });
    }
  }, [gameId]);

  const removePlayer = useCallback(async (pId: string) => {
    await deleteDoc(doc(db, 'games', gameId, 'players', pId));
  }, [gameId]);
  
  const startGame = useCallback(async (options: GameOptions) => {
    if (!state || state.players.length < 2) return;

    const initialDeck = shuffleDeck(createDeck(options));
    const batch = writeBatch(db);

    // Reset all players
    state.players.forEach(p => {
        const playerRef = doc(db, 'games', gameId, 'players', p.id);
        const card = initialDeck.pop()!;
        batch.update(playerRef, {
            lives: INITIAL_LIVES,
            isActive: true,
            discardPile: [],
            card: card, // for GM view
        });
        const privateHandRef = doc(db, 'games', gameId, 'players', p.id, 'private', 'hand');
        batch.set(privateHandRef, { card });
    });

    // Update game doc
    const gameDocRef = doc(db, 'games', gameId);
    const startingPlayerIndex = Math.floor(Math.random() * state.players.length);
    batch.update(gameDocRef, {
        gameState: GameState.Playing,
        currentPlayerId: state.players[startingPlayerIndex].id,
        currentDeclaration: 0,
        previousPlayerId: null,
        roundLoserId: null,
        winnerId: null,
        caveCard: null,
        discardPile: [],
        deck: initialDeck, // Store remaining deck server-side
        gameOptions: options,
    });
    
    await batch.commit();
  }, [gameId, state]);

  const makeDeclaration = useCallback(async (value: number) => {
    if (!state || !state.currentPlayerId) return;

    const activePlayers = state.players.filter(p => p.isActive);
    const currentPlayerIndex = activePlayers.findIndex(p => p.id === state.currentPlayerId);
    if (currentPlayerIndex === -1) return; // Current player not found or inactive
    const nextPlayerIndex = (currentPlayerIndex + 1) % activePlayers.length;
    
    await updateDoc(doc(db, 'games', gameId), {
        currentDeclaration: value,
        previousPlayerId: state.currentPlayerId,
        currentPlayerId: activePlayers[nextPlayerIndex].id,
    });
  }, [gameId, state]);

  const callCoyote = useCallback(async () => {
    if (!state || !state.previousPlayerId || !state.currentPlayerId) return;
    
    const batch = writeBatch(db);
    const gameDocRef = doc(db, 'games', gameId);
    
    // This logic MUST be in a transaction or cloud function for production.
    // For this app, we do a less safe client-side calculation.
    try {
      const cardsInPlay: Card[] = [];
      for(const player of state.players) {
          if (player.isActive && player.card) {
              cardsInPlay.push(player.card);
          }
      }
      
      const gameSnap = await getDoc(gameDocRef);
      if (!gameSnap.exists()) throw "Game not found";

      let deck: Card[] = gameSnap.data().deck || [];
      let mainDiscard: Card[] = gameSnap.data().discardPile || [];
      
      const hasCave = state.gameOptions.includeCaveCard && cardsInPlay.some(c => c.type === 'CAVE');
      let drawnCaveCard: Card | null = null;
      let finalCardsForCalc = [...cardsInPlay];

      if (hasCave) {
          if (deck.length === 0) {
              deck = shuffleDeck(mainDiscard);
              mainDiscard = [];
          }
          if (deck.length > 0) {
              drawnCaveCard = deck.pop()!;
              finalCardsForCalc.push(drawnCaveCard);
          }
      }

      const total = calculateTotal(finalCardsForCalc);
      const loserId = state.currentDeclaration > total ? state.previousPlayerId : state.currentPlayerId;

      let loserStillActive = false;
      const loserPlayerDoc = state.players.find(p => p.id === loserId);

      if(loserPlayerDoc){
          const newLives = loserPlayerDoc.lives - 1;
          loserStillActive = newLives > 0;
          const loserRef = doc(db, 'games', gameId, 'players', loserId);
          batch.update(loserRef, { lives: newLives, isActive: loserStillActive });
      }
      
      const activePlayersAfterLifeLoss = state.players.filter(p => {
          if (p.id === loserId) return loserStillActive;
          return p.isActive;
      });

      if (activePlayersAfterLifeLoss.length <= 1) {
          batch.update(gameDocRef, {
              gameState: GameState.GameOver,
              winnerId: activePlayersAfterLifeLoss[0]?.id || null,
              actualTotal: total,
              caveCard: drawnCaveCard,
              roundLoserId: loserId,
              deck, // update deck state
          });
      } else {
          const activePlayers = state.players.filter(p => p.isActive);
          const loserIndex = activePlayers.findIndex(p => p.id === loserId);
          let nextPlayerId = state.currentPlayerId; // fallback
          if (loserStillActive) {
              nextPlayerId = loserId;
          } else if (loserIndex !== -1) {
              // Find the next active player in sequence from the original list
               let searchIndex = state.players.findIndex(p => p.id === loserId);
               if(searchIndex !== -1){
                 for(let i=1; i<state.players.length; i++){
                    let nextIdx = (searchIndex + i) % state.players.length;
                    let nextP = state.players[nextIdx];
                    if(nextP.isActive && nextP.id !== loserId){
                      nextPlayerId = nextP.id;
                      break;
                    }
                 }
               }
          }
          
          batch.update(gameDocRef, {
              gameState: GameState.RoundOver,
              roundLoserId: loserId,
              actualTotal: total,
              caveCard: drawnCaveCard,
              currentPlayerId: nextPlayerId, // Next round starts with the loser (or next active)
              deck: deck
          });
      }
      await batch.commit();
    } catch (e) {
      console.error("Error calling coyote:", e);
    }
  }, [gameId, state]);

  const nextRound = useCallback(async () => {
    if (!state) return;
    
    const batch = writeBatch(db);
    const gameDocRef = doc(db, 'games', gameId);
    const gameSnap = await getDoc(gameDocRef);
    if (!gameSnap.exists()) return;

    let deck: Card[] = gameSnap.data().deck || [];
    let mainDiscard: Card[] = gameSnap.data().discardPile || [];

    // Collect all cards from the previous round
    const prevRoundCards: Card[] = [];
    state.players.forEach(p => {
        if (p.card) prevRoundCards.push(p.card);
    });
    if (state.caveCard) prevRoundCards.push(state.caveCard);

    const hasNight = state.gameOptions.includeNightCard && prevRoundCards.some(c => c.type === 'NIGHT');
    
    if (hasNight) {
        deck.push(...prevRoundCards);
        deck = shuffleDeck(deck);
    } else {
        mainDiscard.push(...prevRoundCards);
        state.players.forEach(p => {
            if(p.card) {
                const playerRef = doc(db, 'games', gameId, 'players', p.id);
                batch.update(playerRef, {
                    discardPile: [...p.discardPile, p.card]
                });
            }
        });
    }
    
    // Deal new cards
    const activePlayers = state.players.filter(p => p.isActive);
    activePlayers.forEach(p => {
        if (deck.length === 0) {
            deck = shuffleDeck(mainDiscard);
            mainDiscard = [];
        }
        const card = deck.length > 0 ? deck.pop()! : null;
        const privateHandRef = doc(db, 'games', gameId, 'players', p.id, 'private', 'hand');
        batch.set(privateHandRef, { card });
        const playerRef = doc(db, 'games', gameId, 'players', p.id);
        batch.update(playerRef, { card: card }); // for GM view
    });

    batch.update(gameDocRef, {
        gameState: GameState.Playing,
        currentDeclaration: 0,
        previousPlayerId: null,
        roundLoserId: null,
        actualTotal: null,
        caveCard: null,
        discardPile: mainDiscard,
        deck: deck
    });

    await batch.commit();

  }, [gameId, state]);

  const resetGame = useCallback(async () => {
      const gameDocRef = doc(db, 'games', gameId);
      await updateDoc(gameDocRef, {
          gameState: GameState.Setup,
          winnerId: null,
          roundLoserId: null,
      });
  }, [gameId]);

  const returnToSetup = useCallback(async () => {
    await updateDoc(doc(db, 'games', gameId), { gameState: GameState.Setup });
  }, [gameId]);

  const showRules = useCallback(async () => {
    await updateDoc(doc(db, 'games', gameId), { gameState: GameState.HowToPlay });
  }, [gameId]);

  const hideRules = useCallback(async () => {
    await updateDoc(doc(db, 'games', gameId), { gameState: GameState.Setup });
  }, [gameId]);

  return {
    state,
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
      showRules,
      hideRules,
      addPlayerMidGame: addPlayer,
    },
  };
};
