import { useEffect, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';

interface ShortcutHandler {
    key: string;
    ctrl?: boolean;
    meta?: boolean;
    shift?: boolean;
    description: string;
    handler: () => void;
}

/**
 * useKeyboardShortcuts — global keyboard shortcut system.
 *
 * Supports:
 *   g+d → Dashboard    g+e → Explore     g+p → Profile
 *   g+s → Settings     g+j → Journey     g+n → Notifications
 *   ?   → Help         Escape → Close modals
 *
 * Two-key combos use a 500ms timeout window (Vim-style "go" prefix).
 */
export function useKeyboardShortcuts() {
    const navigate = useNavigate();
    const pendingKey = useRef<string | null>(null);
    const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const goRoutes: Record<string, string> = {
        d: '/dashboard',
        e: '/explore',
        p: '/profile',
        s: '/settings',
        n: '/notifications',
        j: '/90-day-journey',
        a: '/achievements',
        m: '/matches',
        w: '/weekly-review',
        l: '/psychology-lab',
        t: '/triggers',
        i: '/insights',
        h: '/help',
    };

    const handleKeyDown = useCallback((e: KeyboardEvent) => {
        // Don't capture if user is typing in an input/textarea
        const target = e.target as HTMLElement;
        if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable) {
            return;
        }

        // Handle 'g' prefix for navigation
        if (pendingKey.current === 'g') {
            pendingKey.current = null;
            if (timeoutRef.current) clearTimeout(timeoutRef.current);

            const route = goRoutes[e.key];
            if (route) {
                e.preventDefault();
                navigate(route);
                return;
            }
        }

        // Start 'g' combo
        if (e.key === 'g' && !e.ctrlKey && !e.metaKey) {
            pendingKey.current = 'g';
            if (timeoutRef.current) clearTimeout(timeoutRef.current);
            timeoutRef.current = setTimeout(() => { pendingKey.current = null; }, 500);
            return;
        }

        // ? → Help
        if (e.key === '?' && !e.ctrlKey && !e.metaKey) {
            e.preventDefault();
            navigate('/help');
            return;
        }
    }, [navigate, goRoutes]);

    useEffect(() => {
        window.addEventListener('keydown', handleKeyDown);
        return () => {
            window.removeEventListener('keydown', handleKeyDown);
            if (timeoutRef.current) clearTimeout(timeoutRef.current);
        };
    }, [handleKeyDown]);
}

/** Get list of all shortcuts for display in help/cheatsheet */
export function getShortcutList(): ShortcutHandler[] {
    return [
        { key: '⌘ K', description: 'Open command palette', handler: () => { } },
        { key: 'g d', description: 'Go to Dashboard', handler: () => { } },
        { key: 'g e', description: 'Go to Explore', handler: () => { } },
        { key: 'g p', description: 'Go to Profile', handler: () => { } },
        { key: 'g s', description: 'Go to Settings', handler: () => { } },
        { key: 'g n', description: 'Go to Notifications', handler: () => { } },
        { key: 'g j', description: 'Go to Journey', handler: () => { } },
        { key: 'g a', description: 'Go to Achievements', handler: () => { } },
        { key: 'g m', description: 'Go to Matches', handler: () => { } },
        { key: 'g w', description: 'Go to Weekly Review', handler: () => { } },
        { key: 'g l', description: 'Go to Psychology Lab', handler: () => { } },
        { key: 'g t', description: 'Go to Trigger Map', handler: () => { } },
        { key: '?', description: 'Help Center', handler: () => { } },
        { key: 'Esc', description: 'Close modals', handler: () => { } },
    ];
}

export default useKeyboardShortcuts;
