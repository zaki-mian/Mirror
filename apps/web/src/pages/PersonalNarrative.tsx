import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, BookOpen, Calendar, ChevronRight, Download, Sparkles, TrendingUp, Heart, Shield, Eye, Flame } from 'lucide-react';

interface Chapter {
    id: number;
    title: string;
    dateRange: string;
    summary: string;
    theme: string;
    emoji: string;
    gradient: string;
    insights: string[];
    growthMetric: number;
    keyMoment: string;
}

const NARRATIVE_CHAPTERS: Chapter[] = [
    {
        id: 1, title: 'The Awakening', dateRange: 'Days 1–7',
        summary: 'You arrived with curiosity but also skepticism. Your early answers revealed someone already questioning the surface of things - someone ready for depth but not yet trusting the process.',
        theme: 'Self-Discovery', emoji: '🌅', gradient: 'from-amber-500 to-orange-500',
        insights: ['Initial vulnerability score: 34%', 'You answered 6 out of 7 daily questions', 'Most honest response: Day 3 - about your relationship with failure'],
        growthMetric: 15,
        keyMoment: 'Day 3: "I realized I\'ve been performing confidence instead of building it."'
    },
    {
        id: 2, title: 'The Unmasking', dateRange: 'Days 8–21',
        summary: 'Something shifted. You began answering with less polish and more truth. Your shadow work entries revealed patterns you hadn\'t consciously acknowledged - especially around approval-seeking.',
        theme: 'Shadow Integration', emoji: '🌘', gradient: 'from-indigo-500 to-violet-500',
        insights: ['Vulnerability score jumped to 58%', 'Started the Shadow Work journal', 'Identified 3 core defense mechanisms', 'First vouch received from Luna R.'],
        growthMetric: 34,
        keyMoment: 'Day 14: "I don\'t need everyone to like me. I need to like who I am when no one\'s watching."'
    },
    {
        id: 3, title: 'The Reckoning', dateRange: 'Days 22–35',
        summary: 'This was your most difficult phase. You confronted core beliefs about worthiness that were planted in childhood. Your journaling frequency doubled, and you began using the Trigger Map daily.',
        theme: 'Core Beliefs', emoji: '⚡', gradient: 'from-red-500 to-rose-500',
        insights: ['Core belief identified: "I must earn love"', 'Trigger Map: 12 triggers catalogued', 'Longest streak: 14 consecutive days', 'Emotional regulation score: +41%'],
        growthMetric: 52,
        keyMoment: 'Day 28: "The belief that I have to earn love has been running my life. Seeing it is the first step to dismantling it."'
    },
    {
        id: 4, title: 'The Softening', dateRange: 'Days 36–50',
        summary: 'For the first time, you wrote about yourself with compassion instead of judgment. Your inner critic entries shifted from adversarial to understanding. Connection depth with your matches deepened significantly.',
        theme: 'Self-Compassion', emoji: '🌸', gradient: 'from-pink-500 to-fuchsia-500',
        insights: ['Self-compassion exercises: 23 completed', 'Inner Critic dialogues: tone shifted 73%', 'First deep connection: Atlas K. (87% compatibility)', 'Forgiveness Lab: processed 2 major resentments'],
        growthMetric: 71,
        keyMoment: 'Day 42: "I am not my worst moments. I am also every quiet act of courage I never gave myself credit for."'
    },
    {
        id: 5, title: 'The Integration', dateRange: 'Days 51–65',
        summary: 'You began connecting the dots - seeing how your triggers, beliefs, and patterns form a coherent story. Not one of damage, but of survival intelligence. Your behavioral consistency score reached its highest point.',
        theme: 'Wholeness', emoji: '🔮', gradient: 'from-purple-500 to-indigo-500',
        insights: ['Behavioral consistency: 82%', 'Values alignment: top 3 values clarified', 'Network grew to 12 authentic connections', 'Published 3 community reflections'],
        growthMetric: 84,
        keyMoment: 'Day 58: "Everything I\'ve survived has been preparing me. Not for perfection - for presence."'
    },
    {
        id: 6, title: 'The Mirror Clears', dateRange: 'Days 66–Present',
        summary: 'You\'re in it now. The mirror has cleared. What you see isn\'t perfect - it\'s real. And for the first time, that feels like enough. Your authenticity score reflects someone who has done the inner work.',
        theme: 'Authenticity', emoji: '🪞', gradient: 'from-cyan-500 to-emerald-500',
        insights: ['Authenticity Score: 78 (SILVER tier)', 'Daily engagement: 92%', 'Vulnerability Index: 74%', 'Trust Score: Gold-level integrity'],
        growthMetric: 92,
        keyMoment: 'Today: "I used to look in the mirror and see who I should be. Now I see who I actually am - and I\'m staying."'
    },
];

const PERSONALITY_TRAITS = [
    { trait: 'Depth-Seeker', value: 91, color: 'bg-indigo-400' },
    { trait: 'Emotionally Courageous', value: 78, color: 'bg-rose-400' },
    { trait: 'Pattern-Recognizer', value: 85, color: 'bg-amber-400' },
    { trait: 'Truth-Teller', value: 72, color: 'bg-emerald-400' },
    { trait: 'Compassionate Rebel', value: 68, color: 'bg-violet-400' },
];

export default function PersonalNarrative() {
    const navigate = useNavigate();
    const [expandedChapter, setExpandedChapter] = useState<number | null>(6);

    return (
        <div className="min-h-screen bg-[#020108] text-white relative overflow-hidden font-sans">
            {/* Ambient */}
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-20%] left-[-15%] w-[55%] h-[55%] rounded-full bg-indigo-950/8 blur-[160px]" />
                <div className="absolute bottom-[-20%] right-[-10%] w-[45%] h-[45%] rounded-full bg-purple-950/8 blur-[140px]" />
            </div>

            <div className="relative z-10 max-w-3xl mx-auto px-6 md:px-12 py-8">
                {/* Header */}
                <header className="flex items-center gap-4 mb-8">
                    <motion.button whileHover={{ scale: 1.1, x: -3 }} onClick={() => navigate('/dashboard')}
                        className="p-2 rounded-xl bg-white/[0.03] border border-white/[0.04] hover:bg-white/[0.05] transition-colors">
                        <ArrowLeft className="w-5 h-5 text-white/30" />
                    </motion.button>
                    <div className="flex-1">
                        <h1 className="text-2xl font-[200] text-white tracking-tight">Your Narrative</h1>
                        <p className="text-xs text-white/20 mt-0.5">The story only you could write - told through your data</p>
                    </div>
                    <BookOpen className="w-6 h-6 text-indigo-400/40" />
                </header>

                {/* Hero */}
                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="rounded-3xl border border-white/[0.04] bg-white/[0.015] backdrop-blur-xl p-8 mb-8 text-center"
                >
                    <motion.div
                        animate={{ scale: [1, 1.05, 1] }}
                        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                        className="text-5xl mb-4"
                    >
                        📖
                    </motion.div>
                    <h2 className="text-xl font-light text-white mb-2">The Story of Your Becoming</h2>
                    <p className="text-sm text-white/20 leading-relaxed max-w-md mx-auto">
                        Over 66 days, you've answered 58 questions, written 12,400 words,
                        and unlocked parts of yourself that were hidden in plain sight.
                    </p>

                    {/* Key stats */}
                    <div className="grid grid-cols-4 gap-4 mt-8">
                        {[
                            { icon: Calendar, label: 'Days Active', value: '66', color: 'text-indigo-400' },
                            { icon: Flame, label: 'Best Streak', value: '14', color: 'text-amber-400' },
                            { icon: Heart, label: 'Connections', value: '12', color: 'text-rose-400' },
                            { icon: Shield, label: 'Trust Tier', value: 'Silver', color: 'text-white/40' },
                        ].map(stat => (
                            <div key={stat.label} className="text-center">
                                <stat.icon className={`w-4 h-4 ${stat.color} mx-auto mb-1.5 opacity-60`} />
                                <p className="text-lg font-light text-white">{stat.value}</p>
                                <p className="text-[9px] text-white/15 uppercase tracking-wider">{stat.label}</p>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Growth Arc */}
                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15 }}
                    className="rounded-2xl border border-white/[0.04] bg-white/[0.015] p-6 mb-8"
                >
                    <div className="flex items-center gap-2 mb-5">
                        <TrendingUp className="w-4 h-4 text-emerald-400" />
                        <h3 className="text-sm font-medium text-white">Growth Arc</h3>
                    </div>
                    <div className="flex items-end gap-2 h-32">
                        {NARRATIVE_CHAPTERS.map((ch, i) => (
                            <motion.div
                                key={ch.id}
                                initial={{ height: 0 }}
                                animate={{ height: `${ch.growthMetric}%` }}
                                transition={{ duration: 0.8, delay: i * 0.1 }}
                                className={`flex-1 rounded-t-lg bg-gradient-to-t ${ch.gradient} opacity-60 hover:opacity-100 transition-opacity cursor-pointer relative group`}
                                onClick={() => setExpandedChapter(ch.id)}
                            >
                                <div className="absolute -top-6 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <span className="text-[9px] text-white whitespace-nowrap bg-black/60 px-1.5 py-0.5 rounded">{ch.title}</span>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                    <div className="flex justify-between mt-2">
                        <span className="text-[9px] text-white/10">Day 1</span>
                        <span className="text-[9px] text-white/10">Now</span>
                    </div>
                </motion.div>

                {/* Chapters */}
                <div className="space-y-4 mb-8">
                    <div className="flex items-center gap-2 mb-2">
                        <Sparkles className="w-4 h-4 text-indigo-400" />
                        <h3 className="text-sm font-medium text-white">Chapters</h3>
                    </div>
                    {NARRATIVE_CHAPTERS.map((ch, i) => (
                        <motion.div
                            key={ch.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 + i * 0.05 }}
                        >
                            <button
                                onClick={() => setExpandedChapter(expandedChapter === ch.id ? null : ch.id)}
                                className={`w-full text-left rounded-2xl border transition-all ${expandedChapter === ch.id
                                    ? 'border-white/[0.05] bg-white/[0.025]'
                                    : 'border-white/[0.04] bg-white/[0.01] hover:bg-white/[0.02] hover:border-white/[0.04]'
                                    }`}
                            >
                                <div className="p-5">
                                    <div className="flex items-center gap-3">
                                        <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${ch.gradient} flex items-center justify-center text-lg shrink-0 opacity-80`}>
                                            {ch.emoji}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center gap-2">
                                                <h4 className="text-sm font-medium text-white">{ch.title}</h4>
                                                <span className="text-[9px] text-white/15">({ch.dateRange})</span>
                                            </div>
                                            <p className="text-[10px] text-white/20 uppercase tracking-wider">{ch.theme}</p>
                                        </div>
                                        <div className="text-right shrink-0">
                                            <p className={`text-sm font-light ${ch.growthMetric > 70 ? 'text-emerald-400' : 'text-white'}`}>{ch.growthMetric}%</p>
                                            <p className="text-[8px] text-white/15">GROWTH</p>
                                        </div>
                                        <ChevronRight className={`w-4 h-4 text-white/15 transition-transform ${expandedChapter === ch.id ? 'rotate-90' : ''}`} />
                                    </div>
                                </div>

                                {expandedChapter === ch.id && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: 'auto', opacity: 1 }}
                                        className="px-5 pb-5 border-t border-white/[0.04]"
                                    >
                                        <p className="text-sm text-white/30 leading-relaxed mt-4 mb-4 font-light">{ch.summary}</p>

                                        {/* Key moment */}
                                        <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.04] mb-4">
                                            <div className="flex items-center gap-1.5 mb-2">
                                                <Eye className="w-3 h-3 text-indigo-400/60" />
                                                <span className="text-[9px] text-indigo-400/80 uppercase tracking-[0.15em] font-bold">Key Moment</span>
                                            </div>
                                            <p className="text-xs text-white/40 italic leading-relaxed">"{ch.keyMoment}"</p>
                                        </div>

                                        {/* Insights */}
                                        <div className="space-y-1.5">
                                            {ch.insights.map((insight, j) => (
                                                <div key={j} className="flex items-center gap-2">
                                                    <div className={`w-1 h-1 rounded-full bg-gradient-to-r ${ch.gradient}`} />
                                                    <span className="text-xs text-white/20">{insight}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </motion.div>
                                )}
                            </button>
                        </motion.div>
                    ))}
                </div>

                {/* Personality Fingerprint */}
                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="rounded-2xl border border-white/[0.04] bg-white/[0.015] p-6 mb-8"
                >
                    <div className="flex items-center gap-2 mb-5">
                        <Sparkles className="w-4 h-4 text-purple-400" />
                        <h3 className="text-sm font-medium text-white">Your Personality Fingerprint</h3>
                    </div>
                    <div className="space-y-3">
                        {PERSONALITY_TRAITS.map((trait, i) => (
                            <div key={trait.trait}>
                                <div className="flex items-center justify-between mb-1">
                                    <span className="text-xs text-white/30">{trait.trait}</span>
                                    <span className="text-xs text-white font-medium">{trait.value}%</span>
                                </div>
                                <div className="h-1.5 bg-white/[0.03] rounded-full overflow-hidden">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: `${trait.value}%` }}
                                        transition={{ duration: 1, delay: 0.5 + i * 0.1 }}
                                        className={`h-full rounded-full ${trait.color}/40`}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Export / Share */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.7 }}
                    className="flex gap-4 mb-12"
                >
                    <button className="flex-1 py-3 rounded-xl bg-indigo-500/10 border border-indigo-500/15 text-indigo-300 text-sm flex items-center justify-center gap-2 hover:bg-indigo-500/15 transition-all duration-500">
                        <Download className="w-4 h-4" /> Export PDF
                    </button>
                    <button
                        onClick={() => navigate('/comparison')}
                        className="flex-1 py-3 rounded-xl bg-white/[0.03] border border-white/[0.04] text-white/30 text-sm flex items-center justify-center gap-2 hover:bg-white/[0.05] transition-all duration-500"
                    >
                        View Growth Chart <ChevronRight className="w-4 h-4" />
                    </button>
                </motion.div>
            </div>
        </div>
    );
}
