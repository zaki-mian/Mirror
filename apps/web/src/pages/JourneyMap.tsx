import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, MapPin, Lock, Star, Zap, ChevronRight } from 'lucide-react';

interface Phase {
    day: string;
    title: string;
    description: string;
    tools: string[];
    milestone: string;
    status: 'completed' | 'active' | 'locked';
}

const JOURNEY: Phase[] = [
    {
        day: 'Days 1–7', title: 'The Awakening', description: 'Build the habit. Start seeing yourself clearly.',
        tools: ['Oracle Sync', 'Truth Mirror', 'Daily Insight', 'Emotional Timeline'],
        milestone: 'First Authenticity Score generated', status: 'completed',
    },
    {
        day: 'Days 8–21', title: 'The Excavation', description: 'Dig into your patterns. Discover what drives your behavior.',
        tools: ['Shadow Work', 'Trigger Map', 'Inner Critic', 'Core Beliefs', 'Self-Sabotage', 'Attachment Style'],
        milestone: 'Shadow Integration badge unlocked', status: 'completed',
    },
    {
        day: 'Days 22–35', title: 'The Mirror', description: 'See yourself as you truly are. Confront the gaps between who you project and who you are.',
        tools: ['Moral Compass', 'Values Hierarchy', 'Behavior Decoder', 'Vulnerability Index'],
        milestone: 'Trust Score threshold reached (70+)', status: 'completed',
    },
    {
        day: 'Days 36–50', title: 'The Reconstruction', description: 'Start rebuilding. Replace old patterns with intentional ones.',
        tools: ['Cognitive Restructuring', 'Habit Tracker', 'Boundary Map', 'Forgiveness Lab', 'Self-Compassion'],
        milestone: 'Behavioral Consistency above 80%', status: 'completed',
    },
    {
        day: 'Days 51–65', title: 'The Connection', description: 'Open to others. Let behavioral trust guide you to authentic connection.',
        tools: ['Soul Matches', 'Connection Depth', 'Compatibility Dive', 'Soul Letters', 'Vouch System'],
        milestone: 'First Soul-Level connection formed', status: 'active',
    },
    {
        day: 'Days 66–80', title: 'The Integration', description: 'Merge all dimensions. Become the person you\'ve been uncovering.',
        tools: ['Life Purpose', 'Archetypes', 'Peak Experiences', 'Energy Audit', 'Life Scorecard'],
        milestone: 'Identity Coherence score above 85%', status: 'locked',
    },
    {
        day: 'Days 81–90', title: 'The Emergence', description: 'You\'re not the same person who started. Step into the world as someone who knows who they are.',
        tools: ['Personality DNA Complete', 'Dream Integration', 'Philosophy Garden', 'Memento Mori'],
        milestone: 'Diamond Tier unlocked. Full Trust Profile generated.', status: 'locked',
    },
];

export default function JourneyMap() {
    const navigate = useNavigate();

    const completedCount = JOURNEY.filter(p => p.status === 'completed').length;
    const progress = Math.round((completedCount / JOURNEY.length) * 100);

    return (
        <div className="min-h-screen bg-[#020108] text-white font-sans relative overflow-x-hidden">
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-violet-950/15 rounded-full blur-[160px]" />
                <div className="absolute bottom-[-15%] right-[-10%] w-[40%] h-[40%] bg-indigo-950/10 rounded-full blur-[140px]" />
            </div>

            <div className="relative z-10 max-w-2xl mx-auto px-6 md:px-12 py-8">
                <header className="flex items-center gap-4 mb-8">
                    <motion.button whileHover={{ scale: 1.1, x: -3 }} onClick={() => navigate('/dashboard')}
                        className="p-2 rounded-xl bg-white/[0.03] border border-white/[0.04] hover:bg-white/[0.05] transition-colors">
                        <ArrowLeft className="w-5 h-5 text-white/30" />
                    </motion.button>
                    <div className="flex-1">
                        <h1 className="text-2xl font-[200] text-white tracking-tight">90-Day Journey</h1>
                        <p className="text-xs text-white/20 mt-0.5">Your path from unconscious to authentic</p>
                    </div>
                    <MapPin className="w-6 h-6 text-violet-400/40" />
                </header>

                {/* Progress bar */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                    className="rounded-2xl border border-white/[0.04] bg-white/[0.015] p-5 mb-8">
                    <div className="flex items-center justify-between mb-2">
                        <span className="text-xs text-white/30">Day 60 of 90</span>
                        <span className="text-xs text-indigo-400 font-medium">{progress}% Complete</span>
                    </div>
                    <div className="h-2 bg-white/[0.03] rounded-full overflow-hidden">
                        <motion.div initial={{ width: 0 }} animate={{ width: `${progress}%` }}
                            transition={{ duration: 1.5 }}
                            className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"
                        />
                    </div>
                </motion.div>

                {/* Journey Timeline */}
                <div className="relative">
                    {/* Vertical line */}
                    <div className="absolute left-5 top-8 bottom-8 w-px bg-gradient-to-b from-indigo-500/30 via-purple-500/20 to-transparent" />

                    <div className="space-y-6">
                        {JOURNEY.map((phase, i) => (
                            <motion.div key={i}
                                initial={{ opacity: 0, x: -15 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: i * 0.08 }}
                                className={`relative pl-14 ${phase.status === 'locked' ? 'opacity-50' : ''}`}
                            >
                                {/* Timeline dot */}
                                <div className={`absolute left-2.5 top-2 w-5 h-5 rounded-full border-2 flex items-center justify-center ${phase.status === 'completed' ? 'border-emerald-400 bg-emerald-400/20' :
                                        phase.status === 'active' ? 'border-indigo-400 bg-indigo-400/20 shadow-[0_0_12px_rgba(99,102,241,0.4)]' :
                                            'border-white/[0.04] bg-white/[0.03]'
                                    }`}>
                                    {phase.status === 'completed' && <Star className="w-2.5 h-2.5 text-emerald-400" />}
                                    {phase.status === 'active' && <Zap className="w-2.5 h-2.5 text-indigo-400" />}
                                    {phase.status === 'locked' && <Lock className="w-2 h-2 text-white/15" />}
                                </div>

                                <div className={`rounded-2xl border p-5 ${phase.status === 'active'
                                        ? 'border-indigo-500/20 bg-indigo-500/[0.03] shadow-[0_0_30px_rgba(99,102,241,0.06)]'
                                        : 'border-white/[0.04] bg-white/[0.015]'
                                    }`}>
                                    <div className="flex items-center justify-between mb-2">
                                        <span className={`text-[10px] font-bold uppercase tracking-[0.2em] ${phase.status === 'active' ? 'text-indigo-400' :
                                                phase.status === 'completed' ? 'text-emerald-400' : 'text-white/15'
                                            }`}>{phase.day}</span>
                                        {phase.status === 'active' && (
                                            <span className="text-[9px] bg-indigo-500/20 text-indigo-300 px-2 py-0.5 rounded-full font-bold uppercase">Current</span>
                                        )}
                                    </div>
                                    <h3 className="text-sm font-medium text-white mb-1">{phase.title}</h3>
                                    <p className="text-[11px] text-white/20 leading-relaxed mb-3">{phase.description}</p>

                                    {/* Tools */}
                                    <div className="flex flex-wrap gap-1.5 mb-3">
                                        {phase.tools.map(tool => (
                                            <span key={tool} className="text-[9px] px-2 py-0.5 rounded bg-white/[0.03] text-white/20 border border-white/[0.04]">{tool}</span>
                                        ))}
                                    </div>

                                    {/* Milestone */}
                                    <div className={`flex items-center gap-1.5 text-[10px] ${phase.status === 'completed' ? 'text-emerald-400' :
                                            phase.status === 'active' ? 'text-indigo-400' : 'text-white/15'
                                        }`}>
                                        <Star className="w-3 h-3" />
                                        {phase.milestone}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* CTA */}
                <motion.button
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    whileHover={{ scale: 1.02 }}
                    onClick={() => navigate('/daily-ritual')}
                    className="w-full mt-8 py-3 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-sm font-medium flex items-center justify-center gap-2 hover:bg-indigo-500/15 transition-all duration-500"
                >
                    Continue Your Journey <ChevronRight className="w-4 h-4" />
                </motion.button>
            </div>
        </div>
    );
}
