import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
    Search, Brain, Eye, Activity, BookOpen, Waves, Users, 
    Fingerprint, RotateCcw, Puzzle, BarChart2, Sparkles, Shield, Skull, MessageCircle,
    Flame, Heart, Layers, Target, ShieldOff, Pen, Compass, Moon, Gift, Dna, CheckSquare,
    Lock, Zap, Battery, Map, ClipboardList, Hand, Volume2, Star, Smile, Projector, Wrench,
    Gem, AlertTriangle, Timer, CircleDot, Calendar, Globe2, FlaskConical, Lightbulb
} from 'lucide-react';

interface FeatureItem {
    label: string;
    route: string;
    icon: React.ElementType;
    description: string;
}

interface Category {
    name: string;
    emoji: string;
    color: string;
    bg: string;
    border: string;
    features: FeatureItem[];
}

const CATEGORIES: Category[] = [
    {
        name: 'Psychology & Mind', emoji: '🧠', color: 'text-purple-400', bg: 'bg-purple-500/10', border: 'border-purple-500/15',
        features: [
            { label: 'Psychology Lab', route: '/psychology-lab', icon: Brain, description: 'Big Five traits, attachment style, cognitive biases' },
            { label: 'Cognitive Restructuring', route: '/cognitive-restructuring', icon: RotateCcw, description: 'CBT thought-pattern reframing' },
            { label: 'Archetypes', route: '/archetypes', icon: Puzzle, description: 'Jungian primary & shadow archetypes' },
            { label: 'EQ Score', route: '/eq-score', icon: BarChart2, description: 'Emotional intelligence breakdown' },
            { label: 'Personality DNA', route: '/personality-dna', icon: Dna, description: 'Unified identity fingerprint' },
            { label: 'Enneagram Profile', route: '/enneagram', icon: CircleDot, description: 'Core type, wing, stress & growth' },
            { label: 'Emotional Vocabulary', route: '/emotional-vocabulary', icon: Smile, description: 'Expanding beyond good/bad/fine' },
        ],
    },
    {
        name: 'Self-Discovery', emoji: '🪞', color: 'text-cyan-400', bg: 'bg-cyan-500/10', border: 'border-cyan-500/15',
        features: [
            { label: 'Truth Mirror', route: '/truth-mirror', icon: Eye, description: 'Self-perception vs reality gap analysis' },
            { label: 'Daily Insight', route: '/daily-insight', icon: Sparkles, description: '90 unique psychology micro-learning cards' },
            { label: 'Shadow Work', route: '/shadow-work', icon: Moon, description: 'Jungian shadow integration journal' },
            { label: 'Inner Critic', route: '/inner-critic', icon: Volume2, description: 'Profiling your inner critic\'s voice' },
            { label: 'Inner Dialogue', route: '/inner-dialogue', icon: MessageCircle, description: 'Letters to your future/past self' },
            { label: 'Core Beliefs', route: '/core-beliefs', icon: Gem, description: 'Mapping beliefs that drive everything' },
            { label: 'Self-Sabotage', route: '/self-sabotage', icon: AlertTriangle, description: 'Unconscious self-undermining patterns' },
            { label: 'Self-Compassion', route: '/self-compassion', icon: Heart, description: 'How kind you are to yourself' },
        ],
    },
    {
        name: 'Behavior & Patterns', emoji: '💡', color: 'text-amber-400', bg: 'bg-amber-500/10', border: 'border-amber-500/15',
        features: [
            { label: 'Behavior Decoder', route: '/behavior-decoder', icon: Activity, description: 'Response timing, consistency scoring' },
            { label: 'Trigger Map', route: '/triggers', icon: Zap, description: 'Emotional triggers & response patterns' },
            { label: 'Coping Mechanisms', route: '/coping', icon: Wrench, description: 'Healthy vs unhealthy strategies' },
            { label: 'Projection Tracker', route: '/projections', icon: Projector, description: 'When you project traits onto others' },
            { label: 'Attachment Style', route: '/attachment', icon: Layers, description: 'Secure, anxious, avoidant analysis' },
        ],
    },
    {
        name: 'Journaling & Reflection', emoji: '📖', color: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/15',
        features: [
            { label: 'Oracle Sync', route: '/daily-sync', icon: Compass, description: 'Daily sentiment-reactive reflection' },
            { label: 'Soul Letters', route: '/soul-letters', icon: Pen, description: 'Anonymous deep messaging' },
            { label: 'Dream Journal', route: '/dreams', icon: Moon, description: 'Recurring symbols & unconscious patterns' },
            { label: 'Gratitude Vault', route: '/gratitude', icon: Gift, description: 'Memories, people, growth moments' },
            { label: 'Resistance Journal', route: '/resistance', icon: ShieldOff, description: 'Where you resist and why' },
            { label: 'Life Chapters', route: '/life-chapters', icon: BookOpen, description: 'Your week as a narrative chapter' },
            { label: 'Weekly Review', route: '/weekly-review', icon: Calendar, description: 'Wins, lessons, intentions' },
        ],
    },
    {
        name: 'Growth & Challenge', emoji: '🌱', color: 'text-lime-400', bg: 'bg-lime-500/10', border: 'border-lime-500/15',
        features: [
            { label: 'Growth Challenges', route: '/challenges', icon: Flame, description: 'Weekly comfort zone pushes' },
            { label: 'Habit Tracker', route: '/habits', icon: CheckSquare, description: 'Micro-habits with streak analytics' },
            { label: 'Values Hierarchy', route: '/values', icon: Target, description: 'True vs claimed priority ranking' },
            { label: 'Vulnerability Index', route: '/vulnerability', icon: Lock, description: 'Emotional openness across life areas' },
            { label: 'Forgiveness Lab', route: '/forgiveness', icon: Heart, description: 'Structured forgiveness process' },
            { label: 'Peak Experiences', route: '/peak-experiences', icon: Star, description: 'Flow states & transcendent moments' },
            { label: 'Life Purpose', route: '/life-purpose', icon: Compass, description: 'Synthesized personal mission' },
        ],
    },
    {
        name: 'Wellness & Regulation', emoji: '🧘', color: 'text-indigo-400', bg: 'bg-indigo-500/10', border: 'border-indigo-500/15',
        features: [
            { label: 'Breathwork', route: '/breathwork', icon: Waves, description: 'Guided breathing with live animation' },
            { label: 'Regulation Toolkit', route: '/regulation', icon: Shield, description: 'DBT skills for intense emotions' },
            { label: 'Mindfulness Timer', route: '/mindfulness', icon: Timer, description: 'Present-moment awareness exercises' },
            { label: 'Somatic Map', route: '/somatic', icon: Hand, description: 'Where emotions live in the body' },
            { label: 'Energy Audit', route: '/energy', icon: Battery, description: 'What drains vs energizes you' },
            { label: 'Emotional Timeline', route: '/emotional-timeline', icon: Activity, description: 'Visual emotional journal' },
            { label: 'Fear Inventory', route: '/fears', icon: AlertTriangle, description: 'Deepest fears & how they control you' },
        ],
    },
    {
        name: 'Connection', emoji: '🤝', color: 'text-pink-400', bg: 'bg-pink-500/10', border: 'border-pink-500/15',
        features: [
            { label: 'Soul Matches', route: '/matches', icon: Users, description: 'Minds resonating at your frequency' },
            { label: 'Relationship Map', route: '/relationships', icon: Globe2, description: 'Conflict styles & love languages' },
            { label: 'Compatibility Dive', route: '/compatibility', icon: Fingerprint, description: 'Deep match analysis' },
            { label: 'Community Reflections', route: '/community', icon: Users, description: 'Anonymous shared wisdom feed' },
            { label: 'Boundary Map', route: '/boundaries', icon: Map, description: 'Strong, porous, or rigid boundaries' },
        ],
    },
    {
        name: 'Life Assessment', emoji: '📊', color: 'text-white/40', bg: 'bg-slate-500/10', border: 'border-slate-500/15',
        features: [
            { label: 'Life Scorecard', route: '/life-scorecard', icon: ClipboardList, description: 'Satisfaction across all life domains' },
            { label: 'Mortality Meditation', route: '/memento-mori', icon: Skull, description: 'Stoic death contemplation' },
            { label: 'Philosophy Garden', route: '/philosophy-garden', icon: FlaskConical, description: 'Daily thought experiments' },
            { label: 'Rituals', route: '/rituals', icon: Lightbulb, description: 'Gratitude, meditation, evening review' },
        ],
    },
];

export default function Explore() {
    const navigate = useNavigate();
    const [search, setSearch] = useState('');

    const filteredCategories = CATEGORIES.map(cat => ({
        ...cat,
        features: cat.features.filter(f =>
            f.label.toLowerCase().includes(search.toLowerCase()) ||
            f.description.toLowerCase().includes(search.toLowerCase())
        ),
    })).filter(cat => cat.features.length > 0);

    const totalFeatures = CATEGORIES.reduce((sum, c) => sum + c.features.length, 0);

    return (
        <div className="min-h-screen bg-[#020108] text-white font-sans relative overflow-x-hidden">
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-indigo-950/10 rounded-full blur-[160px]" />
                <div className="absolute bottom-[-15%] right-[-10%] w-[40%] h-[40%] bg-purple-950/8 rounded-full blur-[140px]" />
            </div>

            <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-12 py-8">
                <header className="flex items-center gap-4 mb-8">
                    <div className="flex-1">
                        <h1 className="text-2xl font-[200] text-white/80 tracking-tight">Explore</h1>
                        <p className="text-[10px] text-white/15 mt-1 tracking-[0.15em] uppercase">{totalFeatures} tools for radical self-understanding</p>
                    </div>
                </header>

                {/* Search */}
                <div className="relative mb-10">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-white/15" />
                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search tools..."
                        className="w-full bg-white/[0.02] border border-white/[0.04] rounded-2xl pl-11 pr-4 py-3 text-sm text-white placeholder:text-white/15 focus:outline-none focus:border-indigo-500/20 transition-all duration-500"
                    />
                </div>

                {/* Categories */}
                <div className="space-y-10">
                    {filteredCategories.map((cat, ci) => (
                        <motion.div key={cat.name} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.05 * ci }}>
                            <div className="flex items-center gap-3 mb-4">
                                <span className="text-xl">{cat.emoji}</span>
                                <h2 className={`text-sm font-bold uppercase tracking-[0.2em] ${cat.color}`}>{cat.name}</h2>
                                <span className="text-[10px] text-white/15">{cat.features.length} tools</span>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                                {cat.features.map((feature, fi) => {
                                    const Icon = feature.icon;
                                    return (
                                        <motion.button
                                            key={feature.route}
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: 0.05 * ci + 0.03 * fi }}
                                            whileHover={{ y: -2, scale: 1.01 }}
                                            onClick={() => navigate(feature.route)}
                                            className="text-left p-4 rounded-2xl border border-white/[0.03] bg-white/[0.01] hover:bg-white/[0.03] transition-all duration-500 group"
                                        >
                                            <div className="flex items-center gap-3 mb-2">
                                                <div className={`p-1.5 rounded-lg ${cat.bg}`}>
                                                    <Icon className={`w-3.5 h-3.5 ${cat.color} opacity-60`} />
                                                </div>
                                                <span className="text-sm font-light text-white/70 group-hover:text-white/90 transition-colors duration-500">{feature.label}</span>
                                            </div>
                                            <p className="text-[10px] text-white/15 leading-relaxed pl-9">{feature.description}</p>
                                        </motion.button>
                                    );
                                })}
                            </div>
                        </motion.div>
                    ))}
                </div>

                {search && filteredCategories.length === 0 && (
                    <div className="text-center py-20">
                        <p className="text-white/15 text-sm">No tools matching "{search}"</p>
                    </div>
                )}
            </div>
        </div>
    );
}
