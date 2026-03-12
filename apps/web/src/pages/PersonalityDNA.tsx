import { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Fingerprint, Dna } from 'lucide-react';

interface TraitCluster {
    label: string;
    traits: { name: string; value: number; source: string }[];
    color: string;
}

const CLUSTERS: TraitCluster[] = [
    {
        label: 'Mind', color: 'rgba(129,140,248,0.8)', traits: [
            { name: 'Analytical Depth', value: 78, source: 'Psychology Lab' },
            { name: 'Creative Divergence', value: 65, source: 'Archetypes' },
            { name: 'Cognitive Flexibility', value: 71, source: 'Behavior Decoder' },
            { name: 'Pattern Recognition', value: 82, source: 'Dream Journal' },
        ]
    },
    {
        label: 'Heart', color: 'rgba(244,63,94,0.8)', traits: [
            { name: 'Emotional Depth', value: 70, source: 'EQ Score' },
            { name: 'Vulnerability Capacity', value: 45, source: 'Vulnerability Index' },
            { name: 'Empathic Resonance', value: 67, source: 'EQ Score' },
            { name: 'Attachment Security', value: 52, source: 'Psychology Lab' },
        ]
    },
    {
        label: 'Spirit', color: 'rgba(251,191,36,0.8)', traits: [
            { name: 'Growth Orientation', value: 81, source: 'Growth Challenges' },
            { name: 'Authenticity Index', value: 62, source: 'Truth Mirror' },
            { name: 'Self-Awareness', value: 72, source: 'EQ Score' },
            { name: 'Shadow Integration', value: 48, source: 'Shadow Work' },
        ]
    },
    {
        label: 'Soul', color: 'rgba(52,211,153,0.8)', traits: [
            { name: 'Inner Peace', value: 55, source: 'Breathwork' },
            { name: 'Purpose Clarity', value: 63, source: 'Values Hierarchy' },
            { name: 'Gratitude Depth', value: 74, source: 'Gratitude Vault' },
            { name: 'Mortality Acceptance', value: 41, source: 'Memento Mori' },
        ]
    },
];

const IDENTITY_SUMMARY = {
    archetype: 'The Seeker',
    coreValue: 'Authenticity',
    deepestFear: 'Being trapped in a life that isn\'t truly mine',
    superpower: 'You see through social performance — in yourself and others',
    blindSpot: 'Your relentless self-analysis can become its own avoidance strategy',
    evolutionEdge: 'Learning that "arriving" is not a place — it\'s a practice',
};

export default function PersonalityDNA() {
    const navigate = useNavigate();
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const dpr = window.devicePixelRatio || 1;
        const w = 320; const h = 320;
        canvas.width = w * dpr; canvas.height = h * dpr;
        canvas.style.width = w + 'px'; canvas.style.height = h + 'px';
        ctx.scale(dpr, dpr);

        const cx = w / 2; const cy = h / 2;

        // Draw concentric DNA rings
        CLUSTERS.forEach((cluster, ci) => {
            const baseR = 40 + ci * 30;
            const traits = cluster.traits;
            const color = cluster.color;

            // Ring
            ctx.beginPath();
            ctx.arc(cx, cy, baseR, 0, Math.PI * 2);
            ctx.strokeStyle = color.replace('0.8', '0.1');
            ctx.lineWidth = 1;
            ctx.stroke();

            // Trait dots
            traits.forEach((trait, ti) => {
                const angle = (Math.PI * 2 * ti) / traits.length - Math.PI / 2 + (ci * Math.PI / 8);
                const r = baseR - 10 + (trait.value / 100) * 20;
                const x = cx + r * Math.cos(angle);
                const y = cy + r * Math.sin(angle);

                // Connection line to center
                ctx.beginPath();
                ctx.moveTo(cx, cy);
                ctx.lineTo(x, y);
                ctx.strokeStyle = color.replace('0.8', '0.06');
                ctx.lineWidth = 0.5;
                ctx.stroke();

                // Dot
                const dotSize = 3 + (trait.value / 100) * 4;
                ctx.beginPath();
                ctx.arc(x, y, dotSize, 0, Math.PI * 2);
                ctx.fillStyle = color.replace('0.8', `${0.3 + (trait.value / 100) * 0.5}`);
                ctx.fill();

                // Label
                const lx = cx + (baseR + 18) * Math.cos(angle);
                const ly = cy + (baseR + 18) * Math.sin(angle);
                ctx.font = '8px system-ui';
                ctx.fillStyle = 'rgba(148,163,184,0.5)';
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                const shortName = trait.name.length > 14 ? trait.name.slice(0, 12) + '…' : trait.name;
                ctx.fillText(shortName, lx, ly);
            });

            // Cluster label
            ctx.font = 'bold 9px system-ui';
            ctx.fillStyle = color;
            ctx.textAlign = 'center';
            const labelAngle = -Math.PI / 2 + (ci * Math.PI / 8);
            const labelR = baseR;
            ctx.fillText(cluster.label, cx + (labelR + 8) * Math.cos(labelAngle - 0.3), cy + (labelR + 8) * Math.sin(labelAngle - 0.3));
        });

        // Center
        ctx.beginPath();
        ctx.arc(cx, cy, 15, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255,255,255,0.04)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.1)';
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.font = '10px system-ui';
        ctx.fillStyle = 'rgba(255,255,255,0.3)';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('YOU', cx, cy);
    }, []);

    return (
        <div className="min-h-screen bg-[#020108] text-white font-sans relative overflow-x-hidden">
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-indigo-950/8 rounded-full blur-[160px]" />
                <div className="absolute bottom-[-20%] right-[-10%] w-[40%] h-[40%] bg-rose-950/8 rounded-full blur-[160px]" />
            </div>

            <div className="relative z-10 max-w-3xl mx-auto px-6 md:px-12 py-8">
                <header className="flex items-center gap-4 mb-8">
                    <motion.button whileHover={{ scale: 1.1, x: -3 }} onClick={() => navigate('/dashboard')}
                        className="p-2 rounded-xl bg-white/[0.03] border border-white/[0.04] hover:bg-white/[0.05] transition-colors">
                        <ArrowLeft className="w-5 h-5 text-white/30" />
                    </motion.button>
                    <div className="flex-1">
                        <h1 className="text-2xl font-[200] text-white tracking-tight">Personality DNA</h1>
                        <p className="text-xs text-white/20 mt-0.5">Your unified identity fingerprint — everything we know about you</p>
                    </div>
                    <Fingerprint className="w-6 h-6 text-indigo-400/40" />
                </header>

                {/* DNA Visualization */}
                <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
                    className="rounded-[2rem] border border-white/[0.04] bg-white/[0.015] p-8 mb-8 flex flex-col items-center">
                    <div className="flex items-center gap-2 mb-4">
                        <Dna className="w-4 h-4 text-indigo-400/50" />
                        <p className="text-[10px] font-bold text-white/20 uppercase tracking-[0.2em]">Your Psychological DNA</p>
                    </div>
                    <canvas ref={canvasRef} className="mb-4" />
                    <div className="flex items-center gap-4 flex-wrap justify-center">
                        {CLUSTERS.map(c => (
                            <div key={c.label} className="flex items-center gap-1.5">
                                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: c.color }} />
                                <span className="text-[10px] text-white/20">{c.label}</span>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Identity Summary */}
                <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
                    className="rounded-[2rem] border border-white/[0.04] bg-white/[0.015] p-8 mb-8">
                    <h3 className="text-xs font-bold text-white/20 uppercase tracking-[0.2em] mb-5">Identity Summary</h3>
                    <div className="grid grid-cols-2 gap-4">
                        {[
                            { label: 'Primary Archetype', value: IDENTITY_SUMMARY.archetype, color: 'text-amber-300' },
                            { label: 'Core Value', value: IDENTITY_SUMMARY.coreValue, color: 'text-emerald-300' },
                            { label: 'Deepest Fear', value: IDENTITY_SUMMARY.deepestFear, color: 'text-rose-300' },
                            { label: 'Superpower', value: IDENTITY_SUMMARY.superpower, color: 'text-indigo-300' },
                            { label: 'Blind Spot', value: IDENTITY_SUMMARY.blindSpot, color: 'text-amber-300' },
                            { label: 'Evolution Edge', value: IDENTITY_SUMMARY.evolutionEdge, color: 'text-emerald-300' },
                        ].map(item => (
                            <div key={item.label} className="rounded-xl bg-white/[0.02] border border-white/[0.04] p-4">
                                <p className="text-[9px] font-bold text-white/20 uppercase tracking-[0.2em] mb-1">{item.label}</p>
                                <p className={`text-xs ${item.color} leading-relaxed`}>{item.value}</p>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Trait Clusters Detail */}
                <div className="space-y-4">
                    {CLUSTERS.map((cluster, ci) => (
                        <motion.div key={cluster.label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 + ci * 0.06 }}
                            className="rounded-2xl border border-white/[0.04] bg-white/[0.015] p-6">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: cluster.color }} />
                                <span className="text-sm font-medium text-white">{cluster.label}</span>
                            </div>
                            <div className="space-y-3">
                                {cluster.traits.map(trait => (
                                    <div key={trait.name}>
                                        <div className="flex items-center justify-between mb-1">
                                            <span className="text-xs text-white/30">{trait.name}</span>
                                            <span className="text-xs font-mono text-white/20">{trait.value}%</span>
                                        </div>
                                        <div className="h-1.5 bg-white/[0.03] rounded-full overflow-hidden">
                                            <motion.div initial={{ width: 0 }} animate={{ width: `${trait.value}%` }}
                                                transition={{ duration: 1, delay: 0.3 + ci * 0.1 }}
                                                className="h-full rounded-full" style={{ backgroundColor: cluster.color.replace('0.8', '0.4') }} />
                                        </div>
                                        <p className="text-[9px] text-white/15 mt-0.5">Source: {trait.source}</p>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
}
