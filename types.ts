export type CardType = 'NUMBER' | 'NIGHT' | 'CHIEF' | 'FOX' | 'CAVE';

export interface Card {
  value: number; // For calculation
  type: CardType;
  display: string; // For UI
  id: string; // Unique ID for keys
}

export interface Player {
  // FIX: Using string for ID to be compatible with Firestore document IDs.
  id: string;
  name:string;
  lives: number;
  isActive: boolean;
  card: Card | null;
  discardPile: Card[];
}

export enum GameState {
  Setup,
  Playing,
  Challenging,
  RoundOver,
  GameOver,
  // FIX: Add HowToPlay state to handle showing the rules view.
  HowToPlay,
}

export interface GameOptions {
  includeNightCard: boolean;
  includeCaveCard: boolean;
}

// FIX: Added Game and GameSession types to be used across the application.
// Represents the core game data, often fetched from the main game document.
export interface Game {
  id: string;
  gameState: GameState;
  currentPlayerId: string | null;
  previousPlayerId: string | null;
  currentDeclaration: number;
  winnerId: string | null;
  roundLoserId: string | null;
  actualTotal: number | null;
  caveCard: Card | null;
  discardPile: Card[];
  deck?: Card[];
  createdAt?: any;
  gameOptions: GameOptions;
}

// Represents the complete client-side state, including players and UI-specific data.
export interface GameSession extends Game {
  players: Player[];
  // client-only state
  isGmMode: boolean;
  myCard?: Card | null; // For player-specific view
}