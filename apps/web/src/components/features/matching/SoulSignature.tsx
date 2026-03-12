import React from 'react';
import { motion } from 'framer-motion';

interface SoulSignatureProps {
    resonanceScore: number;
    tier: string;
    seed?: string;
}

export const SoulSignature: React.FC<SoulSignatureProps> = ({ resonanceScore, tier, seed = 'default' }) => {
    // Generate pseudo-random deterministic values based on seed and score
    const hashString = (str: string) => {
        let hash = 0;
        for (let i = 0; i < str.length; i++) {
            hash = str.charCodeAt(i) + ((hash << 5) - hash);
        }
        return Math.abs(hash);
    };

    const hash = hashString(seed + resonanceScore.toString());
    const numRings = Math.max(3, Math.floor((resonanceScore / 100) * 8));

    const getColors = () => {
        switch (tier.toLowerCase()) {
            case 'diamond': return ['#B9F2FF', '#00F0FF', '#0044FF'];
            case 'gold': return ['#FFD700', '#FFA500', '#FF4500'];
            case 'silver': return ['#E2E8F0', '#94A3B8', '#475569'];
            case 'bronze': default: return ['#CD7F32', '#8B4513', '#D2691E'];
        }
    };

    const colors = getColors();

    const renderRings = () => {
        const rings = [];
        for (let i = 0; i < numRings; i++) {
            const rx = 30 + (hash % (10 + i * 5));
            const ry = 40 + ((hash >> 2) % (15 + i * 5));
            const rotation = (hash >> i) % 360;
            const duration = 10 + (hash % 10) + i * 2;
            const color = colors[i % colors.length];

            rings.push(
                <motion.ellipse
                    key={i}
                    cx="50"
                    cy="50"
                    rx={rx}
                    ry={ry}
                    fill="none"
                    stroke={color}
                    strokeWidth="0.5"
                    className="mix-blend-screen"
                    animate={{
                        rotate: [rotation, rotation + 360],
                        scale: [1, 1.1, 1]
                    }}
                    transition={{
                        rotate: { duration, repeat: Infinity, ease: "linear" },
                        scale: { duration: duration / 2, repeat: Infinity, ease: "easeInOut" }
                    }}
                    style={{ transformOrigin: '50px 50px' }}
                />
            );
        }
        return rings;
    };

    return (
        <div className="relative w-full aspect-square flex items-center justify-center overflow-hidden rounded-full bg-black/20 border border-white/5 shadow-[inset_0_0_20px_rgba(0,0,0,0.5)]">
            <svg viewBox="0 0 100 100" className="w-full h-full absolute inset-0 opacity-80">
                <defs>
                    <radialGradient id={`glow-${seed}`} cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor={colors[0]} stopOpacity="0.4" />
                        <stop offset="100%" stopColor="transparent" stopOpacity="0" />
                    </radialGradient>
                </defs>
                <circle cx="50" cy="50" r="45" fill={`url(#glow-${seed})`} />
                {renderRings()}

                {/* Center Core */}
                <motion.circle
                    cx="50"
                    cy="50"
                    r={Math.max(2, resonanceScore / 10)}
                    fill="#FFF"
                    className="mix-blend-overlay"
                    animate={{ r: [Math.max(2, resonanceScore / 10), Math.max(3, resonanceScore / 8), Math.max(2, resonanceScore / 10)] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                />
            </svg>
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent pointer-events-none rounded-full" />
        </div>
    );
};
