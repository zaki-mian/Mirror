import { useRef } from 'react';
import { motion } from 'framer-motion';

interface ShareCardProps {
    type: 'achievement' | 'insight' | 'milestone' | 'streak';
    title: string;
    subtitle: string;
    stat?: string;
    statLabel?: string;
    accent: string;
}

const ACCENT_MAP: Record<string, { border: string; bg: string; text: string; glow: string }> = {
    indigo: { border: 'border-indigo-500/20', bg: 'bg-indigo-500/[0.05]', text: 'text-indigo-400', glow: 'shadow-[0_0_60px_rgba(99,102,241,0.1)]' },
    amber: { border: 'border-amber-500/20', bg: 'bg-amber-500/[0.05]', text: 'text-amber-400', glow: 'shadow-[0_0_60px_rgba(245,158,11,0.1)]' },
    emerald: { border: 'border-emerald-500/20', bg: 'bg-emerald-500/[0.05]', text: 'text-emerald-400', glow: 'shadow-[0_0_60px_rgba(16,185,129,0.1)]' },
    pink: { border: 'border-pink-500/20', bg: 'bg-pink-500/[0.05]', text: 'text-pink-400', glow: 'shadow-[0_0_60px_rgba(236,72,153,0.1)]' },
    cyan: { border: 'border-cyan-500/20', bg: 'bg-cyan-500/[0.05]', text: 'text-cyan-400', glow: 'shadow-[0_0_60px_rgba(6,182,212,0.1)]' },
};

export function ShareCard({ type, title, subtitle, stat, statLabel, accent }: ShareCardProps) {
    const cardRef = useRef<HTMLDivElement>(null);
    const colors = ACCENT_MAP[accent] || ACCENT_MAP.indigo;

    const typeEmoji = type === 'achievement' ? '🏆' : type === 'insight' ? '🧠' : type === 'milestone' ? '✨' : '🔥';

    return (
        <motion.div
            ref={cardRef}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`relative w-full max-w-sm mx-auto rounded-2xl border ${colors.border} ${colors.bg} ${colors.glow} p-6 overflow-hidden`}
        >
            {/* Background pattern */}
            <div className="absolute inset-0 opacity-[0.03]" style={{
                backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
                backgroundSize: '24px 24px',
            }} />

            <div className="relative z-10">
                {/* Mirror branding */}
                <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-2">
                        <span className="text-lg">🪞</span>
                        <span className="text-[10px] font-bold text-white/20 uppercase tracking-[0.2em]">Mirror</span>
                    </div>
                    <span className="text-[9px] text-white/15 uppercase tracking-wider">
                        {type}
                    </span>
                </div>

                {/* Main content */}
                <div className="text-center space-y-3 mb-6">
                    <span className="text-4xl">{typeEmoji}</span>
                    <h3 className="text-lg font-light text-white leading-tight">{title}</h3>
                    <p className="text-xs text-white/30 leading-relaxed">{subtitle}</p>
                </div>

                {/* Stat */}
                {stat && (
                    <div className={`text-center py-4 rounded-xl border ${colors.border} bg-white/[0.02] mb-4`}>
                        <p className={`text-3xl font-light ${colors.text}`}>{stat}</p>
                        {statLabel && <p className="text-[9px] text-white/20 uppercase tracking-wider mt-1">{statLabel}</p>}
                    </div>
                )}

                {/* Footer */}
                <div className="text-center">
                    <p className="text-[10px] text-white/15">
                        mirror.app — where trust is earned, not curated
                    </p>
                </div>
            </div>
        </motion.div>
    );
}

// Pre-built shareable cards for common achievements
export function StreakShareCard({ days }: { days: number }) {
    return (
        <ShareCard
            type="streak"
            title={`${days}-Day Streak`}
            subtitle="Consistent self-reflection, day after day. This is what genuine growth looks like."
            stat={`${days}`}
            statLabel="Consecutive Days"
            accent="amber"
        />
    );
}

export function TrustScoreCard({ score }: { score: number }) {
    return (
        <ShareCard
            type="insight"
            title="Behavioral Trust Score"
            subtitle="Measured through consistent moral choices over time — not curated profiles."
            stat={`${score}`}
            statLabel="Trust Score"
            accent="indigo"
        />
    );
}

export function MilestoneCard({ tools, total }: { tools: number; total: number }) {
    return (
        <ShareCard
            type="milestone"
            title={`${tools} Tools Explored`}
            subtitle={`Exploring ${tools} of ${total} self-discovery tools. Each one reveals another layer of who I really am.`}
            stat={`${Math.round((tools / total) * 100)}%`}
            statLabel="Journey Progress"
            accent="emerald"
        />
    );
}

export default ShareCard;
