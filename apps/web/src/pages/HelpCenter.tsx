import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, HelpCircle, ChevronDown, Search, Book, Shield, Brain, Heart, Zap, Lock } from 'lucide-react';

interface FAQ {
    q: string;
    a: string;
    category: string;
}

const FAQS: FAQ[] = [
    { category: 'Getting Started', q: 'What is Mirror?', a: 'Mirror is a behavioral trust network that helps you discover who you really are through consistent self-reflection, ethical dilemma resolution, and authentic connection with others. Unlike traditional social platforms, Mirror ranks and matches users based on behavioral data — not curated profiles.' },
    { category: 'Getting Started', q: 'How does the 90-day journey work?', a: 'Mirror is designed as a 90-day deep dive into self-awareness. Each day, you\'ll engage with reflection tools, ethical dilemmas, and behavioral exercises. Over time, AI analyzes your patterns to provide insights about your true self and connect you with others who share your core values.' },
    { category: 'Getting Started', q: 'What should I do first?', a: 'Start with the Daily Ritual — it sequences the most important tools for your morning and evening routine. Then explore the Moral Compass to discover your value framework, and begin journaling in the Truth Journal.' },
    { category: 'Trust & Privacy', q: 'How is my Trust Score calculated?', a: 'Your Trust Score is derived from 5 behavioral pillars: Behavioral Consistency (do your actions match your words?), Moral Alignment (do your choices reflect your stated values?), Vulnerability Depth (how honestly do you engage with difficult prompts?), Relational Integrity (how do you treat your connections?), and Growth Trajectory (are you evolving?). You cannot game this score.' },
    { category: 'Trust & Privacy', q: 'Is my data private?', a: 'Absolutely. Your journal entries are encrypted and never shared. Your behavioral patterns feed into matching and insights algorithms anonymously — nobody sees your raw data. Truth Journal entries specifically are end-to-end encrypted.' },
    { category: 'Trust & Privacy', q: 'Can I delete my data?', a: 'Yes. Go to Settings → Privacy & Data → Export or Delete. You can export all your data as JSON or permanently delete your account and all associated data.' },
    { category: 'Features', q: 'What is the Moral Compass?', a: 'The Moral Compass presents you with 6 high-stakes ethical dilemmas that reveal your values under pressure. There are no right or wrong answers — but your pattern of choices reveals whether you prioritize loyalty vs. integrity, justice vs. pragmatism, and more.' },
    { category: 'Features', q: 'How does matching work?', a: 'Mirror matches users based on behavioral compatibility across 5 dimensions: Vulnerability Openness, Moral Framework, Growth Trajectory, Behavioral Consistency, and Conflict Style. This means your matches are people who share your deepest values — not just superficial interests.' },
    { category: 'Features', q: 'What are Shadow Work and Inner Critic tools?', a: 'Shadow Work helps you identify and integrate the parts of yourself you\'ve repressed or hidden — following Jungian psychology principles. The Inner Critic tool helps you recognize and reframe your internal critical voice. Both are designed for deep self-integration.' },
    { category: 'Features', q: 'How many tools are there?', a: 'Mirror currently offers 60+ self-discovery tools across categories including Psychology, Emotional Intelligence, Relationships, Philosophy, Body Awareness, Habit Breaking, and Identity. New tools are added regularly.' },
    { category: 'Account', q: 'How do streaks work?', a: 'Your streak counts consecutive days of meaningful engagement with Mirror. "Meaningful" means completing at least one reflection, dilemma, or tool exercise. Streaks influence your Behavioral Consistency score and unlock achievements.' },
    { category: 'Account', q: 'What are the tier levels?', a: 'Mirror has 4 tiers: Bronze (starting), Silver (consistent engagement), Gold (deep exploration), and Diamond (exceptional authenticity). Tiers are based on your Trust Score and reflect genuine behavioral growth — not payment or activity volume.' },
];

const CATEGORIES = ['All', 'Getting Started', 'Trust & Privacy', 'Features', 'Account'];

export default function HelpCenter() {
    const navigate = useNavigate();
    const [search, setSearch] = useState('');
    const [category, setCategory] = useState('All');
    const [openId, setOpenId] = useState<number | null>(null);

    const filtered = FAQS.filter(f => {
        const matchesCategory = category === 'All' || f.category === category;
        const matchesSearch = !search || f.q.toLowerCase().includes(search.toLowerCase()) || f.a.toLowerCase().includes(search.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    const CATEGORY_ICONS: Record<string, React.ReactNode> = {
        'Getting Started': <Book className="w-3.5 h-3.5" />,
        'Trust & Privacy': <Shield className="w-3.5 h-3.5" />,
        'Features': <Brain className="w-3.5 h-3.5" />,
        'Account': <Zap className="w-3.5 h-3.5" />,
    };

    return (
        <div className="min-h-screen bg-[#020108] text-white font-sans relative overflow-x-hidden">
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-indigo-950/10 rounded-full blur-[160px]" />
            </div>

            <div className="relative z-10 max-w-2xl mx-auto px-6 md:px-12 py-8">
                <header className="flex items-center gap-4 mb-8">
                    <motion.button whileHover={{ scale: 1.1, x: -3 }} onClick={() => navigate('/dashboard')}
                        className="p-2 rounded-xl bg-white/[0.03] border border-white/[0.04] hover:bg-white/[0.05] transition-colors">
                        <ArrowLeft className="w-5 h-5 text-white/30" />
                    </motion.button>
                    <div className="flex-1">
                        <h1 className="text-2xl font-[200] text-white tracking-tight">Help Center</h1>
                        <p className="text-xs text-white/20 mt-0.5">Everything you need to know about Mirror</p>
                    </div>
                    <HelpCircle className="w-6 h-6 text-indigo-400/40" />
                </header>

                {/* Search */}
                <div className="relative mb-6">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/15" />
                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search questions..."
                        className="w-full pl-11 pr-4 py-3 rounded-xl bg-white/[0.03] border border-white/[0.04] text-sm text-white placeholder:text-white/15 focus:outline-none focus:border-indigo-500/30 transition-colors"
                    />
                </div>

                {/* Category Filters */}
                <div className="flex gap-2 mb-6 overflow-x-auto pb-1">
                    {CATEGORIES.map(cat => (
                        <button key={cat}
                            onClick={() => setCategory(cat)}
                            className={`shrink-0 flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-medium transition-all ${category === cat
                                ? 'bg-indigo-500/15 text-indigo-300 border border-indigo-500/20'
                                : 'bg-white/[0.03] text-white/20 border border-white/[0.04] hover:text-white/40'}`}
                        >
                            {cat !== 'All' && CATEGORY_ICONS[cat]}
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Privacy Banner */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                    className="rounded-2xl border border-emerald-500/10 bg-emerald-500/[0.02] p-5 mb-6">
                    <div className="flex items-center gap-2 mb-2">
                        <Lock className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-xs font-bold text-emerald-400 uppercase tracking-[0.2em]">Your Privacy Matters</span>
                    </div>
                    <p className="text-xs text-white/30 leading-relaxed">
                        Mirror is built on the principle that <span className="text-white">authentic connection requires trust</span>. Your data is encrypted, your reflections are private, and your behavioral patterns are never exposed to other users. We don't sell data. Period.
                    </p>
                </motion.div>

                {/* FAQ List */}
                <div className="space-y-2">
                    {filtered.map((faq, i) => (
                        <motion.div key={i}
                            initial={{ opacity: 0, y: 5 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.03 }}
                            className="rounded-xl border border-white/[0.04] bg-white/[0.015] overflow-hidden"
                        >
                            <button
                                onClick={() => setOpenId(openId === i ? null : i)}
                                className="w-full flex items-center justify-between p-4 text-left"
                            >
                                <div className="flex items-center gap-3">
                                    <span className="text-[9px] text-white/15 uppercase tracking-wider shrink-0">{faq.category}</span>
                                    <span className="text-sm text-white font-medium">{faq.q}</span>
                                </div>
                                <ChevronDown className={`w-4 h-4 text-white/20 transition-transform shrink-0 ${openId === i ? 'rotate-180' : ''}`} />
                            </button>
                            <AnimatePresence>
                                {openId === i && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: 'auto', opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.2 }}
                                        className="overflow-hidden"
                                    >
                                        <div className="px-4 pb-4 pt-0">
                                            <p className="text-xs text-white/30 leading-relaxed">{faq.a}</p>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    ))}
                </div>

                {filtered.length === 0 && (
                    <div className="text-center py-16">
                        <HelpCircle className="w-10 h-10 text-white/10 mx-auto mb-4" />
                        <p className="text-white/20 text-sm">No results found</p>
                    </div>
                )}

                {/* Contact */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="mt-8 rounded-2xl border border-white/[0.04] bg-white/[0.015] p-6 text-center"
                >
                    <Heart className="w-6 h-6 text-pink-400/40 mx-auto mb-3" />
                    <h3 className="text-sm font-medium text-white mb-1">Still have questions?</h3>
                    <p className="text-xs text-white/20">Reach out to our team at <span className="text-indigo-400">support@mirror.app</span></p>
                </motion.div>
            </div>
        </div>
    );
}
