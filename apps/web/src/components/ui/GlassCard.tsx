import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';

interface GlassCardProps {
    children: React.ReactNode;
    className?: string;
    hover?: boolean;
    glow?: boolean;
    gradient?: boolean;
}

export const GlassCard: React.FC<GlassCardProps> = ({
    children,
    className,
    hover = false,
    glow = false,
    gradient = false,
}) => {
    return (
        <motion.div
            className={cn(
                // Base glass effect
                'relative rounded-2xl backdrop-blur-xl border border-white/20',
                'shadow-xl',

                // Background
                gradient
                    ? 'bg-gradient-to-br from-white/10 via-white/5 to-white/0' // Adjusted for dark mode default
                    : 'bg-mirror-800/50', // Adjusted for dark mode default

                // Glow effect
                glow && 'shadow-[0_0_30px_rgba(59,130,246,0.3)]',

                // Custom classes
                className
            )}
            whileHover={hover ? {
                scale: 1.02,
                boxShadow: glow
                    ? '0 0 40px rgba(59, 130, 246, 0.4)'
                    : '0 20px 40px rgba(0, 0, 0, 0.2)', // Adjusted for dark mode
            } : undefined}
            transition={{
                type: 'spring',
                stiffness: 300,
                damping: 20,
            }}
        >
            {/* Shimmer effect overlay */}
            <div className="absolute inset-0 rounded-2xl overflow-hidden pointer-events-none">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full animate-shimmer" />
            </div>

            {/* Content */}
            <div className="relative z-10">
                {children}
            </div>
        </motion.div>
    );
};
