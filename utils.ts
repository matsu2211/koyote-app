
import { GameSession } from './types';

export const serializeState = (state: GameSession): string => {
  try {
    const jsonString = JSON.stringify(state);
    // Correctly handle unicode characters before encoding to base64
    // by converting the string to a UTF-8 byte stream representation.
    const fixedString = unescape(encodeURIComponent(jsonString));
    const base64 = btoa(fixedString);
    // Make it URL-safe
    return base64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=/g, '');
  } catch (error) {
    console.error("Failed to serialize state:", error);
    return '';
  }
};

export const deserializeState = (encodedState: string): GameSession | null => {
  try {
    // Restore URL-safe characters
    let base64 = encodedState.replace(/-/g, '+').replace(/_/g, '/');
    // Add padding back
    while (base64.length % 4) {
        base64 += '=';
    }
    // Correctly handle unicode characters after decoding from base64
    const fixedString = atob(base64);
    const jsonString = decodeURIComponent(escape(fixedString));
    return JSON.parse(jsonString) as GameSession;
  } catch (error) {
    console.error("Failed to deserialize state:", error);
    return null;
  }
};