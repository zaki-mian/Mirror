import { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Brain, Globe, Shield, Sparkles, Zap, Users, Activity } from 'lucide-react';

// ─── Particle Canvas ─────────────────────────────────────────────────────────
function ParticleField() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current!;
        const ctx = canvas.getContext('2d')!;
        let animId: number;
        let W = window.innerWidth, H = window.innerHeight;
        canvas.width = W; canvas.height = H;

        const PARTICLE_COUNT = 120;
        type P = { x: number; y: number; r: number; vx: number; vy: number; alpha: number };
        const particles: P[] = Array.from({ length: PARTICLE_COUNT }, () => ({
            x: Math.random() * W, y: Math.random() * H,
            r: Math.random() * 1.5 + 0.3,
            vx: (Math.random() - 0.5) * 0.3,
            vy: (Math.random() - 0.5) * 0.3,
            alpha: Math.random() * 0.5 + 0.1
        }));

        const CONNECT_DISTANCE = 120;

        const tick = () => {
            ctx.clearRect(0, 0, W, H);
            particles.forEach(p => {
                p.x += p.vx; p.y += p.vy;
                if (p.x < 0 || p.x > W) p.vx *= -1;
                if (p.y < 0 || p.y > H) p.vy *= -1;
            });
            // draw connections
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    if (dist < CONNECT_DISTANCE) {
                        ctx.beginPath();
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.strokeStyle = `rgba(99,102,241,${(1 - dist / CONNECT_DISTANCE) * 0.12})`;
                        ctx.lineWidth = 0.5;
                        ctx.stroke();
                    }
                }
            }
            // draw dots
            particles.forEach(p => {
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(167,139,250,${p.alpha})`;
                ctx.fill();
            });
            animId = requestAnimationFrame(tick);
        };

        tick();
        const onResize = () => {
            W = window.innerWidth; H = window.innerHeight;
            canvas.width = W; canvas.height = H;
        };
        window.addEventListener('resize', onResize);
        return () => { cancelAnimationFrame(animId); window.removeEventListener('resize', onResize); };
    }, []);

    return <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none z-0" />;
}

// ─── Animated Counter ─────────────────────────────────────────────────────────
function CountUp({ to, suffix = '' }: { to: number; suffix?: string }) {
    const ref = useRef<HTMLSpanElement>(null);
    useEffect(() => {
        let start = 0; const dur = 1800; const step = 16;
        const inc = to / (dur / step);
        const t = setInterval(() => {
            start = Math.min(start + inc, to);
            if (ref.current) ref.current.textContent = Math.floor(start).toLocaleString() + suffix;
            if (start >= to) clearInterval(t);
        }, step);
        return () => clearInterval(t);
    }, [to, suffix]);
    return <span ref={ref}>0{suffix}</span>;
}

// ─── Feature Card ─────────────────────────────────────────────────────────────
function FeatureCard({ icon: Icon, title, desc, accent }: { icon: React.ElementType; title: string; desc: string; accent: string }) {
    return (
        <motion.div
            whileHover={{ y: -6, scale: 1.01 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className="relative group p-8 rounded-3xl border border-white/[0.04] bg-white/[0.02] backdrop-blur-xl overflow-hidden cursor-default"
        >
            {/* Iridescent glow on hover */}
            <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-gradient-to-br ${accent} blur-2xl`} />
            <div className="relative z-10">
                <div className={`inline-flex p-3 rounded-2xl bg-white/5 border border-white/10 mb-6`}>
                    <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-medium text-white mb-3 tracking-tight">{title}</h3>
                <p className="text-white/30 font-light leading-relaxed text-sm">{desc}</p>
            </div>
        </motion.div>
    );
}

// ─── Main ─────────────────────────────────────────────────────────────────────
export default function Landing() {
    const navigate = useNavigate();
    const { scrollY } = useScroll();
    const heroY = useTransform(scrollY, [0, 600], [0, 160]);
    const heroOpacity = useTransform(scrollY, [0, 350], [1, 0]);

    const stats = [
        { value: 12450, suffix: '+', label: 'Verified Souls' },
        { value: 99, suffix: '%', label: 'Trust Accuracy' },
        { value: 850000, suffix: '+', label: 'Neural Syncs' },
        { value: 4, suffix: 'ms', label: 'Avg Match Latency' },
    ];

    const features = [
        { icon: Brain, title: 'Authenticity Engine', desc: 'NLP-driven real-time analysis of your values, behavioral patterns, and linguistic fingerprints across 90+ cognitive dimensions.', accent: 'from-indigo-500/10 to-purple-500/10' },
        { icon: Globe, title: 'Soul Constellation', desc: 'Navigate your social trust network as an interactive star map where each connection carries real verifiable weight.', accent: 'from-blue-500/10 to-cyan-500/10' },
        { icon: Shield, title: 'Quantum Vouching', desc: 'Stake your own reputation when vouching for others. Backed by a cryptographic truth-chain that cannot be gamed.', accent: 'from-amber-500/10 to-orange-500/10' },
        { icon: Zap, title: 'Resonance Matching', desc: 'Match with humans whose 30-dimensional value vectors align with yours at a depth impossible for shallow algorithms.', accent: 'from-emerald-500/10 to-teal-500/10' },
        { icon: Users, title: 'Tier Ascension', desc: 'Earn public Diamond status through demonstrated consistency across months of daily reflections — not by paying.', accent: 'from-rose-500/10 to-pink-500/10' },
        { icon: Activity, title: 'Real-Time Network', desc: 'Your authenticity score updates live as the collective global trust graph evolves around you.', accent: 'from-violet-500/10 to-purple-500/10' },
    ];

    return (
        <div className="min-h-screen bg-[#020108] text-white overflow-x-hidden selection:bg-indigo-500/20 font-sans">

            {/* — PARTICLE CANVAS BACKGROUND — */}
            <div className="fixed inset-0 pointer-events-none z-0">
                <ParticleField />
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(99,102,241,0.08),transparent)]" />
                <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-[#030712] to-transparent" />
            </div>

            {/* — NAVBAR — */}
            <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/[0.04] bg-[#020108]/70 backdrop-blur-xl">
                <div className="max-w-7xl mx-auto px-6 h-[70px] flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-[0_0_20px_rgba(99,102,241,0.5)]">
                            <span className="font-bold text-white text-sm">M</span>
                        </div>
                        <span className="text-xl font-light tracking-tight">Mirror<span className="text-indigo-400">.</span></span>
                    </div>
                    <div className="hidden md:flex items-center gap-8 text-sm text-white/30">
                        <button className="hover:text-white transition-colors tracking-wide">Manifesto</button>
                        <button className="hover:text-white transition-colors tracking-wide">Technology</button>
                        <button className="hover:text-white transition-colors tracking-wide">Network</button>
                    </div>
                    <div className="flex items-center gap-3">
                        <button
                            onClick={() => navigate('/login')}
                            className="text-sm text-white/30 hover:text-white transition-colors px-4 py-2"
                        >Sign In</button>
                        <motion.button
                            whileHover={{ scale: 1.04 }}
                            whileTap={{ scale: 0.97 }}
                            onClick={() => navigate('/onboarding')}
                            className="flex items-center gap-2 bg-white text-black text-sm font-semibold px-5 py-2.5 rounded-full hover:bg-slate-100 transition-colors"
                        >
                            Get Access <ArrowRight className="w-4 h-4" />
                        </motion.button>
                    </div>
                </div>
            </nav>

            {/* — HERO SECTION — */}
            <section className="relative min-h-screen flex items-center justify-center px-6 pt-24 z-10">
                <motion.div style={{ y: heroY, opacity: heroOpacity }} className="max-w-5xl mx-auto text-center">

                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ duration: 0.6 }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-indigo-500/20 bg-indigo-500/5 mb-10"
                    >
                        <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                        <span className="text-xs font-medium text-indigo-300 tracking-[0.2em] uppercase">The World's First Behavioral Trust Network</span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.1 }}
                        className="text-7xl md:text-9xl font-[200] leading-[0.9] tracking-[-0.03em] mb-8"
                    >
                        Reflect Your
                        <br />
                        <span className="font-light bg-gradient-to-r from-indigo-400 via-purple-300 to-pink-400 text-transparent bg-clip-text">
                            True&nbsp;Self
                        </span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.25 }}
                        className="text-xl text-white/30 font-light max-w-2xl mx-auto leading-relaxed mb-12"
                    >
                        Mirror maps your cognitive fingerprint across 90 dimensions of human character, then connects you with people who resonate at a soul-deep level.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.35 }}
                        className="flex flex-wrap items-center justify-center gap-4"
                    >
                        <motion.button
                            whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(99,102,241,0.4)' }}
                            whileTap={{ scale: 0.97 }}
                            onClick={() => navigate('/onboarding')}
                            className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white text-lg font-medium px-10 py-4 rounded-full shadow-[0_0_20px_rgba(99,102,241,0.3)] transition-colors"
                        >
                            Begin Your Journey
                            <ArrowRight className="w-5 h-5" />
                        </motion.button>
                        <button className="text-lg text-white/30 hover:text-white px-8 py-4 rounded-full border border-white/10 hover:border-white/20 hover:bg-white/[0.03] transition-all duration-500">
                            Watch Demo
                        </button>
                    </motion.div>

                    {/* Stats Row */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.55 }}
                        className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-px bg-white/[0.05] rounded-3xl overflow-hidden border border-white/[0.05]"
                    >
                        {stats.map((s, i) => (
                            <div key={i} className="flex flex-col items-center py-8 bg-[#020108]/80 backdrop-blur-xl hover:bg-white/[0.02] transition-colors">
                                <div className="text-4xl font-light text-white mb-1">
                                    <CountUp to={s.value} suffix={s.suffix} />
                                </div>
                                <div className="text-xs text-white/20 uppercase tracking-[0.2em]">{s.label}</div>
                            </div>
                        ))}
                    </motion.div>
                </motion.div>
            </section>

            {/* — FEATURES SECTION — */}
            <section className="relative z-10 py-32 px-6">
                <div className="max-w-7xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="text-center mb-20"
                    >
                        <p className="text-xs font-semibold text-indigo-400 tracking-[0.3em] uppercase mb-4">The Architecture of Trust</p>
                        <h2 className="text-5xl md:text-6xl font-[200] text-white tracking-tight mb-6">
                            Engineered at the<br /><span className="text-white/30">bleeding edge</span>
                        </h2>
                        <p className="text-white/30 font-light text-lg max-w-2xl mx-auto">
                            Every feature is built around a single obsession: making human authenticity measurable, verifiable, and beautiful.
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                        {features.map((f, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: i * 0.1 }}
                            >
                                <FeatureCard {...f} />
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* — SELF-DISCOVERY TOOLKIT SHOWCASE — */}
            <section className="relative z-10 py-32 px-6">
                <div className="max-w-7xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="text-center mb-20"
                    >
                        <p className="text-xs font-semibold text-pink-400 tracking-[0.3em] uppercase mb-4">60+ Self-Discovery Tools</p>
                        <h2 className="text-5xl md:text-6xl font-[200] text-white tracking-tight mb-6">
                            Your entire inner world,<br /><span className="text-white/30">mapped</span>
                        </h2>
                        <p className="text-white/30 font-light text-lg max-w-2xl mx-auto">
                            From Jungian shadow work to CBT restructuring, from dream analysis to somatic mapping — the deepest toolkit for human self-understanding ever built.
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
                        {[
                            { emoji: '🧠', name: 'Psychology & Mind', count: 7, accent: 'border-purple-500/20 bg-purple-500/[0.04]' },
                            { emoji: '🪞', name: 'Self-Discovery', count: 8, accent: 'border-cyan-500/20 bg-cyan-500/[0.04]' },
                            { emoji: '📖', name: 'Journaling', count: 7, accent: 'border-emerald-500/20 bg-emerald-500/[0.04]' },
                            { emoji: '🌱', name: 'Growth', count: 7, accent: 'border-lime-500/20 bg-lime-500/[0.04]' },
                            { emoji: '🧘', name: 'Wellness', count: 7, accent: 'border-indigo-500/20 bg-indigo-500/[0.04]' },
                            { emoji: '💡', name: 'Behavior', count: 5, accent: 'border-amber-500/20 bg-amber-500/[0.04]' },
                            { emoji: '🤝', name: 'Connection', count: 5, accent: 'border-pink-500/20 bg-pink-500/[0.04]' },
                            { emoji: '📊', name: 'Assessment', count: 4, accent: 'border-slate-500/20 bg-slate-500/[0.04]' },
                        ].map((cat, i) => (
                            <motion.div
                                key={cat.name}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: i * 0.06 }}
                                whileHover={{ y: -4, scale: 1.02 }}
                                className={`p-6 rounded-2xl border ${cat.accent} text-center cursor-default`}
                            >
                                <span className="text-3xl block mb-3">{cat.emoji}</span>
                                <p className="text-sm font-medium text-white mb-1">{cat.name}</p>
                                <p className="text-[10px] text-white/20 uppercase tracking-[0.2em]">{cat.count} tools</p>
                            </motion.div>
                        ))}
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center"
                    >
                        <motion.button
                            whileHover={{ scale: 1.04 }}
                            whileTap={{ scale: 0.97 }}
                            onClick={() => navigate('/explore')}
                            className="inline-flex items-center gap-2 text-sm font-medium text-indigo-300 border border-indigo-500/20 rounded-full px-8 py-3 hover:bg-indigo-500/10 transition-all duration-500"
                        >
                            Explore All Tools <ArrowRight className="w-4 h-4" />
                        </motion.button>
                    </motion.div>
                </div>
            </section>

            {/* — TESTIMONIALS — */}
            <section className="relative z-10 py-24 px-6">
                <div className="max-w-5xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-3xl md:text-4xl font-[200] text-white mb-3">What people discover</h2>
                        <p className="text-white/20 text-sm">Real reflections from real humans on 90-day journeys</p>
                    </motion.div>

                    <div className="grid md:grid-cols-3 gap-6">
                        {[
                            {
                                quote: "I thought I knew myself. Mirror showed me I was performing a version of self-awareness rather than actually being self-aware. Day 34 broke everything open.",
                                name: 'Aria M.', score: 97, tag: 'shadow work',
                            },
                            {
                                quote: "The Moral Compass exercise genuinely changed how I make decisions. I realized my 'integrity' was just people-pleasing wearing a mask. Uncomfortable but necessary.",
                                name: 'Kai T.', score: 95, tag: 'moral compass',
                            },
                            {
                                quote: "My match on Mirror understands me better than friends I've had for 10 years. Because we're matched on actual behavior patterns, not curated profiles. That's the difference.",
                                name: 'Leila R.', score: 91, tag: 'connection',
                            },
                        ].map((t, i) => (
                            <motion.div key={i}
                                initial={{ opacity: 0, y: 15 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="p-6 rounded-2xl border border-white/[0.04] bg-white/[0.015] group hover:border-indigo-500/15 transition-all duration-500"
                            >
                                <p className="text-sm text-white/40 leading-relaxed italic mb-6">"{t.quote}"</p>
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-full bg-indigo-500/15 border border-indigo-500/20 flex items-center justify-center text-xs text-indigo-400 font-medium">
                                            {t.name[0]}
                                        </div>
                                        <div>
                                            <p className="text-xs text-white font-medium">{t.name}</p>
                                            <p className="text-[9px] text-white/15">#{t.tag}</p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-xs text-indigo-400 font-medium">{t.score}</p>
                                        <p className="text-[8px] text-white/15 uppercase tracking-wider">Trust</p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* — SOCIAL PROOF BAR — */}
            <section className="relative z-10 py-16 px-6 border-y border-white/[0.03]">
                <div className="max-w-4xl mx-auto">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                        {[
                            { value: '10,847', label: 'Active Journeys', sublabel: 'humans seeking truth' },
                            { value: '2.1M', label: 'Reflections Written', sublabel: 'and counting' },
                            { value: '94%', label: 'Pattern Accuracy', sublabel: 'AI behavioral detection' },
                            { value: '67', label: 'Discovery Tools', sublabel: 'across 8 categories' },
                        ].map((s, i) => (
                            <motion.div key={i}
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.08 }}
                            >
                                <p className="text-2xl md:text-3xl font-[200] text-white">{s.value}</p>
                                <p className="text-xs text-white/30 mt-1">{s.label}</p>
                                <p className="text-[9px] text-white/15">{s.sublabel}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* — CTA SECTION — */}
            <section className="relative z-10 py-32 px-6">
                <div className="max-w-4xl mx-auto text-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="relative p-16 rounded-[3rem] border border-indigo-500/20 bg-indigo-500/[0.04] backdrop-blur-xl overflow-hidden"
                    >
                        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(99,102,241,0.08),transparent_70%)] pointer-events-none" />
                        <h2 className="text-5xl md:text-6xl font-[200] text-white mb-6 tracking-tight relative z-10">
                            Are you <span className="text-indigo-300">ready</span> to<br />meet your reflection?
                        </h2>
                        <p className="text-white/30 text-lg font-light mb-10 relative z-10">
                            Join the humans who have chosen radical self-awareness over performative social presentation.
                        </p>
                        <motion.button
                            whileHover={{ scale: 1.04, boxShadow: '0 0 60px rgba(99,102,241,0.5)' }}
                            whileTap={{ scale: 0.97 }}
                            onClick={() => navigate('/onboarding')}
                            className="relative bg-white text-black text-lg font-semibold px-12 py-5 rounded-full z-10 inline-flex items-center gap-3 hover:bg-slate-50 transition-colors"
                        >
                            Enter The Mirror <ArrowRight className="w-5 h-5" />
                        </motion.button>
                    </motion.div>
                </div>
            </section>

            <footer className="relative z-10 border-t border-white/[0.04] py-10 px-6">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/15">
                    <span>Mirror<span className="text-indigo-400">.</span> All human rights reserved.</span>
                    <div className="flex items-center gap-6">
                        <button onClick={() => navigate('/privacy')} className="hover:text-white/30 transition-colors">Privacy & Trust</button>
                        <button onClick={() => navigate('/help')} className="hover:text-white/30 transition-colors">Help Center</button>
                        <button onClick={() => navigate('/journey')} className="hover:text-white/30 transition-colors">90-Day Journey</button>
                    </div>
                    <span>The only social network that cannot be faked.</span>
                </div>
            </footer>
        </div>
    );
}
