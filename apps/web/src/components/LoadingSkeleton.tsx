import { motion } from 'framer-motion';

// Shimmer loading skeleton for premium feel
export function LoadingSkeleton() {
    return (
        <div className="min-h-screen bg-[#020108] text-white font-sans relative overflow-hidden">
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-indigo-950/10 rounded-full blur-[160px]" />
                <div className="absolute bottom-[-15%] right-[-10%] w-[40%] h-[40%] bg-purple-950/10 rounded-full blur-[140px]" />
            </div>

            <div className="relative z-10 max-w-3xl mx-auto px-6 md:px-12 py-8">
                {/* Header skeleton */}
                <div className="flex items-center gap-4 mb-8">
                    <Shimmer className="w-10 h-10 rounded-xl" />
                    <div className="space-y-2 flex-1">
                        <Shimmer className="h-6 w-40 rounded-lg" />
                        <Shimmer className="h-3 w-64 rounded" />
                    </div>
                    <Shimmer className="w-6 h-6 rounded" />
                </div>

                {/* Banner skeleton */}
                <Shimmer className="h-24 rounded-2xl mb-6" />

                {/* Content skeletons */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
                    {Array(4).fill(0).map((_, i) => <Shimmer key={i} className="h-20 rounded-2xl" />)}
                </div>

                <Shimmer className="h-64 rounded-2xl mb-6" />

                <div className="space-y-3">
                    {Array(3).fill(0).map((_, i) => <Shimmer key={i} className="h-28 rounded-2xl" />)}
                </div>
            </div>
        </div>
    );
}

// Individual shimmer bar component
function Shimmer({ className = '' }: { className?: string }) {
    return (
        <motion.div
            className={`relative overflow-hidden bg-white/[0.03] ${className}`}
            initial={{ opacity: 0.5 }}
            animate={{ opacity: [0.5, 0.8, 0.5] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
            <motion.div
                className="absolute inset-0"
                style={{
                    background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.03), transparent)',
                }}
                animate={{ x: ['-100%', '100%'] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
            />
        </motion.div>
    );
}

export default LoadingSkeleton;
