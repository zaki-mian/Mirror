import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Pin, PinOff, ChevronRight } from 'lucide-react';

interface FavoriteTool {
    label: string;
    route: string;
    emoji: string;
    category: string;
}

const ALL_TOOLS: FavoriteTool[] = [
    { label: 'Psychology Lab', route: '/psychology-lab', emoji: '🧠', category: 'Mind' },
    { label: 'Shadow Work', route: '/shadow-work', emoji: '🪞', category: 'Mind' },
    { label: 'Archetypes', route: '/archetypes', emoji: '🎭', category: 'Mind' },
    { label: 'EQ Score', route: '/eq-score', emoji: '📊', category: 'Mind' },
    { label: 'Cognitive Restructuring', route: '/cognitive-restructuring', emoji: '🔄', category: 'Mind' },
    { label: 'Truth Mirror', route: '/truth-mirror', emoji: '👁', category: 'Discovery' },
    { label: 'Personality DNA', route: '/personality-dna', emoji: '🧬', category: 'Discovery' },
    { label: 'Enneagram', route: '/enneagram', emoji: '🔵', category: 'Discovery' },
    { label: 'Core Beliefs', route: '/core-beliefs', emoji: '💎', category: 'Discovery' },
    { label: 'Values Hierarchy', route: '/values', emoji: '🎯', category: 'Discovery' },
    { label: 'Dream Journal', route: '/dreams', emoji: '🌙', category: 'Journal' },
    { label: 'Gratitude Vault', route: '/gratitude', emoji: '🎁', category: 'Journal' },
    { label: 'Soul Letters', route: '/soul-letters', emoji: '💌', category: 'Journal' },
    { label: 'Life Chapters', route: '/life-chapters', emoji: '📚', category: 'Journal' },
    { label: 'Inner Dialogue', route: '/inner-dialogue', emoji: '💬', category: 'Journal' },
    { label: 'Breathwork', route: '/breathwork', emoji: '🧘', category: 'Wellness' },
    { label: 'Mindfulness', route: '/mindfulness', emoji: '⏱️', category: 'Wellness' },
    { label: 'Somatic Map', route: '/somatic', emoji: '🫁', category: 'Wellness' },
    { label: 'Regulation', route: '/regulation', emoji: '🛡️', category: 'Wellness' },
    { label: 'Self-Compassion', route: '/self-compassion', emoji: '💗', category: 'Wellness' },
    { label: 'Growth Challenges', route: '/challenges', emoji: '🔥', category: 'Growth' },
    { label: 'Habit Tracker', route: '/habits', emoji: '📋', category: 'Growth' },
    { label: 'Life Purpose', route: '/life-purpose', emoji: '🧭', category: 'Growth' },
    { label: 'Fear Inventory', route: '/fears', emoji: '😨', category: 'Growth' },
    { label: 'Self-Sabotage', route: '/self-sabotage', emoji: '⚡', category: 'Behavior' },
    { label: 'Trigger Map', route: '/triggers', emoji: '⚡', category: 'Behavior' },
    { label: 'Coping Mechanisms', route: '/coping', emoji: '🧰', category: 'Behavior' },
    { label: 'Projection Tracker', route: '/projections', emoji: '📽️', category: 'Behavior' },
];

const STORAGE_KEY = 'mirror-favorites';

export function FavoriteTools() {
    const navigate = useNavigate();
    const [favorites, setFavorites] = useState<string[]>([]);
    const [showManager, setShowManager] = useState(false);

    // Load from localStorage
    useEffect(() => {
        try {
            const stored = localStorage.getItem(STORAGE_KEY);
            if (stored) {
                setFavorites(JSON.parse(stored));
            } else {
                // Default favorites
                setFavorites(['/psychology-lab', '/breathwork', '/gratitude', '/shadow-work', '/dreams']);
            }
        } catch {
            setFavorites(['/psychology-lab', '/breathwork', '/gratitude', '/shadow-work', '/dreams']);
        }
    }, []);

    // Save to localStorage
    useEffect(() => {
        if (favorites.length > 0) {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
        }
    }, [favorites]);

    const toggleFavorite = (route: string) => {
        setFavorites(prev =>
            prev.includes(route)
                ? prev.filter(r => r !== route)
                : [...prev, route].slice(0, 8) // max 8
        );
    };

    const favTools = ALL_TOOLS.filter(t => favorites.includes(t.route));

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-[2rem] border border-white/[0.04] bg-white/[0.015] backdrop-blur-xl p-7"
        >
            <div className="flex items-center justify-between mb-5">
                <div>
                    <h3 className="text-base font-light text-white tracking-tight">Pinned Tools</h3>
                    <p className="text-[10px] text-white/15 mt-0.5">Your go-to daily practices</p>
                </div>
                <button
                    onClick={() => setShowManager(!showManager)}
                    className="text-[10px] text-white/20 hover:text-white transition-colors flex items-center gap-1"
                >
                    {showManager ? <PinOff className="w-3 h-3" /> : <Pin className="w-3 h-3" />}
                    {showManager ? 'Done' : 'Edit'}
                </button>
            </div>

            {/* Active favorites */}
            <div className="grid grid-cols-4 md:grid-cols-5 gap-2 mb-2">
                {favTools.map(tool => (
                    <motion.button
                        key={tool.route}
                        whileHover={{ y: -2, scale: 1.03 }}
                        onClick={() => navigate(tool.route)}
                        className="p-3 rounded-xl border border-white/[0.04] bg-white/[0.01] hover:bg-white/[0.03] text-center transition-all group"
                    >
                        <span className="text-xl block mb-1.5">{tool.emoji}</span>
                        <span className="text-[9px] text-white/20 group-hover:text-white/40 transition-colors block truncate">{tool.label}</span>
                    </motion.button>
                ))}
                {favTools.length === 0 && (
                    <p className="col-span-full text-xs text-white/15 text-center py-4">Tap "Edit" to pin your favorite tools</p>
                )}
            </div>

            {/* Manager Dropdown */}
            <AnimatePresence>
                {showManager && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                    >
                        <div className="mt-4 pt-4 border-t border-white/[0.04]">
                            <p className="text-[10px] text-white/15 mb-3">Tap to pin/unpin (max 8)</p>
                            <div className="grid grid-cols-3 md:grid-cols-4 gap-2 max-h-48 overflow-y-auto">
                                {ALL_TOOLS.map(tool => {
                                    const isPinned = favorites.includes(tool.route);
                                    return (
                                        <button
                                            key={tool.route}
                                            onClick={() => toggleFavorite(tool.route)}
                                            className={`flex items-center gap-2 p-2 rounded-lg text-left transition-all text-xs ${isPinned
                                                ? 'bg-indigo-500/10 border border-indigo-500/20 text-indigo-300'
                                                : 'bg-white/[0.02] border border-white/[0.04] text-white/20 hover:text-white'
                                                }`}
                                        >
                                            <span className="text-sm">{tool.emoji}</span>
                                            <span className="truncate text-[10px]">{tool.label}</span>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Quick access hint */}
            {!showManager && favTools.length > 0 && (
                <button onClick={() => navigate('/explore')} className="flex items-center gap-1 text-[10px] text-white/15 hover:text-white/30 transition-colors mt-2 ml-auto">
                    All 60+ tools <ChevronRight className="w-2.5 h-2.5" />
                </button>
            )}
        </motion.div>
    );
}
