import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Scale, ChevronRight, Clock, RotateCcw, AlertTriangle } from 'lucide-react';

interface Dilemma {
    id: string;
    scenario: string;
    pressure: string;
    optionA: { label: string; value: string; reasoning: string };
    optionB: { label: string; value: string; reasoning: string };
    stakes: 'low' | 'medium' | 'high' | 'extreme';
    domain: string;
    revealedValue: string;
    insight: string;
}

const DILEMMAS: Dilemma[] = [
    {
        id: 'd1',
        scenario: 'Your best friend asks you to vouch for them at a job interview. You know their work ethic has been inconsistent — they can be brilliant on good days but often miss deadlines. The role requires reliability.',
        pressure: 'They need this job. Rent is due. Your friendship is at stake.',
        optionA: { label: 'Vouch for them honestly', value: 'integrity', reasoning: 'You tell the interviewer your friend is talented but transparency requires noting the inconsistency. You suggest ways the company could support them.' },
        optionB: { label: 'Give them the perfect reference', value: 'loyalty', reasoning: 'Your friend needs this. Everybody exaggerates in references. You focus on their best qualities and leave out the negatives.' },
        stakes: 'high',
        domain: 'Loyalty vs. Integrity',
        revealedValue: 'This reveals whether you prioritize truth even at personal cost, or whether loyalty to individuals trumps accuracy.',
        insight: 'Neither answer is wrong — but they reveal fundamentally different frameworks. People who consistently choose integrity here tend to build relationships on explicit truth. People who choose loyalty tend to build relationships on unconditional support.'
    },
    {
        id: 'd2',
        scenario: 'You discover a colleague is being paid 40% more than you for the same role. When you ask management, they say "compensation is confidential" and imply you should be grateful for your salary.',
        pressure: 'Pushing back could label you as "difficult." Staying quiet means accepting the inequity.',
        optionA: { label: 'Advocate for yourself', value: 'justice', reasoning: 'You compile market data, document comparable work, and formally request a salary review. If denied, you explore other options.' },
        optionB: { label: 'Let it go and focus', value: 'pragmatism', reasoning: 'You channel the energy into performing so well that your next review or next job gives you leverage. You don\'t burn bridges.' },
        stakes: 'high',
        domain: 'Justice vs. Pragmatism',
        revealedValue: 'This reveals whether you seek systemic fairness even when risky, or whether you optimize for personal outcomes within existing systems.',
        insight: 'Advocates for justice tend to be agents of change but can exhaust themselves fighting systems. Pragmatists tend to accumulate power quietly but may internalize inequities.'
    },
    {
        id: 'd3',
        scenario: 'Someone shares a deeply personal secret with you. Later, another friend is about to make a major life decision that would be significantly affected by knowing this secret.',
        pressure: 'Staying silent could let your friend walk into a preventable disaster. Speaking up violates a sacred trust.',
        optionA: { label: 'Keep the secret', value: 'trust', reasoning: 'A confidence given to you is sacred. You find ways to guide your friend\'s decision without revealing the information, even if indirect methods are less effective.' },
        optionB: { label: 'Share what you know', value: 'protection', reasoning: 'Protecting someone from genuine harm takes priority. You share only the minimum necessary and accept the consequences with the original confider.' },
        stakes: 'extreme',
        domain: 'Confidentiality vs. Protection',
        revealedValue: 'This reveals whether you view trust as absolute or contextual — and what you consider sacred.',
        insight: 'People who maintain confidentiality under all circumstances are rare — and valued by those who need absolute safety. People who break it for protection often have a strong guardian instinct.'
    },
    {
        id: 'd4',
        scenario: 'You\'ve been in a relationship for 3 years. It\'s comfortable and your partner loves you deeply. But you\'ve slowly realized you\'re not being your authentic self — you\'ve been editing your personality to keep the peace.',
        pressure: 'Leaving means hurting someone who adores you. Staying means a slow erosion of your identity.',
        optionA: { label: 'Have the hard conversation', value: 'authenticity', reasoning: 'You tell your partner who you really are and what you need, even if it ends the relationship. You refuse to live as an edited version of yourself.' },
        optionB: { label: 'Adapt and maintain', value: 'commitment', reasoning: 'All relationships require compromise. You work on finding middle ground and accept that no partner will see 100% of who you are.' },
        stakes: 'extreme',
        domain: 'Authenticity vs. Commitment',
        revealedValue: 'This reveals whether you believe relationships require full transparency or whether you see adaptation as a form of love.',
        insight: 'People who choose authenticity at all costs tend to have fewer but deeper relationships. People who choose commitment tend to build stable communities but may suppress parts of themselves.'
    },
    {
        id: 'd5',
        scenario: 'A stranger drops their wallet. Inside you find $2,000 in cash and an ID. You\'re financially struggling — this money would pay off your overdue electric bill and buy groceries for a month.',
        pressure: 'No one saw. No cameras. The person will never know it was you.',
        optionA: { label: 'Return everything', value: 'principle', reasoning: 'You track down the owner and return the wallet with all cash intact. Your principles don\'t flex based on circumstance.' },
        optionB: { label: 'Take what you need', value: 'survival', reasoning: 'You keep enough to cover your immediate needs and mail back the rest anonymously. Survival sometimes requires moral flexibility.' },
        stakes: 'medium',
        domain: 'Principle vs. Survival',
        revealedValue: 'This reveals whether your ethics are absolute or situational — and neither is inherently wrong.',
        insight: 'Principled absolutists build reputations that compound over decades. Situational ethicists are often more adaptable but may find it harder to define their own boundaries.'
    },
    {
        id: 'd6',
        scenario: 'Your team at work made a significant error that cost the company revenue. Your manager asks who was responsible. You made the critical mistake, but a newer team member was also involved in a minor way.',
        pressure: 'Taking full blame could derail your career. Distributing blame protects you but harms someone more vulnerable.',
        optionA: { label: 'Take full responsibility', value: 'accountability', reasoning: 'You own the mistake entirely. You explain exactly what happened, what you learned, and what you\'ll change. The newer colleague is cleared.' },
        optionB: { label: 'Present it as a team failure', value: 'self-preservation', reasoning: 'You frame it as a systemic issue that multiple people contributed to, which is partially true. This distributes the consequences fairly across the team.' },
        stakes: 'high',
        domain: 'Accountability vs. Self-Preservation',
        revealedValue: 'This reveals whether you absorb consequences fully or distribute them — and how you define fairness under fire.',
        insight: 'Absolute accountability builds enormous trust but can be self-destructive. Distributed responsibility is often more accurate but can undermine personal credibility.'
    },
];

const STAKES_CONFIG = {
    low: { label: 'Low Stakes', color: 'text-white/30', bg: 'bg-slate-500/10', border: 'border-slate-500/15' },
    medium: { label: 'Medium', color: 'text-blue-400', bg: 'bg-blue-500/10', border: 'border-blue-500/15' },
    high: { label: 'High Stakes', color: 'text-amber-400', bg: 'bg-amber-500/10', border: 'border-amber-500/15' },
    extreme: { label: 'Extreme', color: 'text-rose-400', bg: 'bg-rose-500/10', border: 'border-rose-500/15' },
};

export default function MoralCompass() {
    const navigate = useNavigate();
    const [currentIdx, setCurrentIdx] = useState(0);
    const [choice, setChoice] = useState<'A' | 'B' | null>(null);
    const [revealed, setRevealed] = useState(false);
    const [history, setHistory] = useState<{ dilemmaId: string; choice: 'A' | 'B' }[]>([]);

    const dilemma = DILEMMAS[currentIdx];
    const stakesCfg = STAKES_CONFIG[dilemma.stakes];

    const handleChoice = (c: 'A' | 'B') => {
        setChoice(c);
        setRevealed(true);
        setHistory(prev => [...prev, { dilemmaId: dilemma.id, choice: c }]);
    };

    const nextDilemma = () => {
        if (currentIdx < DILEMMAS.length - 1) {
            setCurrentIdx(prev => prev + 1);
            setChoice(null);
            setRevealed(false);
        }
    };

    const chosenOption = choice === 'A' ? dilemma.optionA : choice === 'B' ? dilemma.optionB : null;

    // Calculate value profile from history
    const valueProfile = history.reduce<Record<string, number>>((acc, h) => {
        const d = DILEMMAS.find(x => x.id === h.dilemmaId);
        if (d) {
            const val = h.choice === 'A' ? d.optionA.value : d.optionB.value;
            acc[val] = (acc[val] || 0) + 1;
        }
        return acc;
    }, {});

    return (
        <div className="min-h-screen bg-[#020108] text-white font-sans relative overflow-x-hidden">
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-rose-950/10 rounded-full blur-[160px]" />
                <div className="absolute bottom-[-15%] right-[-10%] w-[40%] h-[40%] bg-indigo-950/10 rounded-full blur-[140px]" />
            </div>

            <div className="relative z-10 max-w-2xl mx-auto px-6 md:px-12 py-8">
                <header className="flex items-center gap-4 mb-8">
                    <motion.button whileHover={{ scale: 1.1, x: -3 }} onClick={() => navigate('/dashboard')}
                        className="p-2 rounded-xl bg-white/[0.03] border border-white/[0.04] hover:bg-white/[0.05] transition-colors">
                        <ArrowLeft className="w-5 h-5 text-white/30" />
                    </motion.button>
                    <div className="flex-1">
                        <h1 className="text-2xl font-[200] text-white tracking-tight">Moral Compass</h1>
                        <p className="text-xs text-white/20 mt-0.5">Reveal who you are under pressure — not who you wish you were</p>
                    </div>
                    <Scale className="w-6 h-6 text-rose-400/40" />
                </header>

                {/* Explanation */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                    className="rounded-2xl border border-rose-500/10 bg-rose-500/[0.02] p-6 mb-6">
                    <p className="text-sm text-white/30 leading-relaxed">
                        <span className="text-rose-300 font-medium">Your values are tested when there's a cost to them.</span> Easy situations reveal nothing. Mirror presents dilemmas with real emotional weight — because who you are under pressure is who you actually are. Your choices here shape your trust profile and how you're matched.
                    </p>
                </motion.div>

                {/* Progress */}
                <div className="flex items-center gap-2 mb-6">
                    {DILEMMAS.map((_, i) => (
                        <div key={i} className={`flex-1 h-1 rounded-full transition-all ${i < currentIdx ? 'bg-indigo-500/60' : i === currentIdx ? 'bg-indigo-400' : 'bg-white/[0.03]'}`} />
                    ))}
                    <span className="text-[10px] text-white/15 font-mono ml-2">{currentIdx + 1}/{DILEMMAS.length}</span>
                </div>

                {/* Dilemma Card */}
                <AnimatePresence mode="wait">
                    <motion.div
                        key={dilemma.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="rounded-2xl border border-white/[0.04] bg-white/[0.015] backdrop-blur-xl p-7 mb-6"
                    >
                        {/* Domain & Stakes */}
                        <div className="flex items-center gap-2 mb-4">
                            <span className={`text-[9px] font-bold uppercase tracking-[0.15em] ${stakesCfg.color} ${stakesCfg.bg} ${stakesCfg.border} border px-2 py-0.5 rounded`}>
                                {stakesCfg.label}
                            </span>
                            <span className="text-[10px] text-white/15">{dilemma.domain}</span>
                        </div>

                        {/* Scenario */}
                        <p className="text-sm text-white/40 leading-relaxed mb-4">{dilemma.scenario}</p>

                        {/* Pressure */}
                        <div className="flex items-start gap-2 p-3 rounded-lg bg-amber-500/[0.04] border border-amber-500/10 mb-6">
                            <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                            <p className="text-[10px] text-amber-300/80 leading-relaxed">{dilemma.pressure}</p>
                        </div>

                        {/* Options */}
                        <div className="space-y-3">
                            <motion.button
                                whileHover={!revealed ? { scale: 1.01 } : {}}
                                onClick={() => !revealed && handleChoice('A')}
                                disabled={revealed}
                                className={`w-full text-left p-4 rounded-xl border transition-all ${choice === 'A'
                                    ? 'border-indigo-500/30 bg-indigo-500/10'
                                    : revealed ? 'border-white/[0.03] bg-white/[0.005] opacity-50' : 'border-white/[0.04] bg-white/[0.02] hover:bg-white/[0.03] cursor-pointer'
                                    }`}
                            >
                                <p className="text-sm font-medium text-white mb-1">{dilemma.optionA.label}</p>
                                {(choice === 'A' && revealed) && (
                                    <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-[10px] text-white/30 leading-relaxed mt-2">
                                        {dilemma.optionA.reasoning}
                                    </motion.p>
                                )}
                            </motion.button>

                            <motion.button
                                whileHover={!revealed ? { scale: 1.01 } : {}}
                                onClick={() => !revealed && handleChoice('B')}
                                disabled={revealed}
                                className={`w-full text-left p-4 rounded-xl border transition-all ${choice === 'B'
                                    ? 'border-purple-500/30 bg-purple-500/10'
                                    : revealed ? 'border-white/[0.03] bg-white/[0.005] opacity-50' : 'border-white/[0.04] bg-white/[0.02] hover:bg-white/[0.03] cursor-pointer'
                                    }`}
                            >
                                <p className="text-sm font-medium text-white mb-1">{dilemma.optionB.label}</p>
                                {(choice === 'B' && revealed) && (
                                    <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-[10px] text-white/30 leading-relaxed mt-2">
                                        {dilemma.optionB.reasoning}
                                    </motion.p>
                                )}
                            </motion.button>
                        </div>
                    </motion.div>
                </AnimatePresence>

                {/* Revealed Insight */}
                <AnimatePresence>
                    {revealed && chosenOption && (
                        <motion.div
                            initial={{ opacity: 0, y: 20, height: 0 }}
                            animate={{ opacity: 1, y: 0, height: 'auto' }}
                            exit={{ opacity: 0 }}
                            className="space-y-4 mb-6"
                        >
                            <div className="rounded-2xl border border-indigo-500/10 bg-indigo-500/[0.02] p-6">
                                <h3 className="text-xs font-bold text-indigo-400 uppercase tracking-[0.2em] mb-2">What This Reveals</h3>
                                <p className="text-xs text-white/30 leading-relaxed">{dilemma.revealedValue}</p>
                            </div>
                            <div className="rounded-2xl border border-white/[0.04] bg-white/[0.01] p-6">
                                <h3 className="text-xs font-bold text-white/20 uppercase tracking-[0.2em] mb-2">Deeper Insight</h3>
                                <p className="text-xs text-white/30 leading-relaxed">{dilemma.insight}</p>
                            </div>
                            <div className="rounded-xl border border-white/[0.04] bg-white/[0.01] p-4">
                                <div className="flex items-center gap-2 mb-1">
                                    <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-[0.15em]">Value Identified</span>
                                </div>
                                <span className="text-sm text-white capitalize">{chosenOption.value}</span>
                            </div>

                            {currentIdx < DILEMMAS.length - 1 ? (
                                <motion.button
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    onClick={nextDilemma}
                                    className="w-full py-3 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-sm font-medium flex items-center justify-center gap-2 hover:bg-indigo-500/15 transition-all duration-500"
                                >
                                    Next Dilemma <ChevronRight className="w-4 h-4" />
                                </motion.button>
                            ) : (
                                /* Final Summary */
                                <div className="rounded-2xl border border-amber-500/15 bg-amber-500/[0.03] p-6">
                                    <h3 className="text-sm font-medium text-white mb-3">Your Moral Profile</h3>
                                    <div className="space-y-2 mb-4">
                                        {Object.entries(valueProfile).sort(([, a], [, b]) => b - a).map(([value, count]) => (
                                            <div key={value} className="flex items-center gap-3">
                                                <span className="text-xs text-white/30 w-28 capitalize">{value}</span>
                                                <div className="flex-1 h-1.5 bg-white/[0.03] rounded-full overflow-hidden">
                                                    <div className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full"
                                                        style={{ width: `${(count / history.length) * 100}%` }} />
                                                </div>
                                                <span className="text-[10px] text-white/15 font-mono">{count}</span>
                                            </div>
                                        ))}
                                    </div>
                                    <p className="text-xs text-white/20 leading-relaxed">
                                        These choices shape your trust profile and influence how Mirror matches you with people who share — or complement — your moral framework.
                                    </p>
                                    <motion.button
                                        whileHover={{ scale: 1.02 }}
                                        onClick={() => { setCurrentIdx(0); setChoice(null); setRevealed(false); setHistory([]); }}
                                        className="flex items-center gap-2 text-xs text-white/20 hover:text-white mt-3 transition-colors"
                                    >
                                        <RotateCcw className="w-3 h-3" /> Retake with fresh eyes
                                    </motion.button>
                                </div>
                            )}
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Timer hint */}
                {!revealed && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
                        className="flex items-center gap-2 justify-center text-white/10 text-xs">
                        <Clock className="w-3 h-3" /> Take your time. First instinct is often most honest.
                    </motion.div>
                )}
            </div>
        </div>
    );
}
