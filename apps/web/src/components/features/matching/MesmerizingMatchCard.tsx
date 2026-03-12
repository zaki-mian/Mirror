import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles, MapPin, Users, ArrowRight } from 'lucide-react';
import { GlassCard } from '../../ui/GlassCard';
import { SoulSignature } from './SoulSignature';

interface Match {
    id: number;
    resonance_score: number;
    alignment_details: {
        strongly_aligned: Array<{
            dimension: string;
            alignment: number;
        }>;
        key_differences: Array<{
            dimension: string;
            difference: number;
        }>;
    };
    candidate_info: {
        tier: string;
        location?: string;
        // Added for compatibility with existing types
        firstName?: string;
        authenticityScore?: number;
    };
    // Added for compatibility with existing types
    candidateId?: string;
    resonance?: number;
    similarity?: number;
    user?: {
        firstName: string;
        authenticityScore: number;
        tier: string;
    };
}

interface MesmerizingMatchCardProps {
    match: Match;
    onReveal: () => void;
}

export const MesmerizingMatchCard: React.FC<MesmerizingMatchCardProps> = ({
    match,
    onReveal,
}) => {
    const [isHovered, setIsHovered] = useState(false);

    // Normalizing data between potential different API shapes
    const resonanceScore = match.resonance_score || (match.resonance ? Math.round(match.resonance * 100) : 0);
    const tier = match.candidate_info?.tier || match.user?.tier || 'bronze';
    const location = match.candidate_info?.location || 'Unknown';
    // Use firstName if available (post-reveal or if API sends it), otherwise "Anonymous User"
    const displayName = match.candidate_info?.firstName || match.user?.firstName || 'Anonymous User';


    const getTierColor = (tier: string) => {
        const colors: Record<string, string> = {
            diamond: 'from-blue-400 to-cyan-400',
            gold: 'from-yellow-400 to-amber-500',
            silver: 'from-gray-300 to-gray-400',
            bronze: 'from-orange-400 to-orange-500',
        };
        return colors[tier.toLowerCase()] || colors.silver;
    };

    const getResonanceColor = (score: number) => {
        if (score >= 85) return 'text-emerald-500';
        if (score >= 75) return 'text-blue-500';
        if (score >= 70) return 'text-purple-500';
        return 'text-white/20';
    };

    return (
        <motion.div
            onHoverStart={() => setIsHovered(true)}
            onHoverEnd={() => setIsHovered(false)}
            whileHover={{ y: -4 }}
            className="relative"
        >
            <GlassCard
                className="p-6 overflow-hidden h-full flex flex-col"
                hover
                glow={resonanceScore >= 85}
            >
                {/* Animated gradient border */}
                <motion.div
                    className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${getTierColor(tier)} opacity-0`}
                    animate={{
                        opacity: isHovered ? 0.1 : 0,
                    }}
                    transition={{ duration: 0.3 }}
                />

                {/* Header */}
                <div className="flex items-start justify-between mb-6">
                    <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                            <motion.div
                                animate={{
                                    scale: isHovered ? [1, 1.2, 1] : 1,
                                }}
                                transition={{ duration: 0.6, repeat: isHovered ? Infinity : 0 }}
                            >
                                <Sparkles className="w-5 h-5 text-neon-purple" />
                            </motion.div>
                            <span className="text-sm font-medium text-mirror-400">
                                New Match
                            </span>
                        </div>

                        <h3 className="text-2xl font-light text-white">
                            {displayName}
                        </h3>

                        <div className="flex items-center gap-4 mt-2 text-sm text-mirror-400">
                            <div className="flex items-center gap-1">
                                <MapPin className="w-4 h-4" />
                                <span>{location}</span>
                            </div>
                            <div className="flex items-center gap-1">
                                <Users className="w-4 h-4" />
                                <span className="capitalize text-mirror-300">{tier}</span>
                            </div>
                        </div>
                    </div>

                    {/* Resonance Score */}
                    <div className="text-right">
                        <motion.div
                            className={`text-5xl font-bold ${getResonanceColor(resonanceScore)}`}
                            animate={{
                                scale: isHovered ? 1.1 : 1,
                            }}
                        >
                            {resonanceScore}%
                        </motion.div>
                        <div className="text-xs text-mirror-500 mt-1 uppercase tracking-wider">Resonance</div>
                    </div>
                </div>

                {/* Soul Signature Generative Art */}
                <div className="mb-6 flex justify-center">
                    <div className="w-48 h-48 drop-shadow-2xl">
                        <SoulSignature
                            resonanceScore={resonanceScore}
                            tier={tier}
                            seed={match.candidateId || match.id.toString()}
                        />
                    </div>
                </div>

                {/* Alignment Details */}
                {/* Note: Adapting to the data structure. If alignment_details is missing, we skip or show placeholder */}
                {match.alignment_details ? (
                    <div className="space-y-4 mb-6 flex-1">
                        {/* Strongly Aligned Values */}
                        <div>
                            <div className="text-xs font-medium text-mirror-500 uppercase tracking-wide mb-2">
                                Strongly Aligned
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {match.alignment_details.strongly_aligned.slice(0, 3).map((item, index) => (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        transition={{ delay: index * 0.1 }}
                                        className="px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20"
                                    >
                                        <span className="text-xs font-medium text-emerald-400 capitalize">
                                            {item.dimension.replace('_', ' ')}
                                        </span>
                                        <span className="ml-1 text-xs text-emerald-600">
                                            {item.alignment}%
                                        </span>
                                    </motion.div>
                                ))}
                            </div>
                        </div>

                        {/* Key Differences (if any) */}
                        {match.alignment_details.key_differences.length > 0 && (
                            <div>
                                <div className="text-xs font-medium text-mirror-500 uppercase tracking-wide mb-2">
                                    Different Perspectives
                                </div>
                                <div className="flex flex-wrap gap-2">
                                    {match.alignment_details.key_differences.slice(0, 2).map((item, index) => (
                                        <motion.div
                                            key={index}
                                            initial={{ opacity: 0, scale: 0.8 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            transition={{ delay: 0.3 + index * 0.1 }}
                                            className="px-3 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20"
                                        >
                                            <span className="text-xs font-medium text-orange-400 capitalize">
                                                {item.dimension.replace('_', ' ')}
                                            </span>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                ) : (
                    // Fallback for when detailed alignment data isn't available (e.g. initial MVP data)
                    <div className="space-y-4 mb-6 flex-1">
                        <div>
                            <div className="text-xs font-medium text-mirror-500 uppercase tracking-wide mb-2">
                                Top Values
                            </div>
                            {/* Assuming the old data structure might have 'alignment.topValues' if match.alignment_details is missing */}
                            <div className="flex flex-wrap gap-2">
                                {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                                {(match as any).alignment?.topValues?.map((val: string, index: number) => (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        transition={{ delay: index * 0.1 }}
                                        className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10"
                                    >
                                        <span className="text-xs font-medium text-mirror-200 capitalize">
                                            {val}
                                        </span>
                                    </motion.div>
                                )) || <span className="text-mirror-600 text-sm">Analysis pending...</span>}
                            </div>
                        </div>
                    </div>
                )}


                {/* Visual Compatibility Bar */}
                <div className="mb-6">
                    <div className="flex items-center justify-between text-xs text-mirror-500 mb-2">
                        <span>Value Compatibility</span>
                        <span>{resonanceScore}%</span>
                    </div>
                    <div className="h-2 bg-mirror-800 rounded-full overflow-hidden">
                        <motion.div
                            className={`h-full bg-gradient-to-r ${resonanceScore >= 85
                                ? 'from-emerald-400 to-emerald-600'
                                : resonanceScore >= 75
                                    ? 'from-blue-400 to-blue-600'
                                    : 'from-purple-400 to-purple-600'
                                }`}
                            initial={{ width: 0 }}
                            animate={{ width: `${resonanceScore}%` }}
                            transition={{ duration: 1, ease: 'easeOut' }}
                        />
                    </div>
                </div>

                {/* Reveal Button */}
                <motion.button
                    onClick={onReveal}
                    className="w-full group relative overflow-hidden rounded-xl bg-gradient-to-r from-neon-blue to-neon-purple p-[1px]"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                >
                    <div className="relative bg-mirror-900 rounded-xl px-6 py-3 transition-colors group-hover:bg-transparent">
                        <span className="relative z-10 flex items-center justify-center gap-2 font-medium text-white transition-colors">
                            <Heart className="w-5 h-5" />
                            Reveal Yourself
                            <motion.div
                                animate={{ x: isHovered ? 4 : 0 }}
                            >
                                <ArrowRight className="w-5 h-5" />
                            </motion.div>
                        </span>
                    </div>

                    {/* Animated shine effect */}
                    <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                        initial={{ x: '-100%' }}
                        animate={{ x: isHovered ? '200%' : '-100%' }}
                        transition={{ duration: 0.6 }}
                    />
                </motion.button>
            </GlassCard>
        </motion.div>
    );
};
