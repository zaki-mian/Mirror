import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Shield, Lock, Eye, Trash2, Download, ChevronRight, CheckCircle2, TrendingUp, FileCheck } from 'lucide-react';

interface DataRight {
    id: string;
    label: string;
    exercised: boolean;
}

export default function PrivacyPolicy() {
    const navigate = useNavigate();
    const [expandedIdx, setExpandedIdx] = useState<number | null>(null);
    const [rights, setRights] = useState<DataRight[]>([
        { id: 'export', label: 'Export Data', exercised: false },
        { id: 'review', label: 'Review Collection', exercised: false },
        { id: 'optout', label: 'Opt-out Analytics', exercised: false },
        { id: 'delete', label: 'Request Deletion', exercised: false },
    ]);

    const toggleRight = (id: string) => setRights(r => r.map(x => x.id === id ? { ...x, exercised: !x.exercised } : x));
    const exercisedCount = rights.filter(r => r.exercised).length;
    const trustScore = Math.round((exercisedCount / rights.length) * 100);

    const sections = [
        { icon: <Shield className="w-4 h-4 text-emerald-400" />, title: 'Our Core Promise', content: 'Mirror exists to help you understand yourself honestly. We will never sell your data, share your reflections, or expose your behavioral patterns to third parties. Your self-discovery journey is yours alone.' },
        { icon: <Lock className="w-4 h-4 text-violet-400" />, title: 'Data Encryption', content: 'All Truth Journal entries are end-to-end encrypted. Your behavioral data is anonymized before being used for pattern matching and insights. Even our team cannot read your private reflections.' },
        { icon: <Eye className="w-4 h-4 text-cyan-400" />, title: 'What We Collect', items: ['Tool engagement patterns (which tools you use and when)', 'Reflection metadata (word count, frequency — not content)', 'Moral Compass choices (for value alignment scoring)', 'Behavioral consistency signals (action-word alignment)', 'Connection interaction patterns (reciprocity, depth)'] },
        { icon: <Eye className="w-4 h-4 text-amber-400" />, title: 'What We Never Collect', items: ['Journal entry text (encrypted at rest, never processed in plaintext)', 'Location data', 'Contact lists or phone data', 'Browsing history outside Mirror', 'Biometric data'] },
        { icon: <Shield className="w-4 h-4 text-indigo-400" />, title: 'How Matching Works', content: 'Mirror matches users based on anonymized behavioral fingerprints — your moral framework alignment, vulnerability depth, and consistency patterns. Matches never see your raw data. They only see compatibility scores and shared value labels.' },
        { icon: <Download className="w-4 h-4 text-blue-400" />, title: 'Data Export & Deletion', content: 'You can export all your data as a JSON file at any time from Settings → Privacy & Data. You can also permanently delete your account and all associated data — this is irreversible and completed within 48 hours.' },
        { icon: <Trash2 className="w-4 h-4 text-rose-400" />, title: 'Third-Party Sharing', content: 'Mirror does not share your personal data with advertisers, data brokers, or any third party. We do not display ads. We do not build advertising profiles. Our business model is built on trust, not attention extraction.' },
    ];

    return (
        <div className="min-h-screen bg-[#020108] text-white font-sans relative overflow-x-hidden">
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-emerald-950/10 rounded-full blur-[160px]" />
            </div>

            <div className="relative z-10 max-w-2xl mx-auto px-6 md:px-12 py-8">
                <header className="flex items-center gap-4 mb-8">
                    <motion.button whileHover={{ scale: 1.1, x: -3 }} onClick={() => navigate(-1)}
                        className="p-2 rounded-xl bg-white/[0.03] border border-white/[0.04] hover:bg-white/[0.05] transition-colors">
                        <ArrowLeft className="w-5 h-5 text-white/30" />
                    </motion.button>
                    <div className="flex-1">
                        <h1 className="text-2xl font-[200] text-white tracking-tight">Privacy & Trust</h1>
                        <p className="text-xs text-white/20 mt-0.5">How Mirror protects your data and your trust</p>
                    </div>
                    <Shield className="w-6 h-6 text-emerald-400/40" />
                </header>

                {/* Stats Strip */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-4 gap-2 mb-6">
                    {[
                        { icon: FileCheck, label: 'Policies', value: String(sections.length), accent: 'text-emerald-400' },
                        { icon: Lock, label: 'Encrypted', value: 'E2E', accent: 'text-violet-400' },
                        { icon: Shield, label: 'Your Rights', value: `${exercisedCount}/${rights.length}`, accent: 'text-cyan-400' },
                        { icon: TrendingUp, label: 'Trust Score', value: `${trustScore}%`, accent: 'text-amber-400' },
                    ].map(s => (
                        <div key={s.label} className="p-2.5 rounded-xl border border-white/[0.04] bg-white/[0.02] text-center">
                            <s.icon className={`w-3.5 h-3.5 ${s.accent} mx-auto mb-1`} />
                            <p className={`text-sm font-light ${s.accent}`}>{s.value}</p>
                            <p className="text-[8px] text-white/15 uppercase tracking-wider">{s.label}</p>
                        </div>
                    ))}
                </motion.div>

                {/* Data Rights Tracker */}
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-6 p-4 rounded-xl border border-white/[0.04] bg-white/[0.01]">
                    <p className="text-[9px] text-white/15 uppercase tracking-[0.2em] font-bold mb-3">Your Data Rights</p>
                    <div className="grid grid-cols-2 gap-2">
                        {rights.map(r => (
                            <motion.button key={r.id} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                                onClick={() => toggleRight(r.id)}
                                className={`flex items-center gap-2 p-2.5 rounded-lg border text-xs transition-all ${r.exercised ? 'border-emerald-500/20 bg-emerald-500/10 text-emerald-400' : 'border-white/[0.04] bg-white/[0.02] text-white/20 hover:text-white'}`}>
                                <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                                {r.label}
                            </motion.button>
                        ))}
                    </div>
                    <div className="mt-3 h-1.5 bg-white/[0.03] rounded-full overflow-hidden">
                        <motion.div animate={{ width: `${trustScore}%` }} transition={{ duration: 0.6 }}
                            className="h-full rounded-full bg-gradient-to-r from-emerald-500/40 to-cyan-500/40" />
                    </div>
                </motion.div>

                {/* Hero statement */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                    className="rounded-2xl border border-emerald-500/10 bg-emerald-500/[0.02] p-6 mb-8 text-center">
                    <p className="text-sm text-white/40 leading-relaxed italic">
                        "A platform built on behavioral trust cannot betray that trust with your data. This isn't a policy — it's our identity."
                    </p>
                </motion.div>

                {/* Sections */}
                <div className="space-y-3">
                    {sections.map((section, i) => {
                        const expanded = expandedIdx === i;
                        return (
                            <motion.div key={section.title}
                                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.05 }}
                                className="rounded-2xl border border-white/[0.04] bg-white/[0.015] overflow-hidden">
                                <button onClick={() => setExpandedIdx(expanded ? null : i)}
                                    className="w-full p-5 text-left hover:bg-white/[0.02] transition-colors flex items-center gap-3">
                                    {section.icon}
                                    <h3 className="text-sm font-medium text-white flex-1">{section.title}</h3>
                                    <ChevronRight className={`w-4 h-4 text-white/15 shrink-0 transition-transform ${expanded ? 'rotate-90' : ''}`} />
                                </button>
                                <AnimatePresence>
                                    {expanded && (
                                        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                                            <div className="px-5 pb-5 border-t border-white/[0.04] pt-4">
                                                {section.content && (
                                                    <p className="text-xs text-white/30 leading-relaxed">{section.content}</p>
                                                )}
                                                {section.items && (
                                                    <ul className="space-y-1.5">
                                                        {section.items.map(item => (
                                                            <li key={item} className="flex items-start gap-2 text-xs text-white/30">
                                                                <span className="text-white/15 mt-0.5">•</span>
                                                                {item}
                                                            </li>
                                                        ))}
                                                    </ul>
                                                )}
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        );
                    })}
                </div>

                {/* Trust Insight */}
                <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
                    className="mt-6 p-5 rounded-2xl border border-white/[0.04] bg-white/[0.02]">
                    <div className="flex items-center gap-2 mb-3">
                        <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-xs font-bold text-white/20 uppercase tracking-[0.2em]">Trust Insight</span>
                    </div>
                    <p className="text-sm text-white/30 leading-relaxed">
                        {exercisedCount === 0
                            ? <>You haven't exercised any of your data rights yet. <span className="text-white font-medium">Knowing your rights is the first step — exercising them is power.</span></>
                            : exercisedCount < rights.length
                                ? <>You've exercised <span className="text-emerald-300 font-medium">{exercisedCount} of {rights.length}</span> data rights. Every right you exercise strengthens the trust contract between you and Mirror.</>
                                : <>All data rights exercised. <span className="text-emerald-300 font-medium">Full data sovereignty achieved.</span> You own your journey — and your data.</>
                        }
                    </p>
                </motion.div>

                {/* Footer */}
                <div className="mt-8 text-center space-y-2">
                    <p className="text-[10px] text-white/15">Last updated: February 2026</p>
                    <motion.button whileHover={{ scale: 1.02 }} onClick={() => navigate('/help')}
                        className="text-xs text-indigo-400 hover:text-indigo-300 transition-colors flex items-center gap-1 mx-auto">
                        Questions? Visit the Help Center <ChevronRight className="w-3 h-3" />
                    </motion.button>
                </div>
            </div>
        </div>
    );
}
