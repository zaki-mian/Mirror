/**
 * analytics.ts — Pluggable event tracking for Mirror.
 *
 * In dev mode: logs to console with structured output.
 * In production: ready to connect to Mixpanel/PostHog/Amplitude.
 *
 * Usage:
 *   track('journal_saved', { wordCount: 142, mood: 'reflective' });
 *   track('page_view', { path: '/dashboard' });
 */

type EventProperties = Record<string, string | number | boolean | undefined>;

const IS_DEV = import.meta.env.DEV;

// ─── Core Track Function ───────────────────────────────
export function track(event: string, properties?: EventProperties): void {
    const timestamp = new Date().toISOString();
    const payload = {
        event,
        properties: {
            ...properties,
            timestamp,
            url: window.location.pathname,
            referrer: document.referrer || undefined,
        },
    };

    if (IS_DEV) {
        console.log(
            `%c[Mirror Analytics]%c ${event}`,
            'color: #818cf8; font-weight: bold;',
            'color: #e2e8f0;',
            payload.properties
        );
    }

    // Production provider hook:
    // if (window.posthog) window.posthog.capture(event, payload.properties);
    // if (window.mixpanel) window.mixpanel.track(event, payload.properties);
}

// ─── Predefined Events ────────────────────────────────
export const Events = {
    // Navigation
    PAGE_VIEW: 'page_view',
    FEATURE_OPENED: 'feature_opened',
    SEARCH_USED: 'search_used',
    SHORTCUT_USED: 'shortcut_used',

    // Core actions
    JOURNAL_SAVED: 'journal_saved',
    REFLECTION_COMPLETED: 'reflection_completed',
    ORACLE_SYNC: 'oracle_sync',
    MOOD_CHECKED: 'mood_checked',

    // Social
    MATCH_VIEWED: 'match_viewed',
    CONNECTION_MADE: 'connection_made',
    VOUCH_GIVEN: 'vouch_given',

    // Growth
    ACHIEVEMENT_UNLOCKED: 'achievement_unlocked',
    STREAK_CONTINUED: 'streak_continued',
    CHALLENGE_COMPLETED: 'challenge_completed',
    MILESTONE_REACHED: 'milestone_reached',

    // Settings
    PREFERENCE_CHANGED: 'preference_changed',
    THEME_CHANGED: 'theme_changed',
    NOTIFICATION_TOGGLED: 'notification_toggled',

    // Auth
    LOGIN: 'login',
    LOGOUT: 'logout',
    SIGNUP: 'signup',
} as const;

// ─── Page View Hook ─────────────────────────────────────
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export function usePageView() {
    const location = useLocation();

    useEffect(() => {
        track(Events.PAGE_VIEW, {
            path: location.pathname,
            search: location.search,
        });
    }, [location.pathname, location.search]);
}

// ─── Feature Tracking ───────────────────────────────────
export function trackFeatureUsed(featureName: string, properties?: EventProperties) {
    track(Events.FEATURE_OPENED, { feature: featureName, ...properties });
}

export function trackJournalSave(wordCount: number, type: string) {
    track(Events.JOURNAL_SAVED, { wordCount, type });
}

export function trackAchievement(achievementId: string, rarity: string) {
    track(Events.ACHIEVEMENT_UNLOCKED, { achievementId, rarity });
}
