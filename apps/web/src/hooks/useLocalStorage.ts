import { useState, useCallback } from 'react';

/**
 * useLocalStorage — persistent state hook with type safety.
 * Reads from localStorage on mount, writes on every update.
 * Falls back to initialValue if key doesn't exist or parse fails.
 */
export function useLocalStorage<T>(key: string, initialValue: T): [T, (value: T | ((prev: T) => T)) => void, () => void] {
    const prefixedKey = `mirror:${key}`;

    const [storedValue, setStoredValue] = useState<T>(() => {
        try {
            const item = window.localStorage.getItem(prefixedKey);
            return item ? (JSON.parse(item) as T) : initialValue;
        } catch {
            return initialValue;
        }
    });

    const setValue = useCallback((value: T | ((prev: T) => T)) => {
        setStoredValue(prev => {
            const nextValue = value instanceof Function ? value(prev) : value;
            try {
                window.localStorage.setItem(prefixedKey, JSON.stringify(nextValue));
            } catch (e) {
                console.warn('[Mirror Storage] Failed to save:', e);
            }
            return nextValue;
        });
    }, [prefixedKey]);

    const removeValue = useCallback(() => {
        try {
            window.localStorage.removeItem(prefixedKey);
            setStoredValue(initialValue);
        } catch (e) {
            console.warn('[Mirror Storage] Failed to remove:', e);
        }
    }, [prefixedKey, initialValue]);

    return [storedValue, setValue, removeValue];
}

/**
 * Mirror data keys for consistent storage across the app:
 *
 * mirror:moral-compass-history  — Array of dilemma choices
 * mirror:trust-score             — Cached trust score object
 * mirror:journal-entries         — Truth Journal entries
 * mirror:favorites               — Favorite tool IDs
 * mirror:streak-data             — Daily activity streak
 * mirror:settings                — User preferences
 * mirror:welcome-completed       — Boolean, welcome flow done
 * mirror:onboarding-completed    — Boolean, onboarding done
 * mirror:dark-mode               — Boolean
 * mirror:daily-ritual-times      — { morning: string, evening: string }
 */

export default useLocalStorage;
