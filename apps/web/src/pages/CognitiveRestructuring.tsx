import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Brain, RefreshCw, AlertTriangle, ChevronRight, Pen, Send, Lightbulb } from 'lucide-react';

interface CognitiveDistortion {
    id: string;
    name: string;
    description: string;
    example: string;
    detected: number;
    reframe: string;
}

const DISTORTIONS: CognitiveDistortion[] = [
    { id: 'mind-reading', name: 'Mind Reading', description: 'You assume you know what other people are thinking — usually that they\'re judging you negatively. You treat these assumptions as facts without checking.', example: '"They didn\'t respond to my message because they think I\'m annoying."', detected: 78, reframe: 'Challenge: What evidence do I actually have? People don\'t respond for hundreds of reasons — most have nothing to do with you.' },
    { id: 'catastrophizing', name: 'Catastrophizing', description: 'You jump to the worst possible outcome. A small setback becomes evidence that everything is falling apart.', example: '"I made one mistake at work, so I\'ll probably get fired. Then I won\'t be able to pay rent. My life is over."', detected: 65, reframe: 'Challenge: Is this the most LIKELY outcome, or just the scariest? What actually happened last time you made a mistake?' },
    { id: 'all-or-nothing', name: 'All-or-Nothing Thinking', description: 'You see things in black and white. If something isn\'t perfect, it\'s a failure. There\'s no middle ground.', example: '"I broke my diet today, so the whole week is ruined. I might as well give up."', detected: 72, reframe: 'Challenge: Is there a spectrum between perfect and terrible? What would "good enough" look like?' },
    { id: 'should-statements', name: 'Should Statements', description: 'You torture yourself with "should," "must," and "ought to." These rules create guilt when applied to yourself and resentment when applied to others.', example: '"I should be further ahead in life by now. I should be more confident. They should know how I feel."', detected: 81, reframe: 'Challenge: Replace "should" with "would like to." Feel the difference? "Should" implies failure. "Would like to" implies aspiration.' },
    { id: 'emotional-reasoning', name: 'Emotional Reasoning', description: 'You believe something is true because you FEEL it. "I feel stupid, therefore I am stupid." Emotions are information, not facts.', example: '"I feel like a fraud, so I must actually be one."', detected: 58, reframe: 'Challenge: Would a jury convict you based on this feeling alone? What would a friend say about this evidence?' },
    { id: 'personalization', name: 'Personalization', description: 'You take responsibility for things that aren\'t your fault. If someone is in a bad mood, you assume you caused it.', example: '"My friend cancelled plans — I must have done something wrong."', detected: 52, reframe: 'Challenge: Other people\'s moods are complex. Unless they explicitly told you it\'s about you, it probably isn\'t.' },
    { id: 'filtering', name: 'Mental Filtering', description: 'You focus exclusively on the negative detail and ignore all positives. One critical comment erases 50 compliments.', example: '"Sure, 9 people loved my presentation, but that one person looked bored. It must have been bad."', detected: 68, reframe: 'Challenge: Write down ALL the data — positive, neutral, and negative. Do the proportions match your emotional response?' },
];

interface ThoughtRecord {
    situation: string;
    thought: string;
    distortion: string;
    evidence: string;
    reframe: string;
}

export default function CognitiveRestructuring() {
    const navigate = useNavigate();
    const [expandedId, setExpandedId] = useState<string | null>(null);
    const [showBuilder, setShowBuilder] = useState(false);
    const [record, setRecord] = useState<ThoughtRecord>({ situation: '', thought: '', distortion: '', evidence: '', reframe: '' });
    const [saved, setSaved] = useState(false);

    const handleSave = () => { if (record.situation.trim() && record.thought.trim()) { setSaved(true); setTimeout(() => setSaved(false), 3000); } };

    return (
        <div className="min-h-screen bg-[#020108] text-white font-sans relative overflow-x-hidden">
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-20%] right-[-10%] w-[50%] h-[50%] bg-blue-950/12 rounded-full blur-[160px]" />
            </div>

            <div className="relative z-10 max-w-3xl mx-auto px-6 md:px-12 py-8">
                <header className="flex items-center gap-4 mb-8">
                    <motion.button whileHover={{ scale: 1.1, x: -3 }} onClick={() => navigate('/dashboard')}
                        className="p-2 rounded-xl bg-white/[0.03] border border-white/[0.04] hover:bg-white/[0.05] transition-colors">
                        <ArrowLeft className="w-5 h-5 text-white/30" />
                    </motion.button>
                    <div className="flex-1">
                        <h1 className="text-2xl font-[200] text-white tracking-tight">Cognitive Restructuring</h1>
                        <p className="text-xs text-white/20 mt-0.5">Rewriting the lies your brain tells you</p>
                    </div>
                    <Brain className="w-6 h-6 text-blue-400/40" />
                </header>

                {/* CBT Intro */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                    className="rounded-2xl border border-blue-500/10 bg-blue-500/[0.02] p-6 mb-8">
                    <p className="text-sm text-white/30 leading-relaxed">
                        <span className="text-blue-300 font-medium">Cognitive Behavioral Therapy (CBT)</span> is the most evidence-backed form of psychotherapy.
                        Its core insight: <span className="text-white font-medium">your thoughts create your emotions, not the other way around.</span>
                        Change the thought pattern, change the feeling. Below are the distortions detected in your reflections.
                    </p>
                </motion.div>

                {/* Distortions */}
                <h3 className="text-xs font-bold text-white/20 uppercase tracking-[0.2em] mb-4 px-1 flex items-center gap-2">
                    <AlertTriangle className="w-3.5 h-3.5" /> Your Detected Distortions
                </h3>
                <div className="space-y-3 mb-8">
                    {DISTORTIONS.map((d, i) => {
                        const expanded = expandedId === d.id;
                        return (
                            <motion.div key={d.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 + i * 0.04 }}
                                className="rounded-2xl border border-white/[0.04] bg-white/[0.015] overflow-hidden">
                                <button onClick={() => setExpandedId(expanded ? null : d.id)}
                                    className="w-full p-5 text-left hover:bg-white/[0.02] transition-colors flex items-center gap-3">
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-2 mb-1">
                                            <span className="text-sm font-medium text-white">{d.name}</span>
                                            <span className={`text-[9px] font-bold uppercase tracking-[0.15em] px-2 py-0.5 rounded ${d.detected >= 70 ? 'text-rose-400 bg-rose-500/10' : d.detected >= 50 ? 'text-amber-400 bg-amber-500/10' : 'text-white/30 bg-white/[0.03]'}`}>
                                                {d.detected}% detected
                                            </span>
                                        </div>
                                        <p className="text-xs text-white/20 truncate">{d.description.slice(0, 90)}...</p>
                                    </div>
                                    <ChevronRight className={`w-5 h-5 text-white/15 shrink-0 transition-transform ${expanded ? 'rotate-90' : ''}`} />
                                </button>

                                <AnimatePresence>
                                    {expanded && (
                                        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                                            <div className="px-5 pb-5 border-t border-white/[0.04] pt-4 space-y-4">
                                                <p className="text-sm text-white/40 leading-relaxed">{d.description}</p>
                                                <div className="rounded-xl bg-rose-500/[0.04] border border-rose-500/10 p-4">
                                                    <p className="text-[9px] font-bold text-rose-400 uppercase tracking-[0.2em] mb-1">Example in Your Life</p>
                                                    <p className="text-xs text-white/30 italic">{d.example}</p>
                                                </div>
                                                <div className="rounded-xl bg-emerald-500/[0.04] border border-emerald-500/10 p-4">
                                                    <div className="flex items-center gap-2 mb-1">
                                                        <RefreshCw className="w-3 h-3 text-emerald-400" />
                                                        <p className="text-[9px] font-bold text-emerald-400 uppercase tracking-[0.2em]">Reframe</p>
                                                    </div>
                                                    <p className="text-xs text-white/30 leading-relaxed">{d.reframe}</p>
                                                </div>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        );
                    })}
                </div>

                {/* Thought Record Builder */}
                <motion.button whileHover={{ scale: 1.01 }} onClick={() => setShowBuilder(!showBuilder)}
                    className="w-full p-5 rounded-2xl border border-indigo-500/15 bg-indigo-500/[0.03] flex items-center gap-3 mb-4">
                    <Lightbulb className="w-5 h-5 text-indigo-400" />
                    <div className="text-left flex-1">
                        <p className="text-sm font-medium text-white">Thought Record Builder</p>
                        <p className="text-xs text-white/20">Practice rewriting a negative thought right now</p>
                    </div>
                    <ChevronRight className={`w-5 h-5 text-indigo-400 transition-transform ${showBuilder ? 'rotate-90' : ''}`} />
                </motion.button>

                <AnimatePresence>
                    {showBuilder && (
                        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                            <div className="rounded-2xl border border-white/[0.04] bg-white/[0.015] p-6 space-y-4 mb-8">
                                {[
                                    { key: 'situation' as const, label: 'The Situation', placeholder: 'What happened? Just the facts.' },
                                    { key: 'thought' as const, label: 'The Automatic Thought', placeholder: 'What thought popped into your head?' },
                                    { key: 'distortion' as const, label: 'The Distortion', placeholder: 'Which distortion from above does this match?' },
                                    { key: 'evidence' as const, label: 'Evidence Against It', placeholder: 'What facts contradict this thought?' },
                                    { key: 'reframe' as const, label: 'The Reframe', placeholder: 'Write a more balanced, realistic thought.' },
                                ].map((field) => (
                                    <div key={field.key}>
                                        <div className="flex items-center gap-2 mb-1.5">
                                            <Pen className="w-3 h-3 text-white/20" />
                                            <span className="text-[10px] font-bold text-white/20 uppercase tracking-[0.2em]">{field.label}</span>
                                        </div>
                                        <textarea value={record[field.key]}
                                            onChange={(e) => { setRecord({ ...record, [field.key]: e.target.value }); setSaved(false); }}
                                            placeholder={field.placeholder}
                                            className="w-full bg-white/[0.02] border border-white/[0.04] rounded-xl p-3 text-white text-sm min-h-[48px] resize-none focus:outline-none focus:ring-1 focus:ring-blue-500/20 placeholder:text-white/10 transition-all duration-500" />
                                    </div>
                                ))}
                                <div className="flex justify-end">
                                    <button onClick={handleSave} disabled={!record.situation.trim() || !record.thought.trim()}
                                        className={`px-5 py-2 rounded-xl text-sm font-medium flex items-center gap-2 transition-all disabled:opacity-30 ${saved ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/20' : 'bg-white/[0.04] text-white border border-white/[0.05]'}`}>
                                        <Send className="w-3.5 h-3.5" /> {saved ? 'Saved ✓' : 'Save Record'}
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Footer */}
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
                    className="text-center py-8">
                    <p className="text-white/20 text-sm italic">"Between stimulus and response there is a space. In that space is our power to choose our response."</p>
                    <p className="text-white/10 text-xs mt-1">— Viktor Frankl</p>
                </motion.div>
            </div>
        </div>
    );
}
