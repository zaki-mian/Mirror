import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ArrowRight } from 'lucide-react';

interface CommandItem {
    label: string;
    route: string;
    category: string;
    keywords: string;
}

const ALL_COMMANDS: CommandItem[] = [
    // Core
    { label: 'Dashboard', route: '/dashboard', category: 'Core', keywords: 'home main' },
    { label: 'Explore All Tools', route: '/explore', category: 'Core', keywords: 'browse features catalog' },
    { label: 'Oracle Sync', route: '/daily-sync', category: 'Core', keywords: 'daily question reflection' },
    { label: 'Profile', route: '/profile', category: 'Core', keywords: 'me account avatar' },
    { label: 'Settings', route: '/settings', category: 'Core', keywords: 'preferences notifications privacy' },
    // Psychology & Mind
    { label: 'Psychology Lab', route: '/psychology-lab', category: 'Psychology', keywords: 'big five traits attachment cognitive biases' },
    { label: 'Cognitive Restructuring', route: '/cognitive-restructuring', category: 'Psychology', keywords: 'cbt thought reframe beliefs' },
    { label: 'Archetypes', route: '/archetypes', category: 'Psychology', keywords: 'jungian shadow hero' },
    { label: 'EQ Score', route: '/eq-score', category: 'Psychology', keywords: 'emotional intelligence empathy' },
    { label: 'Personality DNA', route: '/personality-dna', category: 'Psychology', keywords: 'identity fingerprint visual' },
    { label: 'Enneagram Profile', route: '/enneagram', category: 'Psychology', keywords: 'type wing growth stress' },
    { label: 'Emotional Vocabulary', route: '/emotional-vocabulary', category: 'Psychology', keywords: 'feelings words granularity' },
    // Self-Discovery
    { label: 'Truth Mirror', route: '/truth-mirror', category: 'Discovery', keywords: 'perception reality gap contradiction' },
    { label: 'Daily Insight', route: '/daily-insight', category: 'Discovery', keywords: 'learn psychology cards' },
    { label: 'Shadow Work', route: '/shadow-work', category: 'Discovery', keywords: 'jungian repressed traits' },
    { label: 'Inner Critic', route: '/inner-critic', category: 'Discovery', keywords: 'voice judgment negative' },
    { label: 'Inner Dialogue', route: '/inner-dialogue', category: 'Discovery', keywords: 'future self letter past' },
    { label: 'Core Beliefs', route: '/core-beliefs', category: 'Discovery', keywords: 'deep beliefs drive' },
    { label: 'Self-Sabotage', route: '/self-sabotage', category: 'Discovery', keywords: 'undermining patterns unconscious' },
    { label: 'Self-Compassion', route: '/self-compassion', category: 'Discovery', keywords: 'kindness judgment neff' },
    // Behavior
    { label: 'Behavior Decoder', route: '/behavior-decoder', category: 'Behavior', keywords: 'response timing consistency lie' },
    { label: 'Trigger Map', route: '/triggers', category: 'Behavior', keywords: 'emotional triggers response' },
    { label: 'Coping Mechanisms', route: '/coping', category: 'Behavior', keywords: 'healthy unhealthy strategies' },
    { label: 'Projection Tracker', route: '/projections', category: 'Behavior', keywords: 'project others traits' },
    { label: 'Attachment Style', route: '/attachment', category: 'Behavior', keywords: 'secure anxious avoidant' },
    // Journaling
    { label: 'Soul Letters', route: '/soul-letters', category: 'Journal', keywords: 'anonymous messaging deep' },
    { label: 'Dream Journal', route: '/dreams', category: 'Journal', keywords: 'dreams symbols unconscious' },
    { label: 'Gratitude Vault', route: '/gratitude', category: 'Journal', keywords: 'thankful memories people' },
    { label: 'Resistance Journal', route: '/resistance', category: 'Journal', keywords: 'resist growth block' },
    { label: 'Life Chapters', route: '/life-chapters', category: 'Journal', keywords: 'narrative story weekly' },
    { label: 'Weekly Review', route: '/weekly-review', category: 'Journal', keywords: 'wins lessons intentions' },
    // Growth
    { label: 'Growth Challenges', route: '/challenges', category: 'Growth', keywords: 'comfort zone push' },
    { label: 'Habit Tracker', route: '/habits', category: 'Growth', keywords: 'micro habits streak' },
    { label: 'Values Hierarchy', route: '/values', category: 'Growth', keywords: 'priorities ranking true' },
    { label: 'Vulnerability Index', route: '/vulnerability', category: 'Growth', keywords: 'openness emotional areas' },
    { label: 'Forgiveness Lab', route: '/forgiveness', category: 'Growth', keywords: 'forgive self others' },
    { label: 'Peak Experiences', route: '/peak-experiences', category: 'Growth', keywords: 'flow transcendent alive' },
    { label: 'Life Purpose', route: '/life-purpose', category: 'Growth', keywords: 'mission meaning purpose' },
    // Wellness
    { label: 'Breathwork', route: '/breathwork', category: 'Wellness', keywords: 'breathing guided animated' },
    { label: 'Regulation Toolkit', route: '/regulation', category: 'Wellness', keywords: 'dbt skills emotions manage' },
    { label: 'Mindfulness Timer', route: '/mindfulness', category: 'Wellness', keywords: 'meditation present moment' },
    { label: 'Somatic Map', route: '/somatic', category: 'Wellness', keywords: 'body emotion felt sense' },
    { label: 'Energy Audit', route: '/energy', category: 'Wellness', keywords: 'drain energize battery' },
    { label: 'Emotional Timeline', route: '/emotional-timeline', category: 'Wellness', keywords: 'mood tracking graph' },
    { label: 'Fear Inventory', route: '/fears', category: 'Wellness', keywords: 'fear deep origin control' },
    // Connection
    { label: 'Soul Matches', route: '/matches', category: 'Connection', keywords: 'match resonate connect' },
    { label: 'Relationship Map', route: '/relationships', category: 'Connection', keywords: 'conflict love language' },
    { label: 'Compatibility Dive', route: '/compatibility', category: 'Connection', keywords: 'deep match analysis' },
    { label: 'Community Reflections', route: '/community', category: 'Connection', keywords: 'shared wisdom anonymous' },
    { label: 'Boundary Map', route: '/boundaries', category: 'Connection', keywords: 'strong porous rigid' },
    // Assessment
    { label: 'Life Scorecard', route: '/life-scorecard', category: 'Assessment', keywords: 'satisfaction domains gap' },
    { label: 'Mortality Meditation', route: '/memento-mori', category: 'Assessment', keywords: 'death stoic legacy' },
    { label: 'Philosophy Garden', route: '/philosophy-garden', category: 'Assessment', keywords: 'thought experiment stoicism' },
    { label: 'Rituals', route: '/rituals', category: 'Assessment', keywords: 'gratitude meditation evening review' },
    // Other
    { label: 'Soul Constellation', route: '/network', category: 'Core', keywords: 'trust graph network stars' },
    { label: 'Achievements', route: '/achievements', category: 'Core', keywords: 'badges milestones unlock' },
    { label: 'Leaderboard', route: '/leaderboard', category: 'Core', keywords: 'rank tier top' },
    { label: 'Notifications', route: '/notifications', category: 'Core', keywords: 'alerts activity feed' },
    { label: 'Vouch', route: '/vouch', category: 'Core', keywords: 'trust verify reputation' },
];

export function CommandPalette() {
    const [open, setOpen] = useState(false);
    const [query, setQuery] = useState('');
    const [selectedIndex, setSelectedIndex] = useState(0);
    const inputRef = useRef<HTMLInputElement>(null);
    const navigate = useNavigate();

    // Cmd+K / Ctrl+K toggle
    useEffect(() => {
        const handler = (e: KeyboardEvent) => {
            if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
                e.preventDefault();
                setOpen(prev => !prev);
                setQuery('');
                setSelectedIndex(0);
            }
            if (e.key === 'Escape') {
                setOpen(false);
            }
        };
        window.addEventListener('keydown', handler);
        return () => window.removeEventListener('keydown', handler);
    }, []);

    useEffect(() => {
        if (open) {
            setTimeout(() => inputRef.current?.focus(), 50);
        }
    }, [open]);

    const filtered = query.trim()
        ? ALL_COMMANDS.filter(c =>
            c.label.toLowerCase().includes(query.toLowerCase()) ||
            c.keywords.toLowerCase().includes(query.toLowerCase()) ||
            c.category.toLowerCase().includes(query.toLowerCase())
        )
        : ALL_COMMANDS.slice(0, 8); // Show top 8 when no query

    useEffect(() => {
        setSelectedIndex(0);
    }, [query]);

    const handleSelect = (route: string) => {
        setOpen(false);
        setQuery('');
        navigate(route);
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'ArrowDown') {
            e.preventDefault();
            setSelectedIndex(i => Math.min(i + 1, filtered.length - 1));
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            setSelectedIndex(i => Math.max(i - 1, 0));
        } else if (e.key === 'Enter' && filtered[selectedIndex]) {
            handleSelect(filtered[selectedIndex].route);
        }
    };

    return (
        <AnimatePresence>
            {open && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setOpen(false)}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
                    />
                    {/* Palette */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: -20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: -20 }}
                        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                        className="fixed top-[15%] left-1/2 -translate-x-1/2 w-[90%] max-w-lg z-[101] rounded-2xl border border-white/[0.05] bg-[#0a0a1a]/95 backdrop-blur-xl shadow-[0_0_80px_rgba(99,102,241,0.15)] overflow-hidden"
                    >
                        {/* Search input */}
                        <div className="flex items-center gap-3 px-5 py-4 border-b border-white/[0.04]">
                            <Search className="w-4 h-4 text-white/20 shrink-0" />
                            <input
                                ref={inputRef}
                                type="text"
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                onKeyDown={handleKeyDown}
                                placeholder="Search tools, pages, features..."
                                className="flex-1 bg-transparent text-white text-sm placeholder:text-white/15 focus:outline-none"
                            />
                            <kbd className="text-[9px] text-white/15 border border-white/[0.05] rounded px-1.5 py-0.5 font-mono">ESC</kbd>
                        </div>

                        {/* Results */}
                        <div className="max-h-[360px] overflow-y-auto py-2">
                            {filtered.length === 0 ? (
                                <div className="px-5 py-8 text-center">
                                    <p className="text-white/15 text-sm">No results for &quot;{query}&quot;</p>
                                </div>
                            ) : (
                                filtered.map((item, i) => (
                                    <button
                                        key={item.route}
                                        onClick={() => handleSelect(item.route)}
                                        onMouseEnter={() => setSelectedIndex(i)}
                                        className={`w-full flex items-center gap-3 px-5 py-3 text-left transition-colors ${i === selectedIndex ? 'bg-indigo-500/10' : 'hover:bg-white/[0.03]'
                                            }`}
                                    >
                                        <div className="flex-1 min-w-0">
                                            <span className={`text-sm ${i === selectedIndex ? 'text-white' : 'text-white/40'}`}>
                                                {item.label}
                                            </span>
                                            <span className="text-[10px] text-white/15 ml-2">{item.category}</span>
                                        </div>
                                        {i === selectedIndex && <ArrowRight className="w-3.5 h-3.5 text-indigo-400 shrink-0" />}
                                    </button>
                                ))
                            )}
                        </div>

                        {/* Footer hint */}
                        <div className="px-5 py-3 border-t border-white/[0.04] flex items-center gap-4 text-[10px] text-white/15">
                            <span>↑↓ navigate</span>
                            <span>↵ open</span>
                            <span>esc close</span>
                            <span className="ml-auto">{ALL_COMMANDS.length} tools available</span>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
