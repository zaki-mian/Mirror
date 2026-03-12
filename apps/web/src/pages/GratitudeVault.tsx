import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Gem, Heart, Plus, Send, Star, Calendar, Sparkles } from 'lucide-react';

interface GratitudeEntry {
    id: string;
    date: string;
    category: 'person' | 'moment' | 'growth' | 'simple';
    title: string;
    content: string;
    depth: 'surface' | 'deep' | 'transformative';
}

const ENTRIES: GratitudeEntry[] = [
    { id: '1', date: 'Today', category: 'person', title: 'My mother\'s patience', content: 'She never once told me my dreams were unrealistic. Not even the absurd ones. She just said "okay" and asked what I needed. I didn\'t appreciate that until I met people whose parents told them to "be realistic." Her quiet faith in me built something in me that I\'m only now recognizing as foundational.', depth: 'transformative' },
    { id: '2', date: 'Yesterday', category: 'moment', title: 'The 3 AM silence', content: 'I woke up at 3 AM and instead of reaching for my phone, I just... lay there. In the silence. And for the first time in months, my mind was quiet. No anxiety. No planning. Just existence. I\'m grateful for that 4 minutes of peace.', depth: 'deep' },
    { id: '3', date: 'Feb 21', category: 'growth', title: 'The argument that changed me', content: 'Grateful for that fight with my best friend last year. The one where they told me I was being selfish. It destroyed me at the time. But they were right. That confrontation — their willingness to risk the friendship for my growth — was one of the most loving things anyone has done for me.', depth: 'transformative' },
    { id: '4', date: 'Feb 20', category: 'simple', title: 'Hot coffee, cold morning', content: 'The way the steam rises from a fresh cup on a cold morning. The warmth in my hands. The first sip. We overlook these things. But this tiny daily ritual is a gift I rarely acknowledge.', depth: 'surface' },
    { id: '5', date: 'Feb 19', category: 'person', title: 'A stranger\'s kindness', content: 'The barista who remembered my name after only two visits. Such a small thing. But in a city where I often feel invisible, being remembered by a stranger felt like an anchor. Proof that I exist in someone else\'s consciousness.', depth: 'deep' },
];

const CATEGORIES: { key: GratitudeEntry['category']; label: string; emoji: string; color: string }[] = [
    { key: 'person', label: 'People', emoji: '👤', color: 'text-pink-400' },
    { key: 'moment', label: 'Moments', emoji: '✨', color: 'text-indigo-400' },
    { key: 'growth', label: 'Growth', emoji: '🌱', color: 'text-emerald-400' },
    { key: 'simple', label: 'Simple Joy', emoji: '☕', color: 'text-amber-400' },
];

const DEPTH_BADGES: Record<string, { label: string; color: string; bg: string }> = {
    surface: { label: 'Surface', color: 'text-white/30', bg: 'bg-white/[0.03]' },
    deep: { label: 'Deep', color: 'text-indigo-400', bg: 'bg-indigo-500/10' },
    transformative: { label: 'Transformative', color: 'text-amber-400', bg: 'bg-amber-500/10' },
};

export default function GratitudeVault() {
    const navigate = useNavigate();
    const [tab, setTab] = useState<'vault' | 'write'>('vault');
    const [filter, setFilter] = useState<GratitudeEntry['category'] | 'all'>('all');
    const [newEntry, setNewEntry] = useState({ title: '', content: '', category: 'moment' as GratitudeEntry['category'] });
    const [saved, setSaved] = useState(false);

    const filtered = filter === 'all' ? ENTRIES : ENTRIES.filter(e => e.category === filter);

    const handleSave = () => { if (newEntry.content.trim()) { setSaved(true); setTimeout(() => { setSaved(false); setNewEntry({ title: '', content: '', category: 'moment' }); }, 2000); } };

    return (
        <div className="min-h-screen bg-[#020108] text-white font-sans relative overflow-x-hidden">
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-20%] right-[-10%] w-[50%] h-[50%] bg-amber-950/10 rounded-full blur-[160px]" />
            </div>

            <div className="relative z-10 max-w-2xl mx-auto px-6 md:px-12 py-8">
                <header className="flex items-center gap-4 mb-8">
                    <motion.button whileHover={{ scale: 1.1, x: -3 }} onClick={() => navigate('/dashboard')}
                        className="p-2 rounded-xl bg-white/[0.03] border border-white/[0.04] hover:bg-white/[0.05] transition-colors">
                        <ArrowLeft className="w-5 h-5 text-white/30" />
                    </motion.button>
                    <div className="flex-1">
                        <h1 className="text-2xl font-[200] text-white tracking-tight">Gratitude Vault</h1>
                        <p className="text-xs text-white/20 mt-0.5">Deep appreciation — beyond "I\'m thankful for..."</p>
                    </div>
                    <Gem className="w-6 h-6 text-amber-400/40" />
                </header>

                {/* Stats */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                    className="grid grid-cols-3 gap-3 mb-6">
                    <div className="rounded-2xl border border-white/[0.04] bg-white/[0.015] p-4 text-center">
                        <p className="text-xl font-light text-white">{ENTRIES.length}</p>
                        <p className="text-[10px] text-white/20 uppercase tracking-wider">Entries</p>
                    </div>
                    <div className="rounded-2xl border border-white/[0.04] bg-white/[0.015] p-4 text-center">
                        <p className="text-xl font-light text-amber-400">{ENTRIES.filter(e => e.depth === 'transformative').length}</p>
                        <p className="text-[10px] text-white/20 uppercase tracking-wider">Transformative</p>
                    </div>
                    <div className="rounded-2xl border border-white/[0.04] bg-white/[0.015] p-4 text-center">
                        <p className="text-xl font-light text-emerald-400">5</p>
                        <p className="text-[10px] text-white/20 uppercase tracking-wider">Day Streak</p>
                    </div>
                </motion.div>

                {/* Tabs */}
                <div className="flex gap-2 mb-6">
                    <button onClick={() => setTab('vault')}
                        className={`flex-1 py-2.5 rounded-xl text-xs font-medium flex items-center justify-center gap-1.5 transition-all ${tab === 'vault' ? 'bg-amber-500/10 text-amber-300 border border-amber-500/20' : 'bg-white/[0.02] text-white/20 border border-white/[0.04]'}`}>
                        <Star className="w-3 h-3" /> Vault
                    </button>
                    <button onClick={() => setTab('write')}
                        className={`flex-1 py-2.5 rounded-xl text-xs font-medium flex items-center justify-center gap-1.5 transition-all ${tab === 'write' ? 'bg-amber-500/10 text-amber-300 border border-amber-500/20' : 'bg-white/[0.02] text-white/20 border border-white/[0.04]'}`}>
                        <Plus className="w-3 h-3" /> New Entry
                    </button>
                </div>

                <AnimatePresence mode="wait">
                    {tab === 'vault' ? (
                        <motion.div key="vault" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                            {/* Category Filter */}
                            <div className="flex gap-2 mb-4 overflow-x-auto">
                                <button onClick={() => setFilter('all')}
                                    className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-[0.15em] transition-all whitespace-nowrap ${filter === 'all' ? 'bg-white/[0.05] text-white' : 'bg-white/[0.02] text-white/20'}`}>
                                    All
                                </button>
                                {CATEGORIES.map(cat => (
                                    <button key={cat.key} onClick={() => setFilter(cat.key)}
                                        className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-[0.15em] transition-all whitespace-nowrap ${filter === cat.key ? 'bg-white/[0.05] text-white' : 'bg-white/[0.02] text-white/20'}`}>
                                        {cat.emoji} {cat.label}
                                    </button>
                                ))}
                            </div>

                            <div className="space-y-3">
                                {filtered.map((entry, i) => {
                                    const depthBadge = DEPTH_BADGES[entry.depth];
                                    const cat = CATEGORIES.find(c => c.key === entry.category);
                                    return (
                                        <motion.div key={entry.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: i * 0.05 }}
                                            className="rounded-2xl border border-white/[0.04] bg-white/[0.015] p-6">
                                            <div className="flex items-center gap-2 mb-2">
                                                <Calendar className="w-3 h-3 text-white/15" />
                                                <span className="text-[10px] text-white/15">{entry.date}</span>
                                                <span className={`text-[9px] font-bold uppercase tracking-[0.1em] ${depthBadge.color} ${depthBadge.bg} px-1.5 py-0.5 rounded`}>{depthBadge.label}</span>
                                                <span className="text-[10px] ml-auto">{cat?.emoji}</span>
                                            </div>
                                            <h3 className="text-sm font-medium text-white mb-2">{entry.title}</h3>
                                            <p className="text-xs text-white/30 leading-relaxed">{entry.content}</p>
                                        </motion.div>
                                    );
                                })}
                            </div>
                        </motion.div>
                    ) : (
                        <motion.div key="write" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                            className="space-y-4">
                            <div className="rounded-xl bg-amber-500/[0.04] border border-amber-500/10 p-4">
                                <p className="text-xs text-white/30 leading-relaxed">
                                    <span className="text-amber-300 font-medium">Go beyond the surface.</span> Don't write "I'm grateful for my health." Write about the specific moment you felt alive in your body. Don't write "I'm grateful for friends." Write about the exact sentence a friend said that changed everything.
                                </p>
                            </div>
                            <div>
                                <span className="text-[10px] font-bold text-white/20 uppercase tracking-[0.2em] mb-1 block">Category</span>
                                <div className="flex gap-2">
                                    {CATEGORIES.map(cat => (
                                        <button key={cat.key} onClick={() => setNewEntry({ ...newEntry, category: cat.key })}
                                            className={`flex-1 py-2 rounded-xl text-xs flex items-center justify-center gap-1 transition-all ${newEntry.category === cat.key ? 'bg-white/[0.05] text-white border border-white/[0.1]' : 'bg-white/[0.02] text-white/20 border border-white/[0.04]'}`}>
                                            {cat.emoji}
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <div>
                                <span className="text-[10px] font-bold text-white/20 uppercase tracking-[0.2em] mb-1 block">Title</span>
                                <input value={newEntry.title} onChange={(e) => setNewEntry({ ...newEntry, title: e.target.value })}
                                    placeholder="What are you grateful for?"
                                    className="w-full bg-white/[0.02] border border-white/[0.04] rounded-xl p-3 text-white text-sm focus:outline-none focus:ring-1 focus:ring-amber-500/20 placeholder:text-white/10 transition-all duration-500" />
                            </div>
                            <div>
                                <div className="flex items-center gap-2 mb-1.5">
                                    <Heart className="w-3 h-3 text-white/20" />
                                    <span className="text-[10px] font-bold text-white/20 uppercase tracking-[0.2em]">The Deeper Story</span>
                                </div>
                                <textarea value={newEntry.content} onChange={(e) => { setNewEntry({ ...newEntry, content: e.target.value }); setSaved(false); }}
                                    placeholder="Go deep. What specific moment, word, or action made this meaningful?"
                                    className="w-full bg-white/[0.02] border border-white/[0.04] rounded-xl p-4 text-white text-sm min-h-[120px] resize-none focus:outline-none focus:ring-1 focus:ring-amber-500/20 placeholder:text-white/10 transition-all duration-500" />
                            </div>
                            <div className="flex justify-end">
                                <button onClick={handleSave} disabled={!newEntry.content.trim()}
                                    className={`px-5 py-2 rounded-xl text-sm font-medium flex items-center gap-2 transition-all disabled:opacity-30 ${saved ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/20' : 'bg-amber-500/10 text-amber-300 border border-amber-500/20'}`}>
                                    <Send className="w-3.5 h-3.5" /> {saved ? 'Stored ✓' : 'Add to Vault'}
                                </button>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
                    className="text-center py-8">
                    <Sparkles className="w-4 h-4 text-amber-500/20 mx-auto mb-2" />
                    <p className="text-xs text-white/15 italic">"Gratitude turns what we have into enough."</p>
                </motion.div>
            </div>
        </div>
    );
}
