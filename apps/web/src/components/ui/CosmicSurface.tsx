import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../lib/utils'; // Assuming this exists based on common setups, we might need to create it

interface CosmicSurfaceProps {
    children: ReactNode;
    className?: string;
    interactive?: boolean;
}

export const CosmicSurface = ({ children, className, interactive = true }: CosmicSurfaceProps) => {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

    useEffect(() => {
        if (!interactive) return;

        const handleMouseMove = (e: MouseEvent) => {
            setMousePosition({
                x: e.clientX,
                y: e.clientY,
            });
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, [interactive]);

    return (
        <div className={cn("relative min-h-screen w-full bg-[#030014] overflow-hidden text-white selection:bg-neon-purple/30", className)}>
            {/* Deep Space Background Mesh */}
            <div className="absolute inset-0 pointer-events-none z-0">
                <div className="absolute inset-0 bg-[url('/noise.png')] opacity-[0.03] mix-blend-overlay" />
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-transparent via-[#0f0c29]/50 to-[#030014]" />
            </div>

            {/* Interactive Ambient Orbs */}
            {interactive && (
                <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
                    <motion.div
                        className="absolute w-[600px] h-[600px] rounded-full bg-neon-purple/10 blur-[140px]"
                        animate={{
                            x: mousePosition.x - 300,
                            y: mousePosition.y - 300,
                        }}
                        transition={{ type: "spring", damping: 40, stiffness: 50, mass: 1 }}
                    />
                    <motion.div
                        className="absolute w-[400px] h-[400px] rounded-full bg-neon-blue/10 blur-[140px]"
                        animate={{
                            x: mousePosition.x - 200 + 100,
                            y: mousePosition.y - 200 - 100,
                        }}
                        transition={{ type: "spring", damping: 50, stiffness: 40, mass: 1.5 }}
                    />
                </div>
            )}

            {/* Static Ambient Glows */}
            <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden opacity-50">
                <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] bg-cosmic-700/20 rounded-full blur-[150px] animate-pulse-slow" />
                <div className="absolute top-[60%] -right-[10%] w-[60%] h-[60%] bg-neon-pink/10 rounded-full blur-[150px] animate-float" />
            </div>

            {/* Particle System (Simplified for React/Framer) */}
            <AmbientParticles count={30} />

            {/* Content Layer */}
            <div className="relative z-10 w-full h-full flex flex-col justify-center items-center">
                {children}
            </div>
        </div>
    );
};

const AmbientParticles = ({ count = 20 }: { count?: number }) => {
    const [particles] = useState(() => Array.from({ length: count }).map((_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 3 + 1,
        duration: Math.random() * 20 + 10,
        delay: Math.random() * 5,
    })));

    return (
        <div className="absolute inset-0 pointer-events-none z-0">
            {particles.map((p) => (
                <motion.div
                    key={p.id}
                    className="absolute rounded-full bg-white/20 shadow-[0_0_10px_rgba(255,255,255,0.5)]"
                    style={{
                        left: `${p.x}%`,
                        top: `${p.y}%`,
                        width: p.size,
                        height: p.size,
                    }}
                    animate={{
                        y: [0, -100, 0],
                        opacity: [0.1, 0.8, 0.1],
                        scale: [1, 1.5, 1],
                    }}
                    transition={{
                        duration: p.duration,
                        delay: p.delay,
                        repeat: Infinity,
                        ease: "linear",
                    }}
                />
            ))}
        </div>
    );
};
