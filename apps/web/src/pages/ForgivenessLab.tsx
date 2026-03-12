import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Heart, ChevronRight, Pen, Send, User } from 'lucide-react';

interface ForgivenessEntry {
    id: string;
    type: 'self' | 'other';
    title: string;
    prompt: string;
    steps: { step: string; instruction: string }[];
}

const FORGIVENESS_WORK: ForgivenessEntry[] = [
    {
        id: 'self-mistakes', type: 'self', title: 'Forgiving Your Mistakes', prompt: 'Name a decision you still punish yourself for. Not the small ones — the one that wakes you at 3 AM.', steps: [
            { step: 'Name It', instruction: 'Write what happened. Just the facts, without judgment or justification.' },
            { step: 'Feel It', instruction: 'Let the shame, guilt, or regret surface. Don\'t intellectualize it. Just feel it in your body. Where does it live?' },
            { step: 'Understand It', instruction: 'Write what you were going through when you made that decision. What were you afraid of? What did you not know yet?' },
            { step: 'Release It', instruction: 'Write: "I did the best I could with what I knew then. I know more now. I release the judgment."' },
        ]
    },
    {
        id: 'self-unlived', type: 'self', title: 'Forgiving Your Unlived Life', prompt: 'What dream did you abandon? What version of yourself did you let die?', steps: [
            { step: 'Acknowledge', instruction: 'Name the life you didn\'t live. The career. The relationship. The move. The risk.' },
            { step: 'Grieve', instruction: 'Let yourself mourn that version of yourself. It\'s real grief for a real loss.' },
            { step: 'Accept', instruction: 'Write what choosing that path would have cost you. Every choice is a sacrifice.' },
            { step: 'Integrate', instruction: 'Ask: Can any element of that unlived dream still be incorporated into your current life?' },
        ]
    },
    {
        id: 'other-betrayal', type: 'other', title: 'Forgiving Someone Who Hurt You', prompt: 'This is not about condoning what they did. Forgiveness is dropping the weight so YOU can walk forward.', steps: [
            { step: 'Name the Wound', instruction: 'Describe exactly what they did and how it made you feel. Be specific. Vague pain stays forever.' },
            { step: 'Understand Their Why', instruction: 'Not to excuse them — but to understand: What were they going through? What were they afraid of? Hurt people hurt people.' },
            { step: 'Measure the Cost', instruction: 'How much energy do you spend carrying this? How has unforgiveness changed who you are? Is the person you\'ve become from this bitterness who you want to be?' },
            { step: 'Choose Freedom', instruction: 'Forgiveness isn\'t a feeling — it\'s a decision. Write: "I choose to release this. Not because they deserve it, but because I do."' },
        ]
    },
    {
        id: 'other-parent', type: 'other', title: 'Forgiving a Parent', prompt: 'The deepest and most necessary forgiveness. Your parents were also children once, also wounded, also doing their best with broken tools.', steps: [
            { step: 'The Wound', instruction: 'What did they fail to give you that you needed? What did they give you that you didn\'t need?' },
            { step: 'Their Story', instruction: 'What do you know about their childhood? Their parents? Their struggles? Understanding doesn\'t excuse — it humanizes.' },
            { step: 'The Inheritance', instruction: 'Which of their patterns do you carry? Name the behaviors you inherited that you want to break.' },
            { step: 'The Letter', instruction: 'Write a letter you\'ll never send. Say everything. Then write: "You were human. I am human. We continue."' },
        ]
    },
];

export default function ForgivenessLab() {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState<'self' | 'other'>('self');
    const [expandedId, setExpandedId] = useState<string | null>(null);
    const [currentStep, setCurrentStep] = useState(0);
    const [journal, setJournal] = useState('');
    const [saved, setSaved] = useState(false);

    const filtered = FORGIVENESS_WORK.filter(f => f.type === activeTab);

    const handleExpand = (id: string) => {
        setExpandedId(expandedId === id ? null : id);
        setCurrentStep(0); setJournal(''); setSaved(false);
    };

    const handleSave = () => { if (journal.trim()) { setSaved(true); setTimeout(() => setSaved(false), 2000); } };

    return (
        <div className="min-h-screen bg-[#020108] text-white font-sans relative overflow-x-hidden">
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-rose-950/10 rounded-full blur-[160px]" />
            </div>

            <div className="relative z-10 max-w-3xl mx-auto px-6 md:px-12 py-8">
                <header className="flex items-center gap-4 mb-8">
                    <motion.button whileHover={{ scale: 1.1, x: -3 }} onClick={() => navigate('/dashboard')}
                        className="p-2 rounded-xl bg-white/[0.03] border border-white/[0.04] hover:bg-white/[0.05] transition-colors">
                        <ArrowLeft className="w-5 h-5 text-white/30" />
                    </motion.button>
                    <div className="flex-1">
                        <h1 className="text-2xl font-[200] text-white tracking-tight">Forgiveness Lab</h1>
                        <p className="text-xs text-white/20 mt-0.5">Releasing the weight you were never meant to carry</p>
                    </div>
                    <Heart className="w-6 h-6 text-rose-400/40" />
                </header>

                {/* Intro */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                    className="rounded-2xl border border-rose-500/10 bg-rose-500/[0.02] p-6 mb-8">
                    <p className="text-sm text-white/30 leading-relaxed">
                        <span className="text-rose-300 font-medium">Forgiveness is not approval.</span> It is not saying what happened was okay. It is the conscious decision to stop letting the past poison the present. It is the most difficult — and most liberating — psychological work a human being can do.
                    </p>
                </motion.div>

                {/* Tabs */}
                <div className="flex gap-2 mb-6">
                    <button onClick={() => { setActiveTab('self'); setExpandedId(null); }}
                        className={`flex-1 py-3 rounded-xl text-xs font-medium transition-all ${activeTab === 'self' ? 'bg-indigo-500/10 text-indigo-300 border border-indigo-500/20' : 'bg-white/[0.02] text-white/20 border border-white/[0.04]'}`}>
                        <User className="w-3 h-3 inline mr-1" /> Self-Forgiveness
                    </button>
                    <button onClick={() => { setActiveTab('other'); setExpandedId(null); }}
                        className={`flex-1 py-3 rounded-xl text-xs font-medium transition-all ${activeTab === 'other' ? 'bg-rose-500/10 text-rose-300 border border-rose-500/20' : 'bg-white/[0.02] text-white/20 border border-white/[0.04]'}`}>
                        <Heart className="w-3 h-3 inline mr-1" /> Forgiving Others
                    </button>
                </div>

                {/* Entries */}
                <div className="space-y-4">
                    {filtered.map((entry, i) => {
                        const expanded = expandedId === entry.id;
                        return (
                            <motion.div key={entry.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.06 }}
                                className="rounded-2xl border border-white/[0.04] bg-white/[0.015] overflow-hidden">
                                <button onClick={() => handleExpand(entry.id)}
                                    className="w-full p-6 text-left hover:bg-white/[0.02] transition-colors flex items-center gap-3">
                                    <div className="flex-1">
                                        <h3 className="text-base font-medium text-white mb-1">{entry.title}</h3>
                                        <p className="text-xs text-white/20">{entry.prompt}</p>
                                    </div>
                                    <ChevronRight className={`w-5 h-5 text-white/15 shrink-0 transition-transform ${expanded ? 'rotate-90' : ''}`} />
                                </button>

                                <AnimatePresence>
                                    {expanded && (
                                        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                                            <div className="px-6 pb-6 border-t border-white/[0.04] pt-5">
                                                {/* Steps */}
                                                <div className="flex gap-2 mb-6 overflow-x-auto">
                                                    {entry.steps.map((s, si) => (
                                                        <button key={si} onClick={() => { setCurrentStep(si); setJournal(''); setSaved(false); }}
                                                            className={`px-3 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${currentStep === si ? 'bg-white/[0.05] text-white' : 'bg-white/[0.02] text-white/20'}`}>
                                                            {si + 1}. {s.step}
                                                        </button>
                                                    ))}
                                                </div>

                                                {/* Current Step */}
                                                <div className="rounded-xl bg-white/[0.02] border border-white/[0.04] p-5 mb-4">
                                                    <p className="text-[10px] font-bold text-white/20 uppercase tracking-[0.2em] mb-2">Step {currentStep + 1}: {entry.steps[currentStep].step}</p>
                                                    <p className="text-sm text-white/40 leading-relaxed">{entry.steps[currentStep].instruction}</p>
                                                </div>

                                                {/* Journal */}
                                                <div className="flex items-center gap-2 mb-2">
                                                    <Pen className="w-3 h-3 text-white/20" />
                                                    <span className="text-[10px] text-white/20 uppercase tracking-[0.2em]">Your Words</span>
                                                </div>
                                                <textarea value={journal} onChange={(e) => { setJournal(e.target.value); setSaved(false); }}
                                                    placeholder="Write without judgment..."
                                                    className="w-full bg-white/[0.02] border border-white/[0.04] rounded-xl p-4 text-white text-sm min-h-[80px] resize-none focus:outline-none focus:ring-1 focus:ring-rose-500/20 placeholder:text-white/10 transition-all duration-500" />
                                                <div className="flex justify-end mt-2">
                                                    <button onClick={handleSave} disabled={!journal.trim()}
                                                        className={`px-4 py-2 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-all disabled:opacity-30 ${saved ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/20' : 'bg-white/[0.04] text-white border border-white/[0.05]'}`}>
                                                        <Send className="w-3 h-3" /> {saved ? 'Saved ✓' : 'Save'}
                                                    </button>
                                                </div>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
