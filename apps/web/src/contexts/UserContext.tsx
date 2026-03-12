import { createContext, useContext, useCallback, useEffect, useState, type ReactNode } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import api from '../lib/api';

// ─── Types ─────────────────────────────────────────────
export type Tier = 'BRONZE' | 'SILVER' | 'GOLD' | 'PLATINUM' | 'DIAMOND';

export interface UserProfile {
    id: string;
    name: string;
    initials: string;
    email: string;
    avatar?: string;
    joinedAt: string;
    role?: 'USER' | 'ADMIN';
}

export interface UserStats {
    score: number;
    tier: Tier;
    streak: number;
    longestStreak: number;
    daysOnMirror: number;
    connections: number;
    reflections: number;
    weeklyGrowth: number;
}

export interface UserPreferences {
    pushNotifications: boolean;
    oracleReminders: boolean;
    weeklyDigest: boolean;
    matchAlerts: boolean;
    milestoneAlerts: boolean;
    aiPersonality: 'gentle' | 'direct' | 'philosophical';
    dailyReminderTime: string;
    theme: 'dark' | 'system';
}

export interface UserState {
    isAuthenticated: boolean;
    profile: UserProfile;
    stats: UserStats;
    preferences: UserPreferences;
}

interface UserContextType {
    user: UserState;
    login: (profile?: Partial<UserProfile>) => void;
    logout: () => void;
    hydrateFromAPI: () => Promise<void>;
    updateScore: (delta: number) => void;
    updateStreak: (streak: number) => void;
    updatePreferences: (prefs: Partial<UserPreferences>) => void;
    updateProfile: (profile: Partial<UserProfile>) => void;
    isAuthenticated: boolean;
    isAdmin: boolean;
    isHydrating: boolean;
}

// ─── Defaults ──────────────────────────────────────────
const DEFAULT_PROFILE: UserProfile = {
    id: '',
    name: 'User',
    initials: 'U',
    email: '',
    joinedAt: new Date().toISOString(),
    role: 'USER',
};

const DEFAULT_STATS: UserStats = {
    score: 0,
    tier: 'BRONZE',
    streak: 0,
    longestStreak: 0,
    daysOnMirror: 0,
    connections: 0,
    reflections: 0,
    weeklyGrowth: 0,
};

const DEFAULT_PREFS: UserPreferences = {
    pushNotifications: true,
    oracleReminders: true,
    weeklyDigest: true,
    matchAlerts: true,
    milestoneAlerts: true,
    aiPersonality: 'philosophical',
    dailyReminderTime: '09:00',
    theme: 'dark',
};

const DEFAULT_STATE: UserState = {
    isAuthenticated: false,
    profile: DEFAULT_PROFILE,
    stats: DEFAULT_STATS,
    preferences: DEFAULT_PREFS,
};

function getTierFromScore(score: number): Tier {
    if (score >= 95) return 'DIAMOND';
    if (score >= 85) return 'PLATINUM';
    if (score >= 70) return 'GOLD';
    if (score >= 50) return 'SILVER';
    return 'BRONZE';
}

// ─── Context ───────────────────────────────────────────
const UserContext = createContext<UserContextType | null>(null);

export function UserProvider({ children }: { children: ReactNode }) {
    const [state, setState] = useLocalStorage<UserState>('user-state', DEFAULT_STATE);
    const [isHydrating, setIsHydrating] = useState(false);

    // Hydrate user data from the API
    const hydrateFromAPI = useCallback(async () => {
        const token = localStorage.getItem('mirror:auth-token');
        if (!token) return;

        setIsHydrating(true);
        try {
            const res = await api.get('/auth/me');
            const u = res.data;
            setState(prev => ({
                ...prev,
                isAuthenticated: true,
                profile: {
                    ...prev.profile,
                    id: u.id,
                    name: u.firstName || u.email?.split('@')[0] || 'User',
                    initials: (u.firstName || u.email?.[0] || 'U').substring(0, 2).toUpperCase(),
                    email: u.email,
                    role: u.role || 'USER',
                },
                stats: {
                    ...prev.stats,
                    score: u.authenticityScore ?? prev.stats.score,
                    tier: u.tier || getTierFromScore(u.authenticityScore ?? prev.stats.score),
                    streak: u.streakDays ?? prev.stats.streak,
                    daysOnMirror: u.daysOnMirror ?? prev.stats.daysOnMirror,
                    reflections: u.totalAnswered ?? prev.stats.reflections,
                },
            }));
        } catch {
            // Token invalid — clear auth
            localStorage.removeItem('mirror:auth-token');
            setState(prev => ({ ...prev, isAuthenticated: false, profile: DEFAULT_PROFILE }));
        } finally {
            setIsHydrating(false);
        }
    }, [setState]);

    // On mount, if token exists, auto-hydrate from API
    useEffect(() => {
        const token = localStorage.getItem('mirror:auth-token');
        if (token && !state.isAuthenticated) {
            hydrateFromAPI();
        }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const login = useCallback((profile?: Partial<UserProfile>) => {
        setState(prev => ({
            ...prev,
            isAuthenticated: true,
            profile: { ...prev.profile, ...profile },
        }));
    }, [setState]);

    const logout = useCallback(() => {
        localStorage.removeItem('mirror:auth-token');
        setState(DEFAULT_STATE);
    }, [setState]);

    const updateScore = useCallback((delta: number) => {
        setState(prev => {
            const newScore = Math.max(0, Math.min(100, prev.stats.score + delta));
            return {
                ...prev,
                stats: {
                    ...prev.stats,
                    score: newScore,
                    tier: getTierFromScore(newScore),
                },
            };
        });
    }, [setState]);

    const updateStreak = useCallback((streak: number) => {
        setState(prev => ({
            ...prev,
            stats: {
                ...prev.stats,
                streak,
                longestStreak: Math.max(streak, prev.stats.longestStreak),
            },
        }));
    }, [setState]);

    const updatePreferences = useCallback((prefs: Partial<UserPreferences>) => {
        setState(prev => ({
            ...prev,
            preferences: { ...prev.preferences, ...prefs },
        }));
    }, [setState]);

    const updateProfile = useCallback((profile: Partial<UserProfile>) => {
        setState(prev => ({
            ...prev,
            profile: { ...prev.profile, ...profile },
        }));
    }, [setState]);

    const isAdmin = state.profile.role === 'ADMIN';

    return (
        <UserContext.Provider value={{
            user: state,
            login,
            logout,
            hydrateFromAPI,
            updateScore,
            updateStreak,
            updatePreferences,
            updateProfile,
            isAuthenticated: state.isAuthenticated,
            isAdmin,
            isHydrating,
        }}>
            {children}
        </UserContext.Provider>
    );
}

export function useUser(): UserContextType {
    const ctx = useContext(UserContext);
    if (!ctx) throw new Error('useUser must be used within <UserProvider>');
    return ctx;
}

export function useUserProfile() {
    const { user } = useUser();
    return user.profile;
}

export function useUserStats() {
    const { user } = useUser();
    return user.stats;
}

export function useUserPreferences() {
    const { user } = useUser();
    return user.preferences;
}
